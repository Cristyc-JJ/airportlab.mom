# 08｜SEO 审计报告（AirportLab）

- **审计日期**：2026-12-12
- **审计工具**：`scripts/audit-airportlab.mjs`

## 检查结果汇总

- **构建页面总数**：**65** 页（含 `/404.html`）
- **XML Sitemap 收录**：`dist/sitemap-index.xml` / `dist/sitemap-0.xml` 共 **64** 个规范 URL（已排除 `/404.html`）
- **HTML Sitemap**：`/sitemap/` 完整列出全部栏目、38 篇百科文章、12 家品牌档案及说明页
- **Robots**：`public/robots.txt` 允许抓取并指向 `https://airportlab.mom/sitemap-index.xml`
- **RSS**：`/rss.xml` 收录全部 38 篇原创百科词条
- **Title / Description / H1**：64 个可索引页面 100% 唯一 Title、唯一 Meta Description、严格单一 `<h1>`
- **Canonical**：100% 输出 `https://airportlab.mom/...` 绝对规范链接
- **JSON-LD**：全部页面均含合法 `Organization` + `WebSite` + `WebPage` + `BreadcrumbList`；百科与品牌页附 `Article` 与 `FAQPage`（与页面可见 `<details>` FAQ 一致）
- **Pagefind 中文全文检索**：`dist/pagefind/` 索引 **60** 个正文页面、**9,866** 词
- **断链与重复段落**：**0** 断链、**0** 站内重复长段
