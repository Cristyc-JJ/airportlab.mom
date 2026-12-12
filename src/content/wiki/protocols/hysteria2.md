---
title: "Hysteria 2 协议基础知识：基于 QUIC 的高丢包优化原理 - AirportLab 机场推荐博客"
h1: "Hysteria 2 协议基础知识：基于 QUIC 的高丢包优化原理"
description: "解释 Hysteria 2 协议基于 UDP/QUIC 的 Brutal 拥塞控制原理，说明其在跨国高丢包网络下的表现及运营商 UDP QoS 限制边界。"
category: "protocols"
categoryLabel: "协议与客户端"
keyword: "Hysteria 2是什么"
summary: "Hysteria 2 是基于 QUIC（UDP）的现代代理协议，针对高丢包直连网络有明显吞吐优势，但也需要留意部分地区运营商对 UDP 的限速策略。"
updatedAt: "2026-12-12"
sourceType: "协议项目文档"
sources:
  - label: "Hysteria 2 官方协议文档"
    note: "QUIC 传输、HTTP/3 伪装与 Brutal 拥塞控制算法说明"
relatedSlugs: ["protocols/vless", "protocols/clash-vs-mihomo", "lines/latency-jitter-packet-loss"]
faq:
  - q: "所有网络环境下 Hysteria 2 都比 TCP 协议更快吗？"
    a: "不是。在部分严格限制或严重限速 UDP 大流量的校园网、企业内网或特定移动运营商环境下，基于 UDP 的 Hysteria 2 可能会被限速甚至阻断，此时应切回 Trojan 或 VLESS TCP 节点。"
---

## 1. 技术原理

传统基于 TCP 的代理协议在遇到国际出口 5%–15% 丢包时，会触发严厉的拥塞退避算法导致单线程速度骤降。**Hysteria 2** 基于 **QUIC（UDP）**与 HTTP/3 伪装构建，采用定制的 Brutal 拥塞控制机制，允许按预设带宽速率持续发包并快速重传丢失分片，从而在高丢包公网路径上保持较高吞吐。

## 2. 使用前提与限制

- **客户端要求**：需使用支持 Hysteria 2 的客户端，如 Mihomo（Clash Verge Rev）、sing-box、Hiddify 或新版 Shadowrocket（例如光年梯资料标注支持 Hysteria 2）。
- **端口与防火墙**：部分公共 Wi-Fi 或企业路由器可能屏蔽出站 UDP 流量，遇到 Hysteria 2 无法连通时应测试切换回 TCP 协议。
