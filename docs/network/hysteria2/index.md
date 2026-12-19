---
seoTitle: "Hysteria 2 协议说明与客户端兼容要点"
description: "基于QUIC（UDP）的拥塞控制传输协议，在高丢包或高延迟链路上具有特定吞吐表现。"
updatedAt: "2026-12-19"
breadcrumb: "Hysteria 2"
---
# Hysteria 2 协议说明

> <strong>一句话定义：</strong>基于QUIC（UDP）的拥塞控制传输协议，在高丢包或高延迟链路上具有特定吞吐表现。

## 客户端兼容提醒

需要较新版本的Mihomo、sing-box、Shadowrocket、Stash等内核与客户端。

## 常见误区与排查要点

受运营商UDP QoS或路由器防火墙影响明显；若网络环境限速或屏蔽UDP，表现可能不如TCP协议。

关联入口：[协议与Clash内核兼容专题](/compatibility/protocols/) · [客户端知识中心](/clients/)
