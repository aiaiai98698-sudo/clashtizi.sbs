---
seoTitle: "Trojan 协议说明与客户端兼容要点"
description: "模仿标准TLS/HTTPS流量的代理协议，依赖有效TLS证书与密码鉴权。"
updatedAt: "2026-12-19"
breadcrumb: "Trojan"
---
# Trojan 协议说明

> <strong>一句话定义：</strong>模仿标准TLS/HTTPS流量的代理协议，依赖有效TLS证书与密码鉴权。

## 客户端兼容提醒

Clash/Mihomo、Shadowrocket、Stash、v2rayN/NG、sing-box均广泛支持常见Trojan配置。

## 常见误区与排查要点

若域名证书过期、系统时间偏差过大或SNI配置错误，会表现为全部节点TLS握手超时。

关联入口：[协议与Clash内核兼容专题](/compatibility/protocols/) · [客户端知识中心](/clients/)
