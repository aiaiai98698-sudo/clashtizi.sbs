---
seoTitle: "客户端无法启动排查"
description: "核对安装包架构、运行库依赖、官方来源与配置目录备份策略。"
updatedAt: "2026-12-19"
breadcrumb: "客户端无法启动排查"
---
# 客户端无法启动排查

> <strong>快速判断：</strong>不要直接重装覆盖旧目录，先备份 profiles 配置再排查缺失依赖。

## 针对性检查要点

1. 核对平台与 CPU 架构：Windows 区分 x64/ARM64；macOS 区分 Apple Silicon 与 Intel；Android 区分 arm64-v8a 与 v7a。
2. 补齐桌面运行依赖：Windows 版部分基于 Tauri/Electron 的软件依赖 WebView2 Runtime 或 VC++ Redistributable。
3. 检查权限与安全提示：macOS 首次启动第三方开源应用需按官方说明确认发布者签名，切勿永久关闭 SIP。
4. 保留备份后排查坏配置：将本地 profiles 目录改名备份，再用空白配置测试是否能正常拉起主界面。

## 安全回滚原则

修改前保留原配置副本，每次只调整一个参数；切勿将完整日志或订阅链接粘贴到公开页面。

## 关联工具

- 返回 [交互式故障诊断助手](/diagnostics/) 切换分支
- 使用 [订阅兼容性检查器](/tools/compatibility-check/) 核对品牌支持条件
