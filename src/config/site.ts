export interface NavSubItem {
  label: string;
  href: string;
  desc?: string;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavSubItem[];
}

export const SITE = {
  name: '机场博客',
  cnName: '跨境网络与节点独立评测实验室',
  tagline: '客观、克制、数据驱动的跨境网络基础设施与节点性能独立评测博客',
  description:
    '机场博客专注跨境电商办公、AI 开发者科研及 4K 流媒体场景的节点晚高峰实测、协议解析与客户端分流指南。',
  url: 'https://2027jichangbk.click',
  locale: 'zh-CN',
  email: 'editorial@2027jichangbk.click',
  telegram: {
    handle: '@ace668811',
    channelUrl: 'https://t.me/ace668811',
    label: 'Telegram 联系：@ace668811',
  },
  affiliateDisclosure: '含推广链接，通过链接注册可能为本站带来佣金。本站为独立第三方评测博客，非任何被评测品牌官方，不作退款、隐私或服务质量承诺。',
  noticeBar: {
    enabled: true,
    badge: '站点联系',
    text: '机场博客为独立第三方评测站点（非品牌官方），商务合作与反馈请联系 Telegram：@ace668811。',
    ctaLabel: '联系 @ace668811',
    ctaHref: 'https://t.me/ace668811',
  },
  indexNow: {
    key: '7f3c9a2e4b814d60a5c8e193b7d420f6',
    endpoint: 'https://api.indexnow.org/indexnow',
  },
  nav: [
    {
      label: '精选排行',
      href: '/nodes-lab/',
      children: [
        { label: '2027 机场推荐总指南', href: '/rankings/2027-airport-recommendation-guide/', desc: '避开虚标测速，挑选稳定专线的核心标准' },
        { label: '2027 Top 23 实测总榜', href: '/nodes-lab/', desc: '晚高峰三网延迟、带宽与评分总表' },
        { label: '¥8–15 便宜月付机场推荐', href: '/rankings/budget-airport-under-10-yuan/', desc: '低门槛 IEPL 专线横向对比' },
        { label: '4K 流媒体机场推荐', href: '/rankings/streaming-4k-airport-picks/', desc: 'Netflix / YouTube / Disney+ 晚高峰选型' },
        { label: 'AI 开发与科研专线榜', href: '/rankings/best-for-ai/', desc: 'Claude / ChatGPT 零风控选型' },
        { label: '闪电鼠 vs 大佬云对比', href: '/rankings/shandianshu-vs-dalaoyun/', desc: '同价位 ¥8/月双强横向评测' },
      ],
    },
    {
      label: '品牌评测',
      href: '/reviews/',
      children: [
        { label: '23 家品牌档案总库', href: '/reviews/', desc: '覆盖全部收录服务商的独立档案' },
        { label: '#1 闪电鼠深度评测（主推）', href: '/reviews/shandianshu-review/', desc: 'IEPL+内网专线 · 优惠码 sd88' },
        { label: '#2 大佬云深度评测', href: '/reviews/dalaoyun-review/', desc: '¥8/月 IEPL 专线 · 优惠码 dly88' },
        { label: '#3 神行加速评测', href: '/reviews/shenxing-review/', desc: '前六梯队 · 优惠码 sx0077' },
        { label: '#4 榴莲云评测', href: '/reviews/liulianyun-review/', desc: '¥8/月高性价比 · 优惠码 ll88' },
        { label: '#5 云界线 / #6 环球梯 / #7 极连云', href: '/reviews/yunjiexian-review/', desc: '前七梯队深度档案与横向对比' },
      ],
    },
    {
      label: '价格与选型',
      href: '/pricing/',
      children: [
        { label: '套餐价格阶梯数据库', href: '/pricing/', desc: '¥8 / ¥15-18 / ¥20-30 分档对比' },
        { label: '智能选型与单 GB 精算', href: '/tools/', desc: '按预算匹配与流量真实单价计算' },
        { label: '客户端兼容性查询', href: '/clients/', desc: '按系统与协议匹配开源客户端' },
      ],
    },
    {
      label: '客户端与教程',
      href: '/guides/',
      children: [
        { label: '市面主流 AI 工具网络全教程', href: '/guides/ai-tools-network-guide/', desc: 'ChatGPT / Claude / Gemini / Cursor / MJ' },
        { label: 'Windows 客户端教程', href: '/guides/windows-client-setup-guide/', desc: 'Clash Verge Rev / FlClash / v2rayN' },
        { label: 'iOS 客户端教程', href: '/guides/ios-client-setup-guide/', desc: 'Shadowrocket 小火箭 / Stash / Hiddify' },
        { label: 'Android 安卓客户端教程', href: '/guides/android-client-setup-guide/', desc: 'FlClash / v2rayNG 后台防杀配置' },
        { label: '跨境电商与外贸办公指南', href: '/guides/cross-border-ecommerce-network-guide/', desc: '多账号防关联与固定出口配置' },
        { label: 'Clash Verge Rev 分流教程', href: '/guides/clash-verge-rev-split-rules/', desc: 'TUN 模式、Fake-IP 与 AI 固定出口' },
        { label: '订阅失败与节点超时排查', href: '/guides/clash-verge-subscription-troubleshooting/', desc: '时间校准、内核兼容与冲突修复' },
        { label: 'VPN 与专线机场区别', href: '/guides/vpn-vs-airport-difference/', desc: '协议、分流粒度与成本全方位对比' },
        { label: '客户端兼容性数据库', href: '/clients/', desc: '全平台支持矩阵与协议查询' },
      ],
    },
    {
      label: '技术百科与风控',
      href: '/wiki/',
      children: [
        { label: 'IEPL 与 IPLC 专线区别', href: '/wiki/iepl-vs-iplc/', desc: '底层架构与抗晚高峰丢包解析' },
        { label: 'VLESS / Reality 协议解析', href: '/wiki/vless-reality-protocol/', desc: '轻量级传输原理与客户端支持' },
        { label: '节点流量倍率与真实成本', href: '/wiki/airport-traffic-multiplier-explained/', desc: '识破 2x–5x 倍率虚标套餐' },
        { label: '原生 IP 与广播 IP 区别', href: '/wiki/native-ip-vs-broadcast-ip/', desc: '流媒体解锁与 AI 风控核心机制' },
        { label: '跑路预警与灵车识别清单', href: '/guides/airport-scam-risk-checklist/', desc: '避坑指南与低成本防失联策略' },
      ],
    },
    {
      label: '专题地图',
      href: '/topics/',
      children: [
        { label: '全站专题集群与 HTML 地图', href: '/topics/', desc: '三大内容体系与 9 大关键词矩阵' },
        { label: '全站静态全文检索', href: '/search/', desc: 'Pagefind 秒级检索评测、优惠码与教程' },
      ],
    },
  ] as NavItem[],
  complianceNote:
    '声明：本站为独立第三方评测博客，非任何被评测品牌官方，亦不代为承诺退款、隐私、安全及服务质量（具体以第三方服务商实时条款为准）。本站含推广链接，通过链接注册可能为本站带来佣金；编辑评价与实测记录保持独立，不受商业推广影响。联系 Telegram：@ace668811。',
};
