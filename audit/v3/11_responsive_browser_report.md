# 11｜响应式与浏览器真实渲染报告（AirportLab V3.0）

- **测试日期**：2026-12-12
- **测试脚本**：`scripts/test-responsive.mjs`（本地静态服务 + Headless Chromium）

## 测试覆盖

- **10 组视口宽度**：`320px`、`360px`、`375px`、`390px`、`414px`、`768px`、`1024px`、`1280px`、`1440px`、`1920px`
- **10 个代表页面**：`/`、`/basics/`、`/lines/iplc/`、`/plans/traffic-multiplier/`、`/protocols/vless/`、`/guides/how-to-read-airport-info/`、`/brands/`、`/brands/edgenova/`、`/faq/`、`/search/`
- **总测试组合**：**100** 组（10 × 10）

## 实测结果

- **横向溢出**：**0**（全部 100 组均满足 `scrollWidth <= innerWidth`）
- **图片与 Logo 加载**：**0** 断图
- **JS / 页面报错**：**0**
- **桌面端右侧边栏独立滚动实测**（`1280px` / `1440px`）：`position: sticky`、`overflow-y: auto`、`overscroll-behavior: contain` 生效，且设置 `scrollTop = 120` 实测可独立滚动。
- **移动端折叠验证**（`375px`）：右侧栏切换为非 sticky 正文内 `<details>` 模块，默认收起不遮挡阅读。
