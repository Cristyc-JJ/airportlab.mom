---
title: "Trojan 协议基础知识：TLS 伪装原理与证书校验要求 - AirportLab 机场推荐博客"
h1: "Trojan 协议基础知识：TLS 伪装原理与证书校验要求"
description: "解释 Trojan 协议如何将代理流量封装在标准 HTTPS/TLS 443 端口通信中，以及证书校验、SNI 与客户端配置要点。"
category: "protocols"
categoryLabel: "协议与客户端"
keyword: "Trojan协议是什么"
summary: "Trojan 模仿标准 HTTPS 网站流量特征，通过 443 端口的完整 TLS 握手完成身份校验，兼容绝大多数桌面与移动端代理客户端。"
updatedAt: "2026-12-12"
sourceType: "协议项目文档"
sources:
  - label: "Trojan 协议规范文档"
    note: "TLS 传输伪装与回落（Fallback）Web 服务机制"
relatedSlugs: ["protocols/vless", "protocols/shadowsocks", "guides/node-connection-troubleshooting"]
faq:
  - q: "Trojan 节点提示证书错误时，可以在客户端勾选“跳过证书验证（skip-cert-verify）”吗？"
    a: "不建议长期关闭证书验证。跳过验证会削弱对服务端身份的校验，可能引入中间人风险。应先检查系统时间、更新订阅确认商家是否更换了域名证书。"
---

## 1. 工作原理

**Trojan** 的设计思路是直接运行在标准 **TLS（HTTPS 443 端口）**之上：

1. 客户端与服务端完成标准的 TLS 握手；
2. 握手成功后，客户端发送包含密码哈希的请求头；
3. 若密码校验通过，服务端作为代理转发目标流量；若收到非法或普通浏览器探测请求，服务端则直接回落（Fallback）展示一个正常的静态网页。

## 2. 在 12 家品牌中的普及度

在当前收录的 12 家品牌资料中，绝大多数均标注支持 Trojan（如边缘节点、极连云、光年梯、速界、可信云、云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速）。对于不确定客户端是否支持 VLESS 或 Hysteria 2 的用户，Trojan 通常是兼容性最稳妥的备选协议之一。
