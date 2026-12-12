---
title: "机场订阅是什么：订阅链接的作用与更新方式 - AirportLab 机场推荐博客"
h1: "机场订阅是什么：订阅链接的作用与更新方式"
description: "说明机场订阅 URL 的数据结构、Clash/Base64 格式区别、自动更新机制，以及订阅凭据泄露的风险与防范。"
category: "basics"
categoryLabel: "机场基础"
keyword: "机场订阅是什么意思"
summary: "订阅链接是机场后台与本地客户端之间同步节点配置与流量信息的桥梁，同时也是包含用户身份令牌的敏感凭据。"
updatedAt: "2026-12-12"
sourceType: "技术解释与操作规范"
sources:
  - label: "Mihomo 托管配置（Profile）规范"
    note: "YAML 订阅结构与 HTTP 响应头流量信息字段说明"
relatedSlugs: ["basics/what-is-airport", "guides/subscription-update-troubleshooting", "protocols/clash-vs-mihomo"]
faq:
  - q: "为什么订阅链接绝对不能发到公共群聊或截图展示？"
    a: "订阅 URL 尾部通常带有个人唯一 token。任何人拿到该链接都可以直接拉取你的全部节点并消耗你的套餐流量，相当于把账号密钥交给了对方。"
  - q: "客户端更新订阅需要开着代理吗？"
    a: "多数机场的订阅域名在国内直连即可拉取；如果当前开启的旧节点已经失效，开着代理反而会导致更新请求卡死。通常建议先关闭系统代理再点击更新。"
---

## 1. 订阅链接的作用

**机场订阅（Subscription URL）**是一个由服务商面板生成的 HTTPS 接口地址。客户端向该地址发起 GET 请求后，服务端会实时返回该用户当前套餐权限下的全部节点列表、端口、密码与分流规则，并在 HTTP 响应头（如 `subscription-userinfo`）中附带已用流量、总流量与套餐到期时间戳。

通过订阅机制，服务商在后台更换节点 IP、调整端口或新增地区时，用户无需手动逐条修改参数，只需在客户端点击“更新订阅”即可同步最新配置。

## 2. 常见订阅格式区分

| 格式类型 | 适用客户端 | 内容特点 |
|---|---|---|
| **Base64 通用格式** | v2rayN、Shadowrocket、V2rayNG | 将多条 `ss://`、`vmess://`、`vless://`、`trojan://` 节点链接拼接后做 Base64 编码，仅含节点不含复杂规则 |
| **Clash / Mihomo YAML** | Clash Verge Rev、FlClash、Mihomo Party | 完整 YAML 配置文件，同时包含 `proxies`（节点）、`proxy-groups`（策略组）、`rules`（分流规则）与 `dns` |
| **sing-box JSON** | sing-box 原生客户端、SFI/SFA | 遵循 sing-box 配置 schema 的 JSON 文件 |

## 3. 订阅安全与防泄漏原则

1. **视同密码保管**：切勿将完整订阅链接发给他人、公开截图，或粘贴到来源不明的第三方在线“订阅转换”网站。
2. **发现异常立即重置**：如果账户面板出现非本人使用时段的高额流量消耗，应第一时间登录机场官网点击**重置订阅链接（Reset Subscription）**，使旧 token 立即作废。
3. **保存防失联发布页**：当某个订阅域名被屏蔽或轮换时，需通过官方公告页获取新面板地址重新复制链接。
