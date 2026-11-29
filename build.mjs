// 静态站点生成器
//   首页  = 项目卡片（只放最近的几个）+ 文章列表 + 联系
//   /projects.html = 全部项目（按分类分组 + 搜索框）
//   项目列表从 GitHub 自动生成，不用手工维护；projects.json 里可以覆盖描述和分类

import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { execFileSync } from 'node:child_process';

const ROOT = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const POSTS_DIR = path.join(ROOT, 'posts');
const DIST = path.join(ROOT, 'docs');
const OVERRIDE_FILE = path.join(ROOT, 'projects.json');
const CACHE_FILE = path.join(ROOT, '.projects-cache.json');

// ================= 改这里 =================
const SITE = {
  title: 'clehj',
  subtitle: '项目 · 文章 · 联系',
  author: 'clehj',
  intro: '写代码、做工具、偶尔折腾 Minecraft 和服务器的普通人。下面是我做过的东西。',
};

const CONTACTS = [
  { label: 'QQ', value: '2042704057', url: 'https://wpa.qq.com/msgrd?v=3&uin=2042704057&site=qq&menu=yes' },
  { label: 'B 站', value: 'space.bilibili.com/1395290588', url: 'https://space.bilibili.com/1395290588' },
  { label: 'GitHub', value: 'github.com/clehj', url: 'https://github.com/clehj' },
  { label: '邮箱', value: 'clehj@qq.com', url: 'mailto:clehj@qq.com' },
];

const GITHUB_USER = 'clehj';
const EXCLUDE = new Set(['blog']); // 不列在项目里的仓库
const HOME_PROJECTS = 6;           // 首页最多放几个项目
// ==========================================

marked.setOptions({ gfm: true, breaks: false });

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- 项目数据：GitHub 拉取 + 本地覆盖 + 缓存 ---------- */

function loadJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}

const API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`;

// 这台机器上 Node 自带的 fetch 会卡在 TLS 证书校验（代理环境），
// 所以优先用系统的 curl.exe 拉数据，失败再退回 Node fetch，最后用本地缓存。
function fetchFromGitHub() {
  try {
    const out = execFileSync('curl.exe', ['-s', '--max-time', '25', '-H', 'User-Agent: blog-build', API], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
    const data = JSON.parse(out);
    if (Array.isArray(data) && data.length) return data;
    throw new Error('curl 返回空');
  } catch (e) {
    console.log(`  curl 失败：${e.message}`);
  }
  throw new Error('拉取失败');
}

let raw = null;
try {
  raw = await fetchFromGitHub();
  fs.writeFileSync(CACHE_FILE, JSON.stringify(raw, null, 1), 'utf8');
  console.log(`GitHub: 拉到 ${raw.length} 个仓库`);
} catch (e) {
  raw = loadJson(CACHE_FILE, []);
  console.log(`GitHub 拉取失败（${e.message}），用本地缓存 ${raw.length} 条`);
}

const overrides = loadJson(OVERRIDE_FILE, {});

const projects = raw
  .filter((r) => !r.fork && !EXCLUDE.has(r.name) && !r.archived)
  .map((r) => {
    const o = overrides[r.name] || {};
    return {
      name: r.name,
      desc: o.desc || r.description || '（还没写介绍）',
      category: o.category || (r.topics && r.topics[0]) || r.language || '其他',
      tags: o.tags || [r.language, ...(r.topics || []).filter((t) => t !== 'blog')].filter(Boolean).slice(0, 3),
      url: r.html_url,
      pushed: (r.pushed_at || '').slice(0, 10),
    };
  })
  .sort((a, b) => String(b.pushed).localeCompare(String(a.pushed)));

// 覆盖文件里列了、但 GitHub 上没拉到的（比如私有库想放链接）也加进来
for (const [name, o] of Object.entries(overrides)) {
  if (o.hidden || projects.some((p) => p.name === name)) continue;
  projects.push({
    name, desc: o.desc || '', category: o.category || '其他',
    tags: o.tags || [], url: o.url || '', pushed: o.pushed || '',
  });
}

/* ---------- 文章 ---------- */

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    else v = v.replace(/^["']|["']$/g, '');
    data[kv[1]] = v;
  }
  return { data, body: text.slice(m[0].length) };
}

const stripMd = (text) => text
  .replace(/```[\s\S]*?```/g, ' ')
  .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/[#>*_`~-]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const posts = [];
if (fs.existsSync(POSTS_DIR)) {
  for (const file of fs.readdirSync(POSTS_DIR)) {
    if (!file.endsWith('.md')) continue;
    const { data, body } = parseFrontmatter(fs.readFileSync(path.join(POSTS_DIR, file), 'utf8'));
    const text = stripMd(body);
    posts.push({
      slug: file.replace(/\.md$/, ''),
      title: data.title || file,
      date: data.date || '',
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
      excerpt: data.description || text.slice(0, 100) + (text.length > 100 ? '…' : ''),
      html: marked.parse(body),
    });
  }
}
posts.sort((a, b) => String(b.date).localeCompare(String(a.date)));

/* ---------- 样式 ---------- */

const CSS = `:root{color-scheme:light dark;--fg:#1f2328;--muted:#6b7280;--bg:#fff;--soft:#f7f7f8;--line:#e6e6e8;--code:#f4f4f5;--link:#2563eb;--card:#fff}
@media (prefers-color-scheme:dark){:root{--fg:#e3e3e6;--muted:#9096a0;--bg:#131315;--soft:#191a1c;--line:#2a2b2f;--code:#1c1d20;--link:#7aa2f7;--card:#191a1c}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.75 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased}
.wrap{max-width:52rem;margin:0 auto;padding:3rem 1.25rem 5rem}
header.site{display:flex;align-items:baseline;gap:.75rem;margin-bottom:2rem}
header.site a.home{font-size:1.05rem;font-weight:600;color:var(--fg);text-decoration:none}
header.site span.sub{color:var(--muted);font-size:.82rem}
header.site .spacer{flex:1}
a{color:var(--link);text-decoration:none}
a:hover{text-decoration:underline}
.intro{color:var(--muted);font-size:.95rem;margin:0 0 2.5rem;max-width:38rem}
h1{font-size:1.7rem;line-height:1.35;margin:0 0 1.5rem}
h2.sec{display:flex;align-items:baseline;gap:.6rem;font-size:.8rem;font-weight:600;color:var(--muted);letter-spacing:.1em;margin:2.75rem 0 .9rem}
h2.sec:first-of-type{margin-top:0}
h2.sec .more{margin-left:auto;font-size:.78rem;letter-spacing:0;font-weight:400}
h2{font-size:1.25rem;margin:2.5rem 0 .75rem}
h3{font-size:1.05rem;margin:1.75rem 0 .5rem}
p{margin:.9rem 0}
ul,ol{padding-left:1.4rem}
li{margin:.3rem 0}
hr{border:0;border-top:1px solid var(--line);margin:2.5rem 0}
blockquote{margin:1.25rem 0;padding:.25rem 1rem;border-left:3px solid var(--line);color:var(--muted)}
code{font:.88em/1.5 ui-monospace,SFMono-Regular,"JetBrains Mono",Consolas,monospace;background:var(--code);padding:.15em .35em;border-radius:4px}
pre{background:var(--code);padding:1rem;border-radius:8px;overflow-x:auto;margin:1.25rem 0}
pre code{background:none;padding:0;font-size:.85rem;line-height:1.6}
table{border-collapse:collapse;width:100%;margin:1.25rem 0;font-size:.92rem}
th,td{border:1px solid var(--line);padding:.45rem .6rem;text-align:left}
img{max-width:100%;height:auto;border-radius:6px}

/* 项目卡片 */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(15rem,1fr));gap:.8rem;list-style:none;padding:0;margin:0}
.card{border:1px solid var(--line);border-radius:10px;padding:1rem 1.1rem;background:var(--card);transition:border-color .15s}
.card:hover{border-color:var(--muted)}
.card .name{font-weight:600;font-size:1rem;color:var(--fg)}
.card .desc{color:var(--muted);font-size:.85rem;margin:.45rem 0 .6rem;line-height:1.65}
.card .tags{display:flex;flex-wrap:wrap;gap:.35rem}
.badge{padding:.05rem .45rem;border:1px solid var(--line);border-radius:4px;color:var(--muted);font-size:.7rem;line-height:1.7}

/* 文章列表 */
.list{list-style:none;padding:0;margin:0}
.list li{padding:.85rem 0;border-bottom:1px solid var(--line)}
.list li:last-child{border-bottom:0}
.list .title{font-size:1rem;color:var(--fg);font-weight:500}
.list .date{color:var(--muted);font-size:.75rem;margin-left:.6rem}
.list .desc{color:var(--muted);font-size:.85rem;margin:.3rem 0 0}

/* 联系 */
.contacts{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:.6rem 1.75rem}
.contacts li{font-size:.9rem}
.contacts .label{color:var(--muted);margin-right:.45rem;font-size:.75rem}

/* 文章页：居中 */
.post{max-width:38rem;margin:0 auto}
.post h1{text-align:center;margin-bottom:.75rem}
.post .meta{text-align:center;color:var(--muted);font-size:.8rem;margin:0 0 2.5rem}
.post .tags span{margin:0 .3rem}

/* 项目页搜索 */
.search{width:100%;max-width:22rem;padding:.5rem .7rem;font-size:.9rem;color:var(--fg);background:var(--soft);border:1px solid var(--line);border-radius:8px;outline:none;margin-bottom:1.5rem}
.search:focus{border-color:var(--muted)}
.cat{font-size:.78rem;color:var(--muted);letter-spacing:.06em;margin:1.75rem 0 .6rem}
footer.site{margin-top:4rem;padding-top:1.5rem;border-top:1px solid var(--line);color:var(--muted);font-size:.78rem}
`;

/* ---------- 页面 ---------- */

function page({ title, content, depth = 0, script = '' }) {
  const up = depth ? '../' : '';
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${up}style.css">
</head>
<body>
<div class="wrap">
<header class="site">
  <a class="home" href="${up}./">${esc(SITE.title)}</a>
  <span class="sub">${esc(SITE.subtitle)}</span>
  <span class="spacer"></span>
  <a class="sub" href="${up}projects.html">全部项目</a>
</header>
${content}
<footer class="site">${esc(SITE.author)} · 用 Markdown 写的，没有花里胡哨的东西</footer>
</div>
${script}
</body>
</html>`;
}

const card = (p) => `<li class="card">
  <a class="name" href="${esc(p.url || '#')}">${esc(p.name)}</a>
  <p class="desc">${esc(p.desc)}</p>
  <div class="tags">${p.tags.map((t) => `<span class="badge">${esc(t)}</span>`).join('')}</div>
</li>`;

const postItem = (p) => `<li>
  <a class="title" href="./posts/${p.slug}.html">${esc(p.title)}</a><span class="date">${esc(p.date)}</span>
  <p class="desc">${esc(p.excerpt)}</p>
</li>`;

const contactItems = CONTACTS.map((c) => `<li><span class="label">${esc(c.label)}</span>${
  c.url ? `<a href="${esc(c.url)}">${esc(c.value)}</a>` : esc(c.value)
}</li>`).join('\n');

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'posts'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'style.css'), CSS, 'utf8');

/* 首页 */
const homeProjects = projects.slice(0, HOME_PROJECTS);
fs.writeFileSync(path.join(DIST, 'index.html'), page({
  title: `${SITE.title} · ${SITE.subtitle}`,
  content: `<p class="intro">${esc(SITE.intro)}</p>

<h2 class="sec">项目${projects.length > HOME_PROJECTS ? `<a class="more" href="./projects.html">全部 ${projects.length} 个 →</a>` : ''}</h2>
<ul class="grid">
${homeProjects.map(card).join('\n') || '<li class="card"><p class="desc">暂无</p></li>'}
</ul>

<h2 class="sec">文章</h2>
<ul class="list">
${posts.map(postItem).join('\n') || '<li><span class="desc">还没写，以后会有的。</span></li>'}
</ul>

<h2 class="sec">联系</h2>
<ul class="contacts">
${contactItems}
</ul>`,
}), 'utf8');

/* 全部项目页 */
const byCat = new Map();
for (const p of projects) {
  if (!byCat.has(p.category)) byCat.set(p.category, []);
  byCat.get(p.category).push(p);
}
const catBlocks = [...byCat.entries()]
  .sort((a, b) => b[1].length - a[1].length)
  .map(([cat, list]) => `<p class="cat" data-cat="${esc(cat)}">${esc(cat)} · ${list.length}</p>
<ul class="grid">
${list.map(card).join('\n')}
</ul>`).join('\n');

fs.writeFileSync(path.join(DIST, 'projects.html'), page({
  title: `全部项目 · ${SITE.title}`,
  content: `<h1 style="font-size:1.4rem;margin-bottom:1rem">全部项目</h1>
<input class="search" id="q" type="search" placeholder="搜索项目名或介绍…" autocomplete="off">
<div id="list">
${catBlocks}
</div>`,
  script: `<script>
const q = document.getElementById('q');
const cards = [...document.querySelectorAll('#list .card')];
document.querySelectorAll('#list .cat').forEach((el) => el.dataset.orig = el.textContent);
q.addEventListener('input', () => {
  const s = q.value.trim().toLowerCase();
  for (const c of cards) c.hidden = s && !c.textContent.toLowerCase().includes(s);
  document.querySelectorAll('#list .cat').forEach((el) => {
    let n = el.nextElementSibling;
    let count = 0;
    while (n && n.classList.contains('grid')) {
      count += [...n.children].filter((li) => !li.hidden).length;
      n = n.nextElementSibling;
    }
    el.hidden = s ? count === 0 : false;
  });
});
</script>`,
}), 'utf8');

/* 文章页 */
for (const p of posts) {
  const tags = p.tags.map((t) => `<span>#${esc(t)}</span>`).join('');
  fs.writeFileSync(path.join(DIST, 'posts', `${p.slug}.html`), page({
    title: `${p.title} · ${SITE.title}`,
    depth: 1,
    content: `<article class="post">
<h1>${esc(p.title)}</h1>
<p class="meta">${esc(p.date)}${tags ? ' · <span class="tags">' + tags + '</span>' : ''}</p>
${p.html}
</article>`,
  }), 'utf8');
}

console.log(`生成完成：${projects.length} 个项目（首页 ${homeProjects.length} 个）/ ${posts.length} 篇文章 -> docs/`);
