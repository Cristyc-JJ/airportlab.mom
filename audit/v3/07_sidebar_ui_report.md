# 07｜独立滚动侧边栏与 UI 重构报告（AirportLab V3.0）

- **整改日期**：2026-12-12
- **核心文件**：`src/components/RightBrandRail.astro`、`src/components/LeftNavRail.astro`、`src/styles/tokens.css`、`src/styles/wiki.css`

## 1. 独立滚动参数与行为验证

- **宽度配置**：左栏 `210px`，中间主栏 `minmax(0, 1fr)`（`max-width: 820px`），右栏 `288px`。
- **Sticky 与独立滚动**：
  - `position: sticky; top: calc(var(--header-height) + 16px);`
  - `max-height: calc(100dvh - var(--header-height) - 32px);`
  - `overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable;`
  - 显式保留可见细滚动条（`scrollbar-width: thin` 与 `::-webkit-scrollbar` 7px 滑块），并添加 `tabindex="0"` 支持键盘方向键与 PageUp/PageDown 滚动。
- **右侧栏 6 大模块顺序**：
  1. 边缘节点唯一重点推荐（Logo、简介、官方注册入口）
  2. 边缘节点套餐资料（月付 ¥15/¥22、年付 ¥98 含 ¥89 历史口径、IPLC 1x、不限设备、不限时包）
  3. 12 家机场品牌快速目录（可展开/收起 `<details open>`）
  4. 相关文章
  5. 机场选购指南
  6. 最新文章
- **移动端适配（`<768px`）**：自动取消三栏固定布局，右栏转为正文内默认折叠的 `<details>` 模块，不遮挡文章阅读。
