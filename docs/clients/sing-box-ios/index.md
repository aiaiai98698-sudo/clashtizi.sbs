---
seoTitle: "SFI、sing-box（SFI） 客户端指南：支持平台、内核条件与订阅核对"
description: "了解sing-box for iOS的官方入口、Apple官方客户端、配置及分发状态、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "SFI、sing-box（SFI）"
evidenceStatus: "资料级档案（未执行本站全平台安装测试）"
jsonLd: [{"@context":"https://schema.org","@type":"SoftwareApplication","name":"SFI、sing-box（SFI）","applicationCategory":"UtilitiesApplication","operatingSystem":"iOS/iPadOS","url":"https://clashtizi.sbs/clients/sing-box-ios/","description":"sing-box for iOS是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究Apple官方客户端、配置及分发状态，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方Apple平台文档确认SFI/SFM/SFT命名体系；App Store名称与分发渠道可能变化，实际入口需从该文档复核。"}]
---
# SFI、sing-box（SFI） 客户端档案与适配指南

> <strong>直接结论（Answer-First）：</strong>sing-box for iOS是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究Apple官方客户端、配置及分发状态，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方Apple平台文档确认SFI/SFM/SFT命名体系；App Store名称与分发渠道可能变化，实际入口需从该文档复核。

## 基础实体信息

| 属性 | 资料记载 |
|---|---|
| 客户端实体 ID | `sing-box-ios` |
| 平台范围 | iOS/iPadOS |
| 关联内核 | 需以官方发布说明为准 |
| 涉及协议 | 依选用内核与版本而定 |
| 配置格式 | 需核对官方文档 |
| 授权方式提示 | 开源项目或免费工具，请以官方许可证为准 |
| 资料来源入口 | <a href="https://sing-box.sagernet.org/clients/apple/" rel="noopener noreferrer" target="_blank">查看官方项目或商店入口</a> |
| 检查说明 | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |

## 核心功能与研究方向

- <strong>功能事实记录：</strong>官方Apple平台文档确认SFI/SFM/SFT命名体系；App Store名称与分发渠道可能变化，实际入口需从该文档复核。
- <strong>独立研究重点：</strong>Apple官方客户端、配置及分发状态
- <strong>边界提醒：</strong>机场宣传支持“某协议”或“第三方订阅”不等于一定兼容该客户端的全部历史版本，导入前请先核对内核版本与配置格式。

## 安装与使用前核对

1. 核对你的设备系统版本、CPU 架构（x64 / arm64 / Universal / ABI）与目标发行包是否匹配。
2. 仅通过上方官方仓库或合法商店页面获取软件，切勿下载第三方二次打包文件或使用共享账号。
3. 升级大版本或更换内核前先备份现有本地配置文件，遇到报错可前往 [交互式故障诊断](/diagnostics/)。



## 相关工具与延伸

- [用兼容性检查器验证 SFI、sing-box（SFI） 与具体机场套餐](/tools/compatibility-check/)
- [返回客户端知识中心（28款）](/clients/)
- [查看订阅兼容性矩阵](/compatibility/)
