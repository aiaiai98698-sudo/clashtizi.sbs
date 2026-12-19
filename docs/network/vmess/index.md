---
seoTitle: "VMess 协议说明与客户端兼容要点"
description: "V2Ray生态早期核心协议，依赖UUID鉴权，支持多种底层传输方式。"
updatedAt: "2026-12-19"
breadcrumb: "VMess"
---
# VMess 协议说明

> <strong>一句话定义：</strong>V2Ray生态早期核心协议，依赖UUID鉴权，支持多种底层传输方式。

## 客户端兼容提醒

v2rayN、v2rayNG、Mihomo、sing-box及Shadowrocket均支持标准VMess节点。

## 常见误区与排查要点

对客户端系统时间精度较敏感，时间偏移较大可能导致鉴权失败而看似节点超时。

关联入口：[协议与Clash内核兼容专题](/compatibility/protocols/) · [客户端知识中心](/clients/)
