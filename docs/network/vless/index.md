---
seoTitle: "VLESS 协议说明与客户端兼容要点"
description: "无状态轻量传输协议，本身不强制内置加密，通常配合TLS或REALITY等传输安全层使用。"
updatedAt: "2026-12-19"
breadcrumb: "VLESS"
---
# VLESS 协议说明

> <strong>一句话定义：</strong>无状态轻量传输协议，本身不强制内置加密，通常配合TLS或REALITY等传输安全层使用。

## 客户端兼容提醒

主流Mihomo、Xray、sing-box内核均涉及支持，但具体传输组合（如REALITY、Vision）高度依赖客户端内核版本。

## 常见误区与排查要点

机场写明支持VLESS不等于一定能用旧版Clash，需核对内核是否升级到Mihomo及订阅模板是否兼容。

关联入口：[协议与Clash内核兼容专题](/compatibility/protocols/) · [客户端知识中心](/clients/)
