# 历史博客差异化审计报告（Phase 00）

- **审计日期**：2026-12-12
- **审计范围**：用户指定的 16 个关联项目（实测可访问并已扫描 10 个，不可访问 6 个标记 `NOT ACCESSIBLE / NOT SCANNED`）

## 1. 16 个项目扫描状态总表

| 序号 | 项目 | 扫描状态 | 技术栈 | 构建页面数 | 核心定位（已观测） |
|---:|---|---|---|---:|---|
| 1 | `airportpro.pro` | `SCANNED` | Astro | 77 | 年度机场推荐综合评测门户 |
| 2 | `jichangvalue.blog` | `SCANNED` | Astro | 72 | 机场优选：性价比与选购决策 |
| 3 | `jiedianlab.cc` | `SCANNED` | Astro | 56 | 节点兰博：机场节点与品牌介绍 |
| 4 | `tizipro.top` | `SCANNED` | Astro | 99 | 梯子Pro：2026–2027 梯子与机场排行榜 |
| 5 | `vpnrank.blog` | `SCANNED` | Astro | 65 | VPNRank：VPN 与机场推荐榜 |
| 6 | `2027jichangtuijian.blog` | `SCANNED` | Astro | 75 | 2027 机场推荐专题评审榜单 |
| 7 | `jichangqingdan.blog` | `NOT ACCESSIBLE / NOT SCANNED` | — | — | 不在当前工作区 |
| 8 | `jichang-tuijian.co` | `SCANNED` | Astro | 142 | 旧站升级：边缘节点主推 + 品牌资料库 + AI 工具图鉴 |
| 9 | `jcdy.blog` | `NOT ACCESSIBLE / NOT SCANNED` | — | — | 不在当前工作区 |
| 10 | `jichang-k.blog` | `NOT ACCESSIBLE / NOT SCANNED` | — | — | 不在当前工作区 |
| 11 | `jichangsho.blog` | `NOT ACCESSIBLE / NOT SCANNED` | — | — | 不在当前工作区 |
| 12 | `jichangriji.cc` | `NOT ACCESSIBLE / NOT SCANNED` | — | — | 不在当前工作区 |
| 13 | `jichangfan.blog` | `SCANNED` | Astro | 133 | 优质机场推荐与品牌排行榜评测门户 |
| 14 | `jichangmax.cc` | `SCANNED` | Astro | 80 | 机场推荐指南、排行榜与 12 家品牌评测 |
| 15 | `clashtizi.mom` | `SCANNED` | Astro | 97 | 梯子推荐、Clash 选择与使用教程 |
| 16 | `tizishouce.blog` | `NOT ACCESSIBLE / NOT SCANNED` | — | — | 不在当前工作区 |

## 2. AirportLab（airportlab.mom）的绝对差异化定位

- **拒绝同质化**：上述 10 个可访问站点全部以「商业排行榜」「品牌推荐卡片墙」「门户级套餐对比」「深色/渐变 Hero 或杂志风卡片」为主体。
- **AirportLab 唯一定位**：**纯文本、知识解释型、百科式专题博客（AirportLab Plain Knowledge Edition）**。
  - **视觉差异**：纯白背景 `#FFFFFF`、维基百科式蓝链接 `#0645AD`、细灰边框 `#A2A9B1`、零 Hero 大图、零渐变、零圆角卡片墙、零动画、零 Emoji、零浮动机器人。
  - **结构差异**：首页不放推荐榜单与品牌海报，采用「百科知识总目录 → 基础概念 → 线路与节点 → 套餐与计费 → 协议与客户端 → 2026–2027 选购指南 → 12 家品牌文字档案索引 → 近期更新 → FAQ」。
  - **内容逻辑**：`概念解释 → 技术原理 → 类型区分 → 套餐知识 → 使用方法 → 选择依据 → 品牌资料`。
