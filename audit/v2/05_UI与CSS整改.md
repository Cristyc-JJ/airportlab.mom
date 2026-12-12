# 05｜UI 与 CSS 整改报告（AirportLab V2.0）

- **整改日期**：2026-12-12
- **视觉方向**：Editorial Knowledge Portal（保留纯白 `#FFFFFF`、深灰 `#202122`、蓝链 `#0645AD`、细灰边框与柔和浅灰底）
- **备份文件**：`audit/v2/backup/wiki.v1.css`

## 1. 解决的问题与新增能力

1. **三栏宽度与阅读体验**：`.portal-layout` 采用 `210px` 左栏 + `minmax(0, 1fr)`（`max-width: 820px`）中栏 + `268px` 右栏，避免正文铺满超宽屏。
2. **主推与目录层级**：新增 `.editorial-hero`、`.featured-edgenova-box`、`.brand-directory-list`（悬停高亮背景与品牌名称并展示摘要）以及 `.wiki-infobox.is-featured-rail`。
3. **轻量交互**：顶部阅读进度条 `.reading-progress`、目录滚动高亮 `.is-active`、平滑滚动与 `prefers-reduced-motion` 支持。
4. **克制约束**：0 Emoji、0 大图 Hero、0 霓虹渐变、0 三列卡片墙、0 浮动机器人。
