# 03｜跨站内容冲突分析报告（AirportLab V3.0）

- **审计日期**：2026-12-12
- **审计原则**：`DATA SHARED / CONTENT DIFFERENT / INTENT DIFFERENT`

## 1. 扫描覆盖与真实状态

- 共检查 13 个相关联项目（含指令指定 8 个核心项目 + 工作区另外 5 个关联博客）：
  - **已扫描（11 个）**：`airportpro.pro`、`jichangvalue.blog`、`jiedianlab.cc`、`tizipro.top`、`vpnrank.blog`、`jichang-tuijian.co`、`2027jichangtuijian.blog`、`jichangfan.blog`、`jichangmax.cc`、`clashtizi.mom`、`jichangai.blog`。
  - **不可访问 / 未扫描（2 个）**：`jichang-k.blog`、`jichangqingdan.blog`（不在当前工作区，如实标记 `NOT ACCESSIBLE`）。

## 2. 冲突排查结论

- **完全相同内容**：在 Title、H1、正文长段（≥60字）及可见 FAQ 问题四项维度，与 11 个已扫描站点重叠数均为 **0**。
- **共享事实数据**：12 家品牌基础名称、官方注册入口、公开价格区间与冲突记录与事实库保持一致，但品牌简介与页面组织均独立编写，未复用他站整段宣传文案。
- **搜索意图隔离**：AirportLab 的核心词条以知识百科与资料核对视角组织，与商业排行榜门户区分明确。
