---
title: "v2rayN 客户端使用基础：Windows 核心切换与系统代理 - AirportLab 机场推荐博客"
h1: "v2rayN 客户端使用基础：Windows 核心切换与系统代理"
description: "说明 Windows 桌面端常用开源客户端 v2rayN 的核心引擎选择（Xray/sing-box）、订阅分组更新及系统代理与 TUN 模式区别。"
category: "protocols"
categoryLabel: "协议与客户端"
keyword: "v2rayN怎么使用"
summary: "v2rayN 是 Windows 平台历史悠久的多内核图形前端，同时支持 Xray-core 与 sing-box 内核，适合搭配通用或 Base64 机场订阅。"
updatedAt: "2026-12-12"
sourceType: "客户端官方文档整理"
sources:
  - label: "v2rayN 开源项目文档"
    note: "多内核调度、系统代理设置与 TUN 模式说明"
relatedSlugs: ["protocols/vless", "protocols/sing-box-basics", "guides/subscription-update-troubleshooting"]
faq:
  - q: "v2rayN 导入机场订阅后节点为空怎么办？"
    a: "请先确认在机场后台复制的是通用 Base64 订阅而非 Clash YAML 订阅；若仍失败，暂时关闭底部系统代理后再点击“更新订阅（不通过代理）”。"
---

## 1. 客户端定位

**v2rayN** 本身是一个图形化界面前端，底层可以调用 **Xray-core**、**sing-box** 或 **Mihomo** 等开源代理内核。这种多内核设计使其能够兼容 VMess、VLESS Reality、Trojan、Shadowsocks 与 Hysteria 2 等几乎全部现代协议。

## 2. 基础使用步骤

1. **订阅分组导入**：点击顶部菜单 `订阅分组 → 订阅分组设置 → 添加`，填入备注与机场通用订阅地址，确定后选择 `更新全部订阅（不通过代理）`。
2. **设置系统代理**：在软件底部的状态栏中，将“系统代理”切换为 **自动配置系统代理**（开启）或 **清除系统代理**（关闭）；路由模式选择 `绕过大陆` 或默认规则。
3. **检查活动节点**：选中节点后按 `Enter` 设为活动服务器，再通过 `Ctrl+R` 测试真连接延迟（注意部分节点仅支持真连接而非 ICMP ping）。

## 3. 常见注意事项

- 若需要让不支持系统代理的终端工具或游戏走代理，可在底部开启 `Tun 模式`（需管理员权限）。
- 退出 v2rayN 前确保系统代理已正常清除，否则浏览器可能提示无法连接互联网。
