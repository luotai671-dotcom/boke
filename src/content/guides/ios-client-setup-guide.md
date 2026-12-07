---
title: "iOS 客户端使用全教程（2027）：Shadowrocket 小火箭 / Stash / Hiddify 上手指南"
description: "iPhone 与 iPad 代理客户端完整教程：包含 Shadowrocket（小火箭）、Stash 与 Hiddify 的安装说明、VLESS 订阅导入、规则分流与省电配置。"
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
cluster: "ai-dev-network"
clusterRole: "cluster"
relatedSlugs:
  - "ai-tools-network-guide"
  - "windows-client-setup-guide"
  - "clash-verge-subscription-troubleshooting"
tldr: "iOS 端最稳妥的选择是 Shadowrocket（小火箭），原生支持 VLESS 且功耗极低；安装后将全局路由设为“配置”即可实现国内直连、海外分流，无需手动频繁开关。"
category: "客户端配置"
difficulty: "入门"
estimatedMinutes: 6
steps:
  - name: "准备海外 Apple ID 获取客户端"
    text: "国区 App Store 已下架相关代理工具，需登录美区或其他海外区 Apple ID 下载 Shadowrocket（付费一次）或免费开源的 Hiddify。"
  - name: "导入 VLESS 订阅链接"
    text: "在 Safari 打开服务商后台点击“一键导入 Shadowrocket”，或复制订阅地址在 Shadowrocket 右上角点击 + 号选择【Subscribe】粘贴导入。"
  - name: "将全局路由切换为“配置”"
    text: "在 Shadowrocket 首页将【全局路由】从“代理”改为“配置”，确保微信、支付宝、国内视频走直连，不消耗套餐流量。"
  - name: "开启连接并授权系统 VPN 描述文件"
    text: "首次连接会弹出系统授权提示，点击允许并输入锁屏密码即可；建议在设置中开启“按需连接”实现后台自动重连。"
faq:
  - q: "iPhone 挂着小火箭一直开着会很费电或消耗国内流量吗？"
    a: "只要把全局路由设为“配置（Rule）”而非“代理（Proxy）”，国内 App 流量全部本地直连，既不扣机场套餐流量，Shadowrocket 的待机功耗也极低。"
  - q: "iOS 不想花钱买 Shadowrocket 有免费替代吗？"
    a: "可以在海外区 App Store 免费下载 Hiddify 或 Karing，同样支持 VLESS 协议与规则分流。"
---

## 一、 iOS 主流客户端对比

- **Shadowrocket（小火箭）**：iOS 装机必备，兼容性极强，支持 VLESS、Reality、Trojan、Hysteria2，规则生态最丰富。
- **Stash**：适合同时在 macOS/iOS 使用同一套 Clash YAML 配置文件的用户。
- **Hiddify / Karing**：免费开源，支持 sing-box 内核，适合作为零付费入门选择。

## 二、 实用技巧：Wi-Fi 与 5G 切换不掉线

在 Shadowrocket 【设置】&rarr;【按需连接】中开启按需连接并保留默认规则，从室内 Wi-Fi 出门切换到 5G 蜂窝网络时，VPN 隧道会自动平滑重建，无需手动重连。更多客户端兼容性可前往 [客户端兼容性数据库](/clients/) 查询。
