# HUD 元素

共 28 个 HUD 元素 / 78 个设置项。
HUD 元素在 HUD 编辑器（开启 `HudEditor` 模块）里拖动摆放；每个元素还有三个通用设置：`Bind`（显示/隐藏的快捷键）、`Scale`（缩放）、`Default`（重置为默认值）。


---

## BaritoneProcess — 路径进程

- 说明：显示 Baritone 正在做什么
- 英文说明：Shows what Baritone is doing
- 分类：客户端　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/client/BaritoneProcess.kt`

（没有额外设置项）

---

## ModuleList — 模块列表

- 说明：已启用模块列表
- 英文说明：List of enabled modules
- 分类：客户端　默认显示：是
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/client/ModuleList.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Sorting Mode | 排序模式 | 枚举 | `SortingMode.LENGTH` | Length | — | — |
| Show Invisible | 显示隐身 | 开关 | `false` | — | — | — |
| Rainbow | 彩虹 | 开关 | `true` | — | — | — |
| Rainbow Length | 彩虹长度 | 滑块 | `10.0f` | 1.0f..20.0f | — | rainbow |
| Indexed Hue | 索引色相 | 滑块 | `0.5f` | 0.0f..1.0f | — | rainbow |
| Primary Color | 主色 | 颜色 | `ColorHolder(155, 144, 255)` | — | 界面主色 | — |
| Secondary Color | 副色 | 颜色 | `ColorHolder(255, 255, 255)` | — | 颜色设置（RGBA） | — |

---

## Username — 玩家名

- 说明：玩家用户名
- 英文说明：Player username
- 分类：客户端　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/client/Username.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Prefix | 前缀 | 文本 | `"Welcome"` | — | — | — |
| Suffix | 后缀 | 文本 | `""` | — | — | — |

---

## Watermark — 水印

- 说明：KAMI Blue 水印
- 英文说明：KAMI Blue watermark
- 分类：客户端　默认显示：是
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/client/WaterMark.kt`

（没有额外设置项）

---

## Armor — 盔甲

- 说明：显示盔甲的耐久和数量
- 英文说明：Show the durability of armor and the count of them
- 分类：战斗　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/combat/Armor.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Classic | 经典 | 开关 | `false` | — | — | — |
| ArmorCount | 盔甲数量 | 开关 | `true` | — | 数量上限 | — |
| CountElytras | 统计鞘翅 | 开关 | `false` | — | 数量上限 | armorCount |
| Durability Percentage | 耐久百分比 | 开关 | `true` | — | — | — |
| Durability Bar | 耐久条 | 开关 | `false` | — | — | — |

---

## CombatItemCount — 战斗物品计数

- 说明：统计金苹果、水晶等战斗物品数量
- 英文说明：Counts combat items like gapples, crystal, etc
- 分类：战斗　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/combat/CombatItemCount.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Arrow | 箭 | 开关 | `true` | — | — | — |
| Crystal | 水晶 | 开关 | `true` | — | — | — |
| Gapple | 金苹果 | 开关 | `true` | — | — | — |
| Totem | 图腾 | 开关 | `true` | — | — | — |
| Xp Bottle | 经验瓶 | 开关 | `true` | — | — | — |
| Pearl | 珍珠 | 开关 | `false` | — | — | — |
| Chorus Fruit | 紫颂果 | 开关 | `false` | — | — | — |
| Show Icon | 显示图标 | 开关 | `true` | — | — | — |
| Horizontal | 水平 | 开关 | `true` | — | — | showIcon |

---

## CrystalDamage — 水晶伤害

- 说明：显示对目标和对自己的最大可能伤害与当前伤害
- 英文说明：Display the max potential damage and the current damage to you and target
- 分类：战斗　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/combat/CrystalDamage.kt`

（没有额外设置项）

---

## 2B2T Queue — 2B2T排队

- 说明：2B2T 排队长度
- 英文说明：Length of 2B2T Queue
- 分类：杂项　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/misc/Queue2B2T.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Has Shown Warning | 已显示警告 | 开关 | `false` | — | — | false |
| Show | 显示 | 枚举 | `Show.BOTH` | BOTH | — | — |

---

## CPS — 点击速度

- 说明：每秒点击次数
- 英文说明：Display your clicks per second.
- 分类：杂项　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/misc/CPS.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Average Speed Time | 平均速度时间 | 滑块 | `2.0f` | 1.0f..5.0f | The period of time to measure, in seconds | — |

---

## FPS — 帧率

- 说明：游戏帧率
- 英文说明：Frame per second in game
- 分类：杂项　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/misc/FPS.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Show Average | 显示平均值 | 开关 | `true` | — | — | — |
| Show Min | 显示最小 | 开关 | `false` | — | — | — |
| Show Max | 显示最大 | 开关 | `false` | — | — | — |

---

## MemoryUsage — 内存占用

- 说明：显示已用、已分配和最大内存
- 英文说明：Display the used, allocated and max memory
- 分类：杂项　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/misc/MemoryUsage.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Show Allocated | 显示已分配 | 开关 | `false` | — | — | — |
| Show Max | 显示最大 | 开关 | `false` | — | — | — |

---

## Ping — 延迟

- 说明：客户端与服务器之间的延迟
- 英文说明：Delay between client and server
- 分类：杂项　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/misc/Ping.kt`

（没有额外设置项）

---

## ServerBrand — 服务器类型

- 说明：服务器的品牌或类型
- 英文说明：Brand / type of the server
- 分类：杂项　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/misc/ServerBrand.kt`

（没有额外设置项）

---

## TPS — 服务器TPS

- 说明：服务器 TPS
- 英文说明：Server TPS
- 分类：杂项　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/misc/TPS.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Use milliseconds | 使用毫秒 | 开关 | `false` | — | Use milliseconds per tick instead of ticks per second | — |

---

## Time — 系统时间

- 说明：系统日期和时间
- 英文说明：System date and time
- 分类：杂项　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/misc/Time.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Show Date | 显示日期 | 开关 | `true` | — | — | — |
| Show Time | 显示时间 | 开关 | `true` | — | 时间相关阈值 | — |
| Date Format | 日期格式 | 枚举 | `TimeUtils.DateFormat.DDMMYY` | — | — | showDate |
| Time Format | 时间格式 | 枚举 | `TimeUtils.TimeFormat.HHMM` | — | 时间相关阈值 | showTime |
| Time Unit | 时间单位 | 枚举 | `TimeUtils.TimeUnit.H12` | — | 时间相关阈值 | showTime |

---

## Direction — 朝向

- 说明：玩家当前朝向
- 英文说明：Direction of player facing to
- 分类：玩家　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/player/Direction.kt`

（没有额外设置项）

---

## Durability — 耐久

- 说明：手持物品的耐久
- 英文说明：Durability of holding items
- 分类：玩家　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/player/Durability.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Show Item Name | 显示物品名 | 开关 | `true` | — | — | — |
| Show Offhand | 显示副手 | 开关 | `false` | — | — | — |
| Show Percentage | 显示百分比 | 开关 | `true` | — | — | — |

---

## InventoryViewer — 背包查看

- 说明：显示背包内的物品
- 英文说明：Items in Inventory
- 分类：玩家　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/player/InventoryViewer.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Minecraft Texture | 原版材质 | 开关 | `false` | — | — | — |
| Show Icon | 显示图标 | 开关 | `false` | — | — | !mcTexture |
| Icon Scale | 图标缩放 | 滑块 | `0.5f` | 0.1f..1.0f | 缩放倍数 | !mcTexture  且  showIcon |
| Border | 边框 | 开关 | `true` | — | — | !mcTexture |
| Border Color | 边框颜色 | 颜色 | `ColorHolder(111, 166, 222, 255)` | — | 颜色设置（RGBA） | !mcTexture  且  border |
| Background | 背景 | 开关 | `true` | — | — | !mcTexture |
| Background Color | 背景颜色 | 颜色 | `ColorHolder(30, 36, 48, 127)` | — | 背景颜色 | !mcTexture  且  background |

---

## PlayerModel — 玩家模型

- 说明：显示玩家模型（自己或攻击过的玩家）
- 英文说明：Your player icon, or players you attacked
- 分类：玩家　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/player/PlayerModel.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Reset Delay | 重置延迟 | 滑块 | `100` | 0..200 | 动作间隔/延迟（单位见模块，常见为 tick 或毫秒） | — |
| Emulate Pitch | 模拟俯仰 | 开关 | `true` | — | — | — |
| Emulate Yaw | 模拟偏航 | 开关 | `false` | — | — | — |

---

## PlayerSpeed — 移动速度

- 说明：玩家移动速度
- 英文说明：Player movement speed
- 分类：玩家　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/player/PlayerSpeed.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Speed Unit | 速度单位 | 枚举 | `SpeedUnit.MPS` | m/s/km/h/mph | 速度大小 | — |
| Average Speed Ticks | 平均速度刻数 | 滑块 | `10` | 1..50 | 速度大小 | — |

---

## Rotation — 视角旋转

- 说明：玩家旋转角度
- 英文说明：Player rotation
- 分类：玩家　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/player/Rotation.kt`

（没有额外设置项）

---

## TimerSpeed — 计时速度

- 说明：客户端计时的速度
- 英文说明：Client side timer speed
- 分类：玩家　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/player/TimerSpeed.kt`

（没有额外设置项）

---

## Biome — 生物群系

- 说明：显示当前生物群系
- 英文说明：Display the current biome you are in
- 分类：WORLD　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/world/Biome.kt`

（没有额外设置项）

---

## Coordinate — 坐标

- 说明：显示当前坐标
- 英文说明：Display the current coordinate
- 分类：WORLD　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/world/Coordinate.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Show X | 显示 X | 开关 | `true` | — | — | — |
| Show Y | 显示 Y | 开关 | `true` | — | — | — |
| Show Z | 显示 Z | 开关 | `true` | — | — | — |
| Show Nether/Overworld | 显示下界/主世界 | 开关 | `true` | — | — | — |
| Decimal Places | 小数位数 | 滑块 | `1` | 0..4 | — | — |
| Thousands Separator | 千位分隔符 | 开关 | `false` | — | — | — |

---

## EntityList — 实体列表

- 说明：附近实体列表
- 英文说明：List of entities nearby
- 分类：WORLD　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/world/EntityList.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Items | 物品 | 开关 | `true` | — | 是否显示/处理物品 | — |
| Passive Mobs | 被动生物 | 开关 | `true` | — | 是否包含被动生物（动物） | — |
| Neutral Mobs | 中立生物 | 开关 | `true` | — | 是否包含中立生物 | — |
| Hostile Mobs | 敌对生物 | 开关 | `true` | — | 是否包含敌对生物 | — |
| Max Entries | 最大条目 | 滑块 | `8` | 4..32 | — | — |
| Range | 范围 | 滑块 | `64` | 16..256 | 作用距离上限，单位：格 | — |

---

## Radar — 雷达

- 说明：显示实体和新区块
- 英文说明：Shows entities and new chunks
- 分类：WORLD　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/world/Radar.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Players | 玩家 | 开关 | `true` | — | 是否对玩家生效 / 是否显示玩家 | — |
| Passive Mobs | 被动生物 | 开关 | `false` | — | 是否包含被动生物（动物） | — |
| Neutral Mobs | 中立生物 | 开关 | `true` | — | 是否包含中立生物 | — |
| Hostile Mobs | 敌对生物 | 开关 | `true` | — | 是否包含敌对生物 | — |
| Invisible Entities | 隐身实体 | 开关 | `true` | — | — | — |

---

## TextRadar — 文字雷达

- 说明：附近玩家列表
- 英文说明：List of players nearby
- 分类：WORLD　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/world/TextRadar.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Health | 生命值 | 开关 | `true` | — | 血量阈值 | — |
| Ping | 延迟 | 开关 | `false` | — | — | — |
| Combat Potion | 战斗药水 | 开关 | `true` | — | — | — |
| Distance | 距离 | 开关 | `true` | — | 距离 | — |
| Friend | 好友 | 开关 | `true` | — | — | — |
| Max Entries | 最大条目 | 滑块 | `8` | 4..32 | — | — |
| Range | 范围 | 滑块 | `64` | 16..256 | 作用距离上限，单位：格 | — |

---

## WorldTime — 世界时间

- 说明：游戏世界内的时间
- 英文说明：Time in the Minecraft world
- 分类：WORLD　默认显示：否
- 源码：`src/main/kotlin/org/kamiblue/client/gui/hudgui/elements/world/WorldTime.kt`

| 设置项 | 中文 | 类型 | 默认值 | 范围/选项 | 说明 | 显示条件 |
|---|---|---|---|---|---|---|
| Display Mode | 显示模式 | 枚举 | `DisplayMode.H24` | 12-Hours/24-Hours/Real Time/Ticks | — | — |
| From Midnight | 从午夜起 | 开关 | `true` | — | — | displayMode = DisplayMode.REAL_TIME  或  displayMode = DisplayMode.TICKS |