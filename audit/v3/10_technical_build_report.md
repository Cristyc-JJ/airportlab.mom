# 10｜技术构建与索引报告（AirportLab V3.0）

- **构建日期**：2026-12-12
- **平台兼容性**：Astro 5 静态输出（`output: 'static'`，直接兼容 Cloudflare Pages）

## 命令实测结果

| 命令 | 结果 | 关键输出 |
|---|---|---|
| `npm.cmd run check` | **PASS** | `33 files: 0 errors, 0 warnings, 0 hints` |
| `npm.cmd run build` | **PASS** | `65 page(s) built`，`postbuild` 自动完成 Pagefind 中文索引 |
| `npx pagefind --site dist` | **PASS** | Indexed **60** pages, **9,932** words (`zh-cn`) |
| `npm.cmd run audit` | **PASS** | `65 pages, 64 sitemapUrls, emojiCount: 0, issues: []` |
| `node scripts/v3-scan.mjs` | **PASS** | `AI phrase hits: 0`（已将 11 处“本文介绍/拆解/说明”型模板句全部重写） |
