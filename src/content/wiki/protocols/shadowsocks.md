---
title: "Shadowsocks 协议基础知识：原理、加密套件与适用特征 - AirportLab 机场推荐博客"
h1: "Shadowsocks 协议基础知识：原理、加密套件与适用特征"
description: "介绍 Shadowsocks（SS）代理协议的设计原理、AEAD 与 2022 现代加密套件、低客户端开销特征及在专线机场中的应用。"
category: "protocols"
categoryLabel: "协议与客户端"
keyword: "Shadowsocks是什么"
summary: "Shadowsocks 是一种轻量级加密代理协议，因计算开销低、几乎全客户端原生兼容，在 IPLC/IEPL 专线机场中依然广泛使用。"
updatedAt: "2026-12-12"
sourceType: "协议项目文档"
sources:
  - label: "Shadowsocks SIP002 / SIP022 协议规范"
    note: "AEAD 与 Shadowsocks 2022 加密传输规范"
relatedSlugs: ["protocols/vmess", "protocols/trojan", "protocols/vless"]
faq:
  - q: "Shadowsocks 比 VLESS 或 Trojan 更慢吗？"
    a: "不会。相反，Shadowsocks 的加密封装开销极低，在路由器等低性能硬件上往往比需要完整 TLS 握手的协议吞吐更高。实际速度主要取决于线路而非协议名称。"
---

## 1. 协议定位与特点

**Shadowsocks（简称 SS）**最初设计目标是作为轻量级的 SOCKS5 加密转发通道。现代机场中常见的 Shadowsocks 多采用 AEAD 加密套件（如 `aes-128-gcm`、`chacha20-ietf-poly1305`）或更新的 `2022-blake3-aes-128-gcm`。

## 2. 在机场中的主要应用

1. **全客户端兼容性最高**：几乎所有桌面端与移动端代理软件（Clash Verge Rev、Mihomo、Shadowrocket、v2rayN、sing-box、路由器插件）均原生支持。
2. **常见于专线机场**：由于 IPLC/IEPL 专线本身走二层或私有跨境链路，服务商无需复杂的伪装外壳即可获得较低开销，因此边缘节点、极连云、快狸、云界线等均将 Shadowsocks 作为基础支持协议之一。

## 3. 使用时的注意边界

- 在普通公网直连环境下，裸 Shadowsocks 缺乏标准 TLS 证书特征，抗深度包检测（DPI）能力弱于带 TLS 的 Trojan 或 VLESS Reality。
- 避免使用已被淘汰的旧版非 AEAD 加密方式（如 `rc4-md5`、`aes-256-cfb`）。
