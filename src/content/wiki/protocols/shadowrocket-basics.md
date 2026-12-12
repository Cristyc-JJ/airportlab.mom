---
title: "Shadowrocket 客户端使用基础：iOS 订阅导入与规则模式 - AirportLab 机场推荐博客"
h1: "Shadowrocket 客户端使用基础：iOS 订阅导入与规则模式"
description: "介绍 iPhone 与 iPad 上 Shadowrocket（小火箭）的合规获取前提、订阅导入步骤、全局路由模式选择与移动网络切换要点。"
category: "protocols"
categoryLabel: "协议与客户端"
keyword: "Shadowrocket怎么使用"
summary: "Shadowrocket 是 iOS 生态中常见的多协议代理客户端，使用前需自备合规 Apple ID 获取，并按路由模式与系统 VPN 权限完成配置。"
updatedAt: "2026-12-12"
sourceType: "客户端操作基础"
sources:
  - label: "Apple App Store 与 iOS NEPacketTunnelProvider 系统机制说明"
    note: "iOS VPN 配置授权与应用上架地区规则"
relatedSlugs: ["basics/airport-vs-vpn-vs-proxy", "basics/what-is-airport-subscription", "guides/node-connection-troubleshooting"]
faq:
  - q: "购买机场套餐后，Shadowrocket 会免费赠送吗？"
    a: "通常不会。机场订阅费与 App Store 客户端购买授权是相互独立的费用。切勿使用陌生人提供的共享 Apple ID 登录设备 iCloud，以免带来锁机与隐私风险。"
---

## 1. 获取与安装前提

- Shadowrocket 属于 App Store 付费应用，不同地区商店上架状态与价格可能随政策调整。
- 请务必使用**本人持有**的 Apple ID 从官方 App Store 下载，不要轻信网络上的共享账号。

## 2. 基础配置流程

1. **复制订阅链接**：在机场官网面板选择 Shadowrocket 或通用订阅格式并复制 URL。
2. **添加订阅**：打开 Shadowrocket → 点击右上角 `+` → 类型选择 `Subscribe` → 粘贴 URL 并保存，应用会自动拉取节点列表。
3. **选择全局路由模式**：
   - **配置（Config）**：按规则分流（推荐日常使用，国内直连、海外走代理）。
   - **代理（Proxy）**：全部流量走代理（仅适合短时排查规则问题）。
   - **直连（Direct）**：全部直连，不走节点。
4. **授权系统 VPN 配置**：首次打开连接开关时，按系统提示通过面容 ID 或密码允许添加 VPN 配置。

## 3. 移动端常见问题

在 Wi-Fi 与 4G/5G 蜂窝网络之间切换时，部分连接可能需要 1–3 秒重新握手；若锁屏后断连，可检查本地是否开启了多个冲突的 VPN 扩展或低电量限制。
