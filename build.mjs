// 极简静态博客生成器：读 posts/*.md → 生成 dist/ 下的静态网页
// 用法：node build.mjs      （或双击 build.bat）

import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

const ROOT = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const POSTS_DIR = path.join(ROOT, 'posts');
const DIST = path.join(ROOT, 'docs'); // GitHub Pages 支持从 /docs 目录发布

const SITE = {
  title: '我的博客',
  subtitle: '记录踩过的坑和做过的东西',
  author: 'clehj',
};

marked.setOptions({ gfm: true, breaks: false });

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('[') && v.endsWith(']')) {
      v = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    } else {
      v = v.replace(/^["']|["']$/g, '');
    }
    data[kv[1]] = v;
  }
  return { data, body: raw.slice(m[0].length) };
}

function stripMd(text) {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const posts = [];
if (fs.existsSync(POSTS_DIR)) {
  for (const file of fs.readdirSync(POSTS_DIR)) {
    if (!file.endsWith('.md')) continue;
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
    const { data, body } = parseFrontmatter(raw);
    const slug = file.replace(/\.md$/, '');
    const html = marked.parse(body);
    const text = stripMd(body);
    const excerpt = data.description || text.slice(0, 90) + (text.length > 90 ? '…' : '');
    posts.push({
      slug,
      title: data.title || slug,
      date: data.date || '',
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
      excerpt,
      html,
    });
  }
}
posts.sort((a, b) => String(b.date).localeCompare(String(a.date)));

const CSS = `:root{color-scheme:light dark;--fg:#222;--muted:#777;--bg:#fff;--line:#e5e5e5;--code:#f6f6f6;--link:#2563eb}
@media (prefers-color-scheme:dark){:root{--fg:#ddd;--muted:#888;--bg:#141414;--line:#2a2a2a;--code:#1d1d1d;--link:#7aa2f7}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.8 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}
.wrap{max-width:42rem;margin:0 auto;padding:3.5rem 1.25rem 5rem}
header.site{display:flex;align-items:baseline;gap:.75rem;margin-bottom:3rem}
header.site a.home{font-size:1.05rem;font-weight:600;color:var(--fg);text-decoration:none}
header.site span.sub{color:var(--muted);font-size:.85rem}
a{color:var(--link);text-decoration:none}
a:hover{text-decoration:underline}
h1{font-size:1.6rem;line-height:1.35;margin:0 0 1.5rem}
h2{font-size:1.2rem;margin:2.5rem 0 .75rem}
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
.meta{color:var(--muted);font-size:.82rem;margin:0 0 2rem}
.tags a,.tags span{display:inline-block;margin-right:.5rem;color:var(--muted);font-size:.78rem}
.list{list-style:none;padding:0;margin:0}
.list li{padding:1.05rem 0;border-bottom:1px solid var(--line)}
.list li:last-child{border-bottom:0}
.list .title{font-size:1.05rem;color:var(--fg);font-weight:500}
.list .date{color:var(--muted);font-size:.78rem;margin-left:.5rem;font-weight:400}
.list .excerpt{color:var(--muted);font-size:.88rem;margin:.35rem 0 0}
footer.site{margin-top:4rem;padding-top:1.5rem;border-top:1px solid var(--line);color:var(--muted);font-size:.8rem}
`;

function page({ title, content, isHome }) {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${isHome ? '' : '../'}style.css">
</head>
<body>
<div class="wrap">
<header class="site">
  <a class="home" href="${isHome ? './' : '../'}">${esc(SITE.title)}</a>
  <span class="sub">${esc(SITE.subtitle)}</span>
</header>
${content}
<footer class="site">${esc(SITE.author)} · 用 Markdown 写的，没有花里胡哨的东西</footer>
</div>
</body>
</html>`;
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'posts'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'style.css'), CSS, 'utf8');

const items = posts.map((p) => `<li>
  <a class="title" href="./posts/${p.slug}.html">${esc(p.title)}</a><span class="date">${esc(p.date)}</span>
  <p class="excerpt">${esc(p.excerpt)}</p>
</li>`).join('\n');

fs.writeFileSync(path.join(DIST, 'index.html'), page({
  title: SITE.title,
  isHome: true,
  content: `<ul class="list">\n${items || '<li>还没有文章</li>'}\n</ul>`,
}), 'utf8');

for (const p of posts) {
  const tags = p.tags.map((t) => `<span>#${esc(t)}</span>`).join('');
  fs.writeFileSync(path.join(DIST, 'posts', `${p.slug}.html`), page({
    title: `${p.title} · ${SITE.title}`,
    isHome: false,
    content: `<article>
<h1>${esc(p.title)}</h1>
<p class="meta">${esc(p.date)}${tags ? ' · ' + tags : ''}</p>
${p.html}
</article>`,
  }), 'utf8');
}

console.log(`生成完成：${posts.length} 篇文章 -> docs/`);
for (const p of posts) console.log(`  posts/${p.slug}.html  ${p.title}`);
