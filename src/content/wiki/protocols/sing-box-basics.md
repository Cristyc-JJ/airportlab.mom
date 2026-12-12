---
title: "sing-box 客户端使用基础：通用代理平台与 JSON 配置特性 - AirportLab 机场推荐博客"
h1: "sing-box 客户端使用基础：通用代理平台与 JSON 配置特性"
description: "介绍新一代通用代理核心 sing-box 的跨平台架构、对 VLESS/Hysteria 2 的原生支持，以及机场 JSON 订阅的配置方式。"
category: "protocols"
categoryLabel: "协议与客户端"
keyword: "sing-box是什么"
summary: "sing-box 是一个跨平台的通用代理核心，同时支持 Windows、macOS、Linux、Android 与 iOS，在现代机场协议支持上表现全面。"
updatedAt: "2026-12-12"
sourceType: "协议与客户端官方文档"
sources:
  - label: "sing-box 官方文档"
    note: "JSON 配置结构、入站/出站与规则集（Rule-Set）规范"
relatedSlugs: ["protocols/clash-vs-mihomo", "protocols/vless", "protocols/hysteria2"]
faq:
  - q: "如果机场没有提供 sing-box 专用订阅链接，还能用 sing-box 吗？"
    a: "直接使用原版 sing-box 图形客户端（SFI/SFA/SFM）需要完整的 sing-box JSON 配置文件；若机场只提供 Clash 或通用订阅，可以改用内置 sing-box 内核的第三方前端（如 v2rayN、NekoBox 或 Hiddify）。"
---

## 1. sing-box 的技术定位

**sing-box** 旨在用统一、高性能的 Go 语言架构替代分散的代理工具链。它原生支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC 等协议，并提供统一的 `rule-set` 二进制规则集格式，内存占用通常低于旧版同类内核。

## 2. 配置与使用要点

1. **配置格式要求严格**：原版 sing-box 使用标准 JSON 配置，不支持直接粘贴 Clash 的 `.yaml` 文件。
2. **注意版本更新差异**：sing-box 迭代较快，部分旧版 JSON 字段（如早期 outbound DNS 写法）在新版内核中可能已弃用，导出配置时应确认机场模板与客户端版本匹配。
3. **跨端前端生态**：目前 Windows 端的 v2rayN、Android 端的 NekoBox/Hiddify 以及 iOS 端的 SFI（sing-box for Apple）均能调用 sing-box 核心能力。
