---
title: "延迟、抖动和丢包分别代表什么 - AirportLab 机场推荐博客"
h1: "延迟、抖动和丢包分别代表什么"
description: "用通俗与量化方式解释网络测速中的 RTT 延迟、Jitter 抖动、Packet Loss 丢包率以及下载吞吐之间的区别与适用场景。"
category: "lines"
categoryLabel: "线路与节点"
keyword: "机场测速指标"
summary: "客户端测速显示的“50ms”仅代表单次握手延迟，无法反映连续丢包与波动；真实体验需结合 RTT 延迟、Jitter 抖动、丢包率与吞吐量共同判断。"
updatedAt: "2026-12-12"
sourceType: "网络测量基础"
sources:
  - label: "IETF IPPM 网络性能测量框架"
    note: "单向/往返延迟、延迟变化（Jitter）与丢包率定义"
relatedSlugs: ["lines/routing-paths", "guides/peak-hour-speed-changes", "guides/node-connection-troubleshooting"]
faq:
  - q: "为什么客户端测速显示 60ms，看网页还是觉得卡顿？"
    a: "客户端面板上的数字通常只是一次性的握手探测结果。如果存在 5% 以上的丢包或剧烈抖动，TCP 会不断触发重传和拥塞退避，导致网页加载明显卡顿。"
---

## 1. 四项核心网络指标对照

| 指标名称 | 英文与单位 | 物理含义 | 最受影响的场景 |
|---|---|---|---|
| **往返延迟（Latency / RTT）** | ms（毫秒） | 数据包从本地发出到收到对端响应的总时间 | 网页首包响应、SSH 终端敲命令、实时游戏 |
| **抖动（Jitter）** | ms（毫秒） | 连续多次数据包延迟之间的波动幅度 | 语音/视频会议、实时对战、AI 语音对话 |
| **丢包率（Packet Loss）** | %（百分比） | 发送的数据包中未能到达对端的比例 | 长连接保持、文件上传、流式输出中断 |
| **吞吐量（Throughput）** | Mbps 或 MB/s | 单位时间内成功传输的数据量（1 MB/s ≈ 8 Mbps） | 4K/8K 视频缓冲、大文件下载与网盘同步 |

## 2. 为什么不能只看测速峰值截图

第三方宣传页中常见的“晚高峰 420Mbps / 500Mbps”往往是多线程并发下载某大型测速节点得到的瞬间峰值。对日常办公、AI 编程或视频会议而言，**低丢包（接近 0%）与低抖动**远比极高的单次下载带宽更重要。
