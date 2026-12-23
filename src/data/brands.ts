export interface BrandPlanRow {
  name: string;
  cycles: string;
  monthlyPrice: string;
  annualPrice: string;
  oneTimePrice: string;
  traffic: string;
  multiplier: string;
  note: string;
}

export interface BrandConflict {
  field: string;
  sourceA: string;
  sourceB: string;
  status: 'CONFLICT' | 'PENDING_VERIFY';
}

export interface BrandRecord {
  order: number;
  slug: string;
  name: string;
  englishName: string;
  logo: string;
  isFeatured: boolean;
  registerUrl: string;
  registerUrls?: string[];
  verificationStatus: 'VERIFIED' | 'VERIFIED_HTTP_REDIRECT';
  summary: string;
  lineInfo: string;
  regions: string;
  cyclesSummary: string;
  monthlyPriceSummary: string;
  annualPriceSummary: string;
  oneTimeSummary: string;
  trafficSummary: string;
  multiplier: string;
  protocols: string[];
  clients: string[];
  deviceLimit: string;
  refundPolicy: string;
  promoCode: string;
  updatedAt: string;
  sources: string[];
  plans: BrandPlanRow[];
  conflicts: BrandConflict[];
  faq: Array<{ q: string; a: string }>;
}

export const BRANDS: BrandRecord[] = [
  {
    order: 1,
    slug: 'edgenova',
    name: '边缘节点',
    englishName: 'EdgeNova',
    logo: '/images/brands/edgenova.webp',
    isFeatured: true,
    registerUrl: 'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registerUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    verificationStatus: 'VERIFIED',
    summary:
      '边缘节点（EdgeNova）为本站唯一重点介绍品牌，定位全线 IPLC 专线机场。公开资料涵盖 ¥15 体验月付（50GB）、¥22–¥200 常规月付梯度（120GB–1000GB）、限时年付以及永久不限时流量包，标注全节点 1x 倍率且不限同时在线设备数。',
    lineInfo: '全线 IPLC 专线（档案标注峰值 2.5Gbps，AI 访问建议避开香港节点，实际性能待实测）',
    regions: '普通套餐：香港 20、台湾 10、日本 10、新加坡 10、美国 10、韩国 3；不限时包：台湾 5、马来西亚 2 等',
    cyclesSummary: '月付 / 季付 / 半年付 / 年付 / 一次性不限时',
    monthlyPriceSummary: '¥15（50GB 体验）/ ¥22（120GB 标准）起至 ¥200（1000GB）',
    annualPriceSummary: '限时年付 ¥98/年（档案与 jichangssr.vip）或 ¥89/年（fanqiangjichang.cc）；标准年付 ¥225 起',
    oneTimeSummary: '¥100/100GB、¥399/450GB（档案）；另见 ¥168/200GB（fanqiangjichang.cc）',
    trafficSummary: '45GB–1000GB/月，或 100GB/200GB/450GB 一次性不限时',
    multiplier: '1x（资料标注全节点统一 1 倍率）',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN（参考资料提及）'],
    deviceLimit: '不限同时在线设备数（Windows / macOS / iOS / Android）',
    refundPolicy: '无公开无理由退款承诺；100G/450G 重置条款存在冲突需结账核对',
    promoCode: 'xk808（宣传 8 折，体验小包不参加）',
    updatedAt: '2026-12-12',
    sources: ['用户品牌档案 V3.0', 'fanqiangjichang.cc', 'jichangssr.vip', '注册页实测'],
    plans: [
      { name: '限时体验月付小包', cycles: '月付', monthlyPrice: '¥15', annualPrice: '—', oneTimePrice: '—', traffic: '50GB/月', multiplier: '1x', note: '不参加 xk808 折扣' },
      { name: '限时年付套餐', cycles: '年付（按月重置）', monthlyPrice: '—', annualPrice: '¥98（另录 ¥89）', oneTimePrice: '—', traffic: '45GB/月', multiplier: '1x', note: '两参考来源价格存在差异，以官网为准' },
      { name: '极界·标准套餐', cycles: '月/季/半年/年', monthlyPrice: '¥22', annualPrice: '¥225', oneTimePrice: '—', traffic: '120GB/月', multiplier: '1x', note: '季 ¥62 / 半年 ¥118' },
      { name: '极界·专享/进阶/高级/极限', cycles: '月/季/半年/年', monthlyPrice: '¥35–¥200', annualPrice: '¥357–¥2040', oneTimePrice: '—', traffic: '200GB–1000GB/月', multiplier: '1x', note: '梯度覆盖中高流量需求' },
      { name: '永久不限时流量包', cycles: '一次性付费', monthlyPrice: '—', annualPrice: '—', oneTimePrice: '¥100 / ¥399（另录 ¥168）', traffic: '100GB / 450GB（另录 200GB）', multiplier: '1x', note: '两来源版本不同，下单前核实面板' },
    ],
    conflicts: [
      { field: '限时年付价格', sourceA: '档案 V3.0 / jichangssr.vip: ¥98/年（45GB/月）', sourceB: 'fanqiangjichang.cc: ¥89/年', status: 'CONFLICT' },
      { field: '一次性不限时套餐', sourceA: '档案 V3.0: ¥100/100GB、¥399/450GB', sourceB: 'fanqiangjichang.cc: ¥168/200GB', status: 'CONFLICT' },
    ],
    faq: [
      { q: '边缘节点为什么出现 ¥89 与 ¥98 两种年付记录？', a: '不同时间抓取的参考站与原始档案存在口径差异，本站保留两方记录并标为 CONFLICT，购买时请以注册登录后官网商店实时标价为准。' },
      { q: '边缘节点适合使用 ChatGPT 或 Claude 吗？', a: '第三方资料提示使用 AI 工具时建议避开香港节点，实际解锁状态随出口 IP 与平台风控变化。' },
    ],
  },
  {
    order: 2,
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JiLianYun',
    logo: '/images/brands/jilianyun.webp',
    isFeatured: false,
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    verificationStatus: 'VERIFIED',
    summary:
      '极连云（JiLianYun）采用全 IPLC 专线与多站 BGP 中转架构，常规月付覆盖 100GB（¥18）至 1TB（¥122）四档，另设 ¥96/年（60GB/月）限时年付体验及不限时套餐，明确标注不接受退款。',
    lineInfo: '全 IPLC 专线 + 多站 BGP 中转（历史资料亦提 IEPL，待实测）',
    regions: '香港 20、台湾 10、日本 10、新加坡 10、美国 10、韩/马/泰/德/法/英/土等（参考 150+ 节点）',
    cyclesSummary: '月付 / 季付 / 半年付 / 年付 / 一次性',
    monthlyPriceSummary: '¥18（100GB）起至 ¥122（1TB）',
    annualPriceSummary: '¥96/年（体验 60GB/月）；常规年付 ¥183.6–¥1468.8（参考站 ¥172.8–¥1171.2）',
    oneTimeSummary: '¥399（卡片标 600GB 待核实，正文曾见 ¥680）',
    trafficSummary: '60GB–1000GB/月，或 600GB 一次性（待核实）',
    multiplier: '1x',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'Stash', 'v2rayN'],
    deviceLimit: '不限同时使用客户端数量（Win / Mac / iOS / Android）',
    refundPolicy: '明确不接受退款服务；年付体验提示福建、新疆地区谨慎下单',
    promoCode: 'JLY888 / ji8888（待结账验证）',
    updatedAt: '2026-12-12',
    sources: ['用户品牌档案 V3.0', 'fanqiangjichang.cc', 'jichangssr.vip'],
    plans: [
      { name: '限时年付套餐体验', cycles: '年付', monthlyPrice: '—', annualPrice: '¥96', oneTimePrice: '—', traffic: '60GB/月', multiplier: '1x', note: '福建、新疆地区提示谨慎下单' },
      { name: '基础套餐', cycles: '月/季/半年/年', monthlyPrice: '¥18', annualPrice: '¥183.6（参考 ¥172.8）', oneTimePrice: '—', traffic: '100GB/月', multiplier: '1x', note: '季 ¥51.3 / 半年 ¥97.2' },
      { name: '进阶 / 旗舰 / 尊享套餐', cycles: '月/季/半年/年', monthlyPrice: '¥32 / ¥61 / ¥122', annualPrice: '¥367–¥1468.8', oneTimePrice: '—', traffic: '200GB / 500GB / 1000GB', multiplier: '1x', note: '进阶与尊享部分周期存在价格倒挂' },
      { name: '极连云·不限时套餐', cycles: '一次性', monthlyPrice: '—', annualPrice: '—', oneTimePrice: '¥399（正文另见 ¥680）', traffic: '600GB（待核实）', multiplier: '1x', note: '重置价格与折扣规则存在冲突' },
    ],
    conflicts: [
      { field: '常规年付价格', sourceA: '档案 V3.0: ¥183.6 / ¥367 / ¥732 / ¥1468.8', sourceB: '参考站: ¥172.8 / ¥307.2 / ¥585.6 / ¥1171.2', status: 'CONFLICT' },
      { field: '不限时套餐价格', sourceA: '档案卡片: ¥399（600GB）', sourceB: '档案正文: ¥680（重置 ¥612）', status: 'PENDING_VERIFY' },
    ],
    faq: [
      { q: '极连云买季付或年付一定比月付便宜吗？', a: '不一定。原始记录显示进阶版季付 ¥102 高于月付 ¥32×3=¥96，购买长周期前需自行核对总价。' },
    ],
  },
  {
    order: 3,
    slug: 'guangnianti',
    name: '光年梯',
    englishName: 'Lightyear',
    logo: '/images/brands/guangnianti.webp',
    isFeatured: false,
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    verificationStatus: 'VERIFIED',
    summary:
      '光年梯（Lightyear）主打全程 IPLC 物理专线与 VLESS、Trojan、Hysteria 2 协议栈，月付 ¥18 起（110GB/月），另设 ¥89/年（50GB/月）限时年付及 ¥680/月（500GB）独享公网 IP 私人专线。',
    lineInfo: '全程 IPLC 物理专线 + 可选定制 IEPL 独享私人专线',
    regions: '香港、台湾、日本、新加坡、马来西亚、美国等（参考 120+ 节点）',
    cyclesSummary: '月付 / 季付 / 半年付 / 年付',
    monthlyPriceSummary: '¥18（110GB）起至 ¥130（900GB）；独享专线 ¥680/月',
    annualPriceSummary: '¥89/年（限时 50GB/月）；常规年付 ¥160–¥1248（参考 ¥172.8–¥1248）',
    oneTimeSummary: '暂无一次性套餐记录',
    trafficSummary: '50GB–900GB/月（独享专线 500GB/月）',
    multiplier: '1x',
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'Hiddify'],
    deviceLimit: '不限同时在线设备数（含路由器）',
    refundPolicy: '明确标注开通后不退款',
    promoCode: 'GNT80 / gnt6666（待结账验证）',
    updatedAt: '2026-12-12',
    sources: ['用户品牌档案 V3.0', 'fanqiangjichang.cc', 'jichangssr.vip'],
    plans: [
      { name: '年付限时套餐', cycles: '年付（每 30 天重置）', monthlyPrice: '—', annualPrice: '¥89', oneTimePrice: '—', traffic: '50GB/月', multiplier: '1x', note: '按购买日每 30 天重置' },
      { name: '入门 / 晋级 / 专业 / 至尊版', cycles: '月/季/半年/年', monthlyPrice: '¥18 / ¥34 / ¥68 / ¥130', annualPrice: '¥160–¥1248（参考 ¥172.8–¥1248）', oneTimePrice: '—', traffic: '110GB–900GB/月', multiplier: '1x', note: '宣传年 8 折与部分档位实算有差异' },
      { name: '独享私人专线节点', cycles: '月付', monthlyPrice: '¥680', annualPrice: '—', oneTimePrice: '—', traffic: '500GB/月', multiplier: '1x', note: '独立公网 IP 与独享带宽，地区可定制' },
    ],
    conflicts: [
      { field: '常规年付价格', sourceA: '档案 V3.0: ¥160 / ¥320 / ¥667 / ¥1248', sourceB: '参考站: ¥172.8 / ¥326.4 / ¥652.8 / ¥1248', status: 'CONFLICT' },
      { field: '协议支持列表', sourceA: '档案历史: VLESS', sourceB: '参考站: VLESS / Trojan / Hysteria 2', status: 'CONFLICT' },
    ],
    faq: [
      { q: '使用光年梯的 Hysteria 2 节点需要什么客户端？', a: '需使用支持 Hysteria 2 的客户端内核，如 Mihomo（Clash Verge Rev）、sing-box、Hiddify 或新版 Shadowrocket。' },
    ],
  },
  {
    order: 4,
    slug: 'speedworld',
    name: '速界',
    englishName: 'SpeedWorld',
    logo: '/images/brands/speedworld.webp',
    isFeatured: false,
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    verificationStatus: 'VERIFIED',
    summary:
      '速界（SpeedWorld）主打跨服游戏与主机场景优化，提供 ¥15（50GB）单月试用、¥90/年（70GB/月）限时年付以及四档月/季/半年/年付常规套餐，兼容 PC、移动端与 PS/Xbox 主机场景。',
    lineInfo: 'IPLC / IEPL 专线（档案记 IPLC，参考站记 IEPL 企业级专线）',
    regions: '香港 20、台湾 10、日本 10、新加坡 10、美国 10、韩国 3；极速档另列 68 个节点（参考 160+）',
    cyclesSummary: '月付 / 季付 / 半年付 / 年付',
    monthlyPriceSummary: '¥15（50GB 单月试用）；常规 ¥25–¥200',
    annualPriceSummary: '¥90/年（70GB/月）；常规年付 ¥230–¥2040',
    oneTimeSummary: '暂无一次性套餐记录',
    trafficSummary: '50GB–1000GB/月（参考站录 150GB–1200GB）',
    multiplier: '1x（或以官网节点为准）',
    protocols: ['V2Ray', 'VLESS', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '不限设备（支持 Win / Mac / iOS / Android / Router / PS / Xbox）',
    refundPolicy: '无公开无理由退款条款',
    promoCode: 'sujie888 / sss1111（试用不参加优惠）',
    updatedAt: '2026-12-12',
    sources: ['用户品牌档案 V3.0', 'fanqiangjichang.cc', 'jichangssr.vip'],
    plans: [
      { name: '单月试用', cycles: '月付', monthlyPrice: '¥15', annualPrice: '—', oneTimePrice: '—', traffic: '50GB/月', multiplier: '1x', note: '不参加优惠码' },
      { name: '限时年付', cycles: '年付', monthlyPrice: '—', annualPrice: '¥90', oneTimePrice: '—', traffic: '70GB/月', multiplier: '1x', note: '年付小包重置 ¥10' },
      { name: '极速/超速/光速/跃迁版', cycles: '月/季/半年/年', monthlyPrice: '¥25–¥200', annualPrice: '¥230–¥2040', oneTimePrice: '—', traffic: '130–1000GB（参考 150–1200GB）', multiplier: '1x/以面板为准', note: '超速版年付 ¥560 高于两次半年付 ¥540' },
    ],
    conflicts: [
      { field: '各档月流量配额', sourceA: '档案 V3.0: 130 / 260 / 550 / 1000GB', sourceB: '参考站: 150 / 300 / 600 / 1200GB', status: 'CONFLICT' },
      { field: '超速版年付定价', sourceA: '半年付 ¥270（两次 ¥540）', sourceB: '年付 ¥560（存在倒挂）', status: 'CONFLICT' },
    ],
    faq: [
      { q: '速界支持 PlayStation/Xbox 是指主机直接装软件吗？', a: '主机通常无法直接运行第三方代理客户端，一般需通过路由器代理或局域网共享方式接入，购买前需核对商家说明。' },
    ],
  },
  {
    order: 5,
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    logo: '/images/brands/kuaili.webp',
    isFeatured: false,
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    verificationStatus: 'VERIFIED',
    summary:
      '快狸（KuaiLi）提供 ¥15/月（50GB）月狸小套餐与 ¥120/年（30GB/月）森狸年付小套餐，常规四档覆盖 100GB–1000GB/月，线路在档案与参考站分别有 IEPL 与 BGP+专线备份两种描述，iOS 支持需在面板单独核实。',
    lineInfo: 'IEPL 专线（档案 V3.0）或 BGP 三网优化中转+专线备份（参考站）',
    regions: '香港 20、台湾 5、日本 10、新加坡 10、美国 10、马来西亚 2 及英/法/德/土/泰/巴等（参考 140+）',
    cyclesSummary: '月付 / 季付 / 半年付 / 年付',
    monthlyPriceSummary: '¥15（50GB）起至 ¥180（1000GB）',
    annualPriceSummary: '¥120/年（30GB/月）；常规年付 ¥255–¥2140',
    oneTimeSummary: '参考站标注以官网实时上架为准',
    trafficSummary: '30GB–1000GB/月（每 30 天刷新）',
    multiplier: '1x（档案标注）',
    protocols: ['V2Ray', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Mihomo', 'v2rayN（iOS/Shadowrocket 待面板确认）'],
    deviceLimit: '不限同时在线设备数（Win / Mac / Android；iOS 待核实）',
    refundPolicy: '无公开无理由退款条款',
    promoCode: 'kl888（待结账验证）',
    updatedAt: '2026-12-12',
    sources: ['用户品牌档案 V3.0', 'fanqiangjichang.cc', 'jichangssr.vip'],
    plans: [
      { name: '森狸年付小套餐', cycles: '年付', monthlyPrice: '—', annualPrice: '¥120', oneTimePrice: '—', traffic: '30GB/月', multiplier: '1x', note: '每 30 天刷新' },
      { name: '月狸月付小套餐', cycles: '月付', monthlyPrice: '¥15', annualPrice: '—', oneTimePrice: '—', traffic: '50GB/月', multiplier: '1x', note: '低门槛入门档' },
      { name: '小狸/灵狸/夜狸/天狸版', cycles: '月/季/半年/年', monthlyPrice: '¥22–¥180', annualPrice: '¥255–¥2140', oneTimePrice: '—', traffic: '100GB–1000GB/月', multiplier: '1x', note: '部分季付/半年付/年付存在倒挂' },
    ],
    conflicts: [
      { field: '线路类型', sourceA: '档案 V3.0: IEPL 专线', sourceB: '参考站: BGP 三网优化中转 + 专线备份', status: 'CONFLICT' },
      { field: 'iOS 支持情况', sourceA: '旧版平台列表未列 iOS', sourceB: '参考站提及 iOS / Shadowrocket', status: 'PENDING_VERIFY' },
    ],
    faq: [
      { q: '购买快狸长周期套餐前需要注意什么？', a: '档案记录显示夜狸季付、小狸/灵狸半年付及部分年付存在相对短周期的价格倒挂，务必先用月付乘以月数对比。' },
    ],
  },
  {
    order: 6,
    slug: 'kexinyun',
    name: '可信云',
    englishName: 'Kosing Cloud',
    logo: '/images/brands/kexinyun.webp',
    isFeatured: false,
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    verificationStatus: 'VERIFIED',
    summary:
      '可信云（Kosing Cloud）定位 IEPL 专线机场，支持 VLESS 与 Trojan 协议，提供 ¥15/月（60GB）月付小包、¥96/年（60GB/月）年费小礼包及 150GB–1200GB 常规四档，季/半年/年付阶梯折扣一致。',
    lineInfo: 'IEPL 专线（宣传无日志与加密传输，缺少独立安全审计）',
    regions: '香港、台湾、新加坡、日本、美国（档案 60+ 节点 / 参考站 110+ 节点）',
    cyclesSummary: '月付 / 季付 / 半年付 / 年付',
    monthlyPriceSummary: '¥15（60GB）起至 ¥200（1200GB）',
    annualPriceSummary: '¥96/年（60GB/月）；常规年付 ¥255–¥2040',
    oneTimeSummary: '暂无一次性套餐记录',
    trafficSummary: '60GB–1200GB/月',
    multiplier: '以官网节点标注为准',
    protocols: ['VLESS', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '全平台支持（并发数以官网条款为准）',
    refundPolicy: '无公开无理由退款条款',
    promoCode: 'kxy80 / kkk333（待结账验证）',
    updatedAt: '2026-12-12',
    sources: ['用户品牌档案 V3.0', 'fanqiangjichang.cc', 'jichangssr.vip'],
    plans: [
      { name: '可信云年费小礼包', cycles: '年付', monthlyPrice: '—', annualPrice: '¥96', oneTimePrice: '—', traffic: '60GB/月', multiplier: '待核实', note: '折合 ¥8.00/月' },
      { name: '可信云月付小包', cycles: '月付', monthlyPrice: '¥15', annualPrice: '—', oneTimePrice: '—', traffic: '60GB/月', multiplier: '待核实', note: '档案明确提及原生 IP、ChatGPT、TikTok' },
      { name: 'Basic / Standard / Pro / Ultimate', cycles: '月/季/半年/年', monthlyPrice: '¥25–¥200', annualPrice: '¥255–¥2040', oneTimePrice: '—', traffic: '150GB–1200GB/月', multiplier: '待核实', note: '季 9.5 / 半年 9 / 年 8.5 折' },
    ],
    conflicts: [
      { field: '节点数量标注', sourceA: '档案 V3.0: 60+ 节点', sourceB: '参考站: 110+ 节点', status: 'CONFLICT' },
    ],
    faq: [
      { q: '可信云的“无日志”宣传是否等同于第三方审计？', a: '不等同。无日志声明来自品牌自身及第三方页面描述，目前尚未见到独立第三方审计报告。' },
    ],
  },
  {
    order: 7,
    slug: 'yunjiexian',
    name: '云界线',
    englishName: 'YunJieXian',
    logo: '/images/brands/yunjiexian.webp',
    isFeatured: false,
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    verificationStatus: 'VERIFIED',
    summary:
      '云界线（YunJieXian）提供 IEPL 基础专线方案与 Shadowsocks/Trojan 协议，参考资料记录月付原价 ¥22 起（7 折码 yjx888 后约 ¥15.40/月起）。本次已通过浏览器实测注册链接可正常跳转并自动带入邀请码 XSJTV7XT。',
    lineInfo: 'IEPL 基础专线（第三方资料标注 120+ 节点）',
    regions: '美国、日本、新加坡等主流地区（完整清单以官网为准）',
    cyclesSummary: '月付（长周期以官网商店实时页为准）',
    monthlyPriceSummary: '原价 ¥22 起（参考 7 折码 yjx888 后约 ¥15.40 起）',
    annualPriceSummary: '待登录官网商店核实',
    oneTimeSummary: '待登录官网商店核实',
    trafficSummary: '待登录官网商店核实',
    multiplier: '以官网实时标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN（参考提及）'],
    deviceLimit: '全平台支持（并发数以官网为准）',
    refundPolicy: '无公开无理由退款条款',
    promoCode: 'yjx888（参考 7 折码）',
    updatedAt: '2026-12-12',
    sources: ['fanqiangjichang.cc', 'jichangssr.vip', 'Playwright 注册页实测'],
    plans: [
      { name: 'IEPL 基础方案', cycles: '月付为主', monthlyPrice: '¥22（折后参考 ¥15.40）', annualPrice: '以官网为准', oneTimePrice: '—', traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '已验证注册页可正常跳转' },
    ],
    conflicts: [
      { field: '细分流量与长周期价格', sourceA: '参考站仅录月付 ¥22 / 折后 ¥15.40', sourceB: '官网商店需登录后查看', status: 'PENDING_VERIFY' },
    ],
    faq: [
      { q: '云界线的候选注册链接是否已验证？', a: '已验证。浏览器实测可进入线路检测并跳转至注册页，邀请码 XSJTV7XT 会自动填入表单。' },
    ],
  },
  {
    order: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    englishName: 'DaLaoYun',
    logo: '/images/brands/dalaoyun.webp',
    isFeatured: false,
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    verificationStatus: 'VERIFIED',
    summary:
      '大佬云（DaLaoYun）融合多地 BGP 与 IEPL/IPLC 专线，正式档案记录 ¥96/年活动包、¥19.99–¥73/月四档及 ¥268/200GB、¥498/500GB 一次性随心包；参考站另录原价 ¥23/月（7 折 ¥16.10 起）。',
    lineInfo: '多地 BGP + 财云/初云 IEPL + 凌云/御云 IPLC（1x 倍率）',
    regions: '年付档含香港 20、台湾 10、日本 10、新加坡 10、美国 10 等（参考 180+ 节点）',
    cyclesSummary: '月付 / 年付活动包 / 一次性随心包',
    monthlyPriceSummary: '¥19.99（100GB）起至 ¥73（600GB）；参考站录 ¥23（折后 ¥16.10）',
    annualPriceSummary: '¥96/年（活动包 60GB/月）；常规年付细则待补',
    oneTimeSummary: '¥268/200GB（闲云）、¥498/500GB（悠云）',
    trafficSummary: '60GB–600GB/月，或 200GB/500GB 一次性',
    multiplier: '1x',
    protocols: ['VLESS', 'Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '支持多终端家庭共享（Win / Mac / iOS / Android / Router）',
    refundPolicy: '无公开无理由退款条款',
    promoCode: 'dly88 / dly888（待结账验证）',
    updatedAt: '2026-12-12',
    sources: ['用户品牌档案 V3.0', 'fanqiangjichang.cc', 'jichangssr.vip'],
    plans: [
      { name: '年付活动包', cycles: '年付', monthlyPrice: '—', annualPrice: '¥96', oneTimePrice: '—', traffic: '60GB/月', multiplier: '1x', note: 'IPLC 架构' },
      { name: '财云/初云/凌云/御云月付', cycles: '月付', monthlyPrice: '¥19.99 / ¥25 / ¥43 / ¥73', annualPrice: '待核实', oneTimePrice: '—', traffic: '100 / 150 / 300 / 600GB', multiplier: '1x', note: '财云初云 IEPL，凌云御云 IPLC' },
      { name: '闲云/悠云一次性包', cycles: '一次性', monthlyPrice: '—', annualPrice: '—', oneTimePrice: '¥268 / ¥498', traffic: '200GB / 500GB', multiplier: '1x', note: '可再购买，重置规则未明确' },
    ],
    conflicts: [
      { field: '月付起步价格', sourceA: '档案 V3.0: ¥19.99/月（100GB）', sourceB: '参考站: ¥23/月（7 折 ¥16.10 起）', status: 'CONFLICT' },
      { field: '协议支持', sourceA: '档案历史: VLESS', sourceB: '参考站: Shadowsocks / Trojan', status: 'CONFLICT' },
    ],
    faq: [
      { q: '大佬云不同档位的线路一样吗？', a: '档案记录财云与初云为 IEPL，凌云、御云及年付活动包为 IPLC，具体节点分布以面板为准。' },
    ],
  },
  {
    order: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    logo: '/images/brands/huanqiuti.webp',
    isFeatured: false,
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    verificationStatus: 'VERIFIED',
    summary:
      '环球梯（HuanQiuTi）采用 BGP 三网中转搭配 IEPL 专线，聚焦美、日、新等常见热门地区（冷门国家覆盖较少）。参考资料记录月付原价 ¥22 起，配合 7 折码 HQ66 约 ¥15.40/月起。',
    lineInfo: 'BGP 三网中转 + IEPL 专线（100+ 节点第三方资料）',
    regions: '主流热门地区节点（冷门小众国家覆盖有限）',
    cyclesSummary: '月付（长周期以官网商店实时页为准）',
    monthlyPriceSummary: '原价 ¥22 起（参考 7 折码 HQ66 后约 ¥15.40 起）',
    annualPriceSummary: '待登录官网商店核实',
    oneTimeSummary: '待登录官网商店核实',
    trafficSummary: '待登录官网商店核实',
    multiplier: '以官网实时标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN（参考提及）'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    refundPolicy: '无公开无理由退款条款',
    promoCode: 'HQ66（参考 7 折码）',
    updatedAt: '2026-12-12',
    sources: ['fanqiangjichang.cc', 'jichangssr.vip', '线路检测页实测'],
    plans: [
      { name: 'BGP+IEPL 入门档', cycles: '月付为主', monthlyPrice: '¥22（折后参考 ¥15.40）', annualPrice: '以官网为准', oneTimePrice: '—', traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '聚焦热门地区节点' },
    ],
    conflicts: [
      { field: '细分流量与长周期价格', sourceA: '参考站仅录月付 ¥22 / 折后 ¥15.40', sourceB: '官网商店需登录后查看', status: 'PENDING_VERIFY' },
    ],
    faq: [
      { q: '环球梯适合需要冷门小众国家 IP 的用户吗？', a: '参考资料提示其主要聚焦美、日、新等热门地区，冷门国家节点有限，有特定冷门地区需求建议先确认节点列表。' },
    ],
  },
  {
    order: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    logo: '/images/brands/shandianshu.webp',
    isFeatured: false,
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    verificationStatus: 'VERIFIED',
    summary:
      '闪电鼠（ShanDianShu）主打 IEPL 双入口冗余专线架构，旨在降低单入口波动带来的断连影响。参考资料记录月付原价 ¥22 起，使用 7 折码 sd88 后约 ¥15.40/月起。',
    lineInfo: 'IEPL 双入口冗余专线（110+ 节点第三方资料）',
    regions: '主流热门地区节点（完整列表以官网为准）',
    cyclesSummary: '月付（长周期以官网商店实时页为准）',
    monthlyPriceSummary: '原价 ¥22 起（参考 7 折码 sd88 后约 ¥15.40 起）',
    annualPriceSummary: '待登录官网商店核实',
    oneTimeSummary: '待登录官网商店核实',
    trafficSummary: '待登录官网商店核实',
    multiplier: '以官网实时标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN（参考提及）'],
    deviceLimit: '全平台支持（并发数以官网为准）',
    refundPolicy: '无公开无理由退款条款',
    promoCode: 'sd88（参考 7 折码）',
    updatedAt: '2026-12-12',
    sources: ['fanqiangjichang.cc', 'jichangssr.vip', '线路检测页实测'],
    plans: [
      { name: 'IEPL 双入口主线档', cycles: '月付为主', monthlyPrice: '¥22（折后参考 ¥15.40）', annualPrice: '以官网为准', oneTimePrice: '—', traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '双入口冗余设计' },
    ],
    conflicts: [
      { field: '细分流量与长周期价格', sourceA: '参考站仅录月付 ¥22 / 折后 ¥15.40', sourceB: '官网商店需登录后查看', status: 'PENDING_VERIFY' },
    ],
    faq: [
      { q: '闪电鼠的“双入口冗余”是什么概念？', a: '指提供两个独立接入入口，当单个入口维护或拥堵时可切换另一入口，实际表现仍需本地连续测试。' },
    ],
  },
  {
    order: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    logo: '/images/brands/liulianyun.webp',
    isFeatured: false,
    registerUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    verificationStatus: 'VERIFIED_HTTP_REDIRECT',
    summary:
      '榴莲云（LiuLianYun）采用 IPLC 与 IEPL 组合专线，主流地区分布相对均衡，参考资料记录月付原价 ¥24 起（7 折码 ll88 后约 ¥16.80 起）。原始注册入口严格保留 HTTP 协议（实测自动 308 跳转至 HTTPS）。',
    lineInfo: 'IPLC / IEPL 组合专线（120+ 节点第三方资料）',
    regions: '美国、日本、新加坡等主流地区均衡分布',
    cyclesSummary: '月付（长周期以官网商店实时页为准）',
    monthlyPriceSummary: '原价 ¥24 起（参考 7 折码 ll88 后约 ¥16.80 起）',
    annualPriceSummary: '待登录官网商店核实',
    oneTimeSummary: '待登录官网商店核实',
    trafficSummary: '待登录官网商店核实',
    multiplier: '以官网实时标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN（参考提及）'],
    deviceLimit: '全平台支持（并发数以官网为准）',
    refundPolicy: '无公开无理由退款条款；建议使用独立密码注册',
    promoCode: 'll88（参考 7 折码）',
    updatedAt: '2026-12-12',
    sources: ['fanqiangjichang.cc', 'jichangssr.vip', 'HTTP 308 跳转实测'],
    plans: [
      { name: 'IPLC/IEPL 组合档', cycles: '月付为主', monthlyPrice: '¥24（折后参考 ¥16.80）', annualPrice: '以官网为准', oneTimePrice: '—', traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '保留原始 HTTP 入口协议' },
    ],
    conflicts: [
      { field: '细分流量与长周期价格', sourceA: '参考站仅录月付 ¥24 / 折后 ¥16.80', sourceB: '官网商店需登录后查看', status: 'PENDING_VERIFY' },
    ],
    faq: [
      { q: '为什么榴莲云入口是 http:// 开头？', a: '按原始配置保留 HTTP 协议，实测访问时服务端会自动返回 308 跳转至 HTTPS 并进入线路检测与登录页。' },
    ],
  },
  {
    order: 12,
    slug: 'shenxingjiasu',
    name: '神行加速',
    englishName: 'ShenXing',
    logo: '/images/brands/shenxingjiasu.webp',
    isFeatured: false,
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    verificationStatus: 'VERIFIED',
    summary:
      '神行加速（ShenXing）采用 IEPL 智能选路专线，侧重手机 4G/5G 蜂窝网络与 Wi-Fi 频繁切换时的连接衔接优化。参考资料记录月付原价 ¥23 起，配合 7 折码 sx0077 后约 ¥16.10/月起。',
    lineInfo: 'IEPL 智能选路专线（100+ 节点第三方资料）',
    regions: '主流热门地区节点（冷门地区覆盖有限）',
    cyclesSummary: '月付（长周期以官网商店实时页为准）',
    monthlyPriceSummary: '原价 ¥23 起（参考 7 折码 sx0077 后约 ¥16.10 起）',
    annualPriceSummary: '待登录官网商店核实',
    oneTimeSummary: '待登录官网商店核实',
    trafficSummary: '待登录官网商店核实',
    multiplier: '以官网实时标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN（参考提及）'],
    deviceLimit: '手机、平板与桌面全平台支持（并发以官网为准）',
    refundPolicy: '无公开无理由退款条款',
    promoCode: 'sx0077（参考 7 折码）',
    updatedAt: '2026-12-12',
    sources: ['fanqiangjichang.cc', 'jichangssr.vip', '线路检测页实测'],
    plans: [
      { name: 'IEPL 智能选路档', cycles: '月付为主', monthlyPrice: '¥23（折后参考 ¥16.10）', annualPrice: '以官网为准', oneTimePrice: '—', traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '侧重移动端网络切换场景' },
    ],
    conflicts: [
      { field: '细分流量与长周期价格', sourceA: '参考站仅录月付 ¥23 / 折后 ¥16.10', sourceB: '官网商店需登录后查看', status: 'PENDING_VERIFY' },
    ],
    faq: [
      { q: '神行加速适合手机用户吗？', a: '参考资料强调了移动蜂窝与 Wi-Fi 切换优化，但实际重连表现与后台策略仍需在自己的 iOS 或 Android 设备上短期测试。' },
    ],
  },
];

export const FEATURED_BRAND = BRANDS[0];
