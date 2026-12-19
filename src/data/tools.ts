export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Tool {
  name: string;
  url: string;
  desc: string;
  category: string;
  tags: string[];
}

export const categories: Category[] = [
  {
    id: 'dev',
    name: '开发与技术',
    icon: '🛠️',
    color: '#0ea5e9',
    description: '多语言、部署托管、翻译与基础设施，产品出海的技术底座',
  },
  {
    id: 'marketing',
    name: '营销与增长',
    icon: '📈',
    color: '#f59e0b',
    description: '广告投放、SEO、社媒运营与内容工具，把用户带进来',
  },
  {
    id: 'payment',
    name: '支付与合规',
    icon: '💳',
    color: '#10b981',
    description: '跨境收款、海外主体、税务与隐私合规，收得到也要收得稳',
  },
  {
    id: 'ecommerce',
    name: '电商与供应链',
    icon: '📦',
    color: '#8b5cf6',
    description: '电商平台、选品分析与跨境物流，把货卖出去、送到位',
  },
];

export const tools: Tool[] = [
  // ── 开发与技术 ──────────────────────────────────────────────
  { name: 'Cloudflare', url: 'https://www.cloudflare.com', desc: '全球 CDN、DNS 与边缘计算，出海建站的基础设施首选', category: 'dev', tags: ['免费增值'] },
  { name: 'Cloudflare R2', url: 'https://www.cloudflare.com/products/r2/', desc: '兼容 S3 的对象存储，零出口流量费，存图片素材很划算', category: 'dev', tags: ['免费增值'] },
  { name: 'Vercel', url: 'https://vercel.com', desc: '前端与全栈应用托管，预览部署体验一流', category: 'dev', tags: ['免费增值'] },
  { name: 'Netlify', url: 'https://www.netlify.com', desc: '静态站与 Serverless 函数托管平台', category: 'dev', tags: ['免费增值'] },
  { name: 'Supabase', url: 'https://supabase.com', desc: '开源 Firebase 替代：Postgres + Auth + 存储 + 实时', category: 'dev', tags: ['开源', '免费增值'] },
  { name: 'Neon', url: 'https://neon.tech', desc: 'Serverless Postgres，按量计费、秒级扩缩容', category: 'dev', tags: ['免费增值'] },
  { name: 'Upstash', url: 'https://upstash.com', desc: 'Serverless Redis 与消息队列，按请求计费', category: 'dev', tags: ['免费增值'] },
  { name: 'i18next', url: 'https://www.i18next.com', desc: '最流行的前端国际化框架，多语言站点必备', category: 'dev', tags: ['开源'] },
  { name: 'Crowdin', url: 'https://crowdin.com', desc: '本地化翻译管理平台，可与开发流程深度集成', category: 'dev', tags: ['免费增值'] },
  { name: 'Lokalise', url: 'https://www.lokalise.com', desc: '面向 App/Web 的翻译与本地化协作平台', category: 'dev', tags: ['付费'] },
  { name: 'DeepL', url: 'https://www.deepl.com', desc: '高质量 AI 翻译，提供 API 与术语表支持', category: 'dev', tags: ['免费增值'] },
  { name: 'Plausible', url: 'https://plausible.io', desc: '隐私友好的网站统计，无需 Cookie 横幅', category: 'dev', tags: ['开源', '付费'] },

  // ── 营销与增长 ──────────────────────────────────────────────
  { name: 'Google Ads', url: 'https://ads.google.com', desc: '全球最大搜索广告平台，海外主力获客渠道', category: 'marketing', tags: ['付费'] },
  { name: 'Meta Ads', url: 'https://business.facebook.com', desc: 'Facebook / Instagram 广告投放管理', category: 'marketing', tags: ['付费'] },
  { name: 'TikTok for Business', url: 'https://www.tiktok.com/business', desc: 'TikTok 官方广告与营销工具，短视频流量红利', category: 'marketing', tags: ['付费'] },
  { name: 'Google Search Console', url: 'https://search.google.com/search-console', desc: '监控谷歌收录与搜索表现，SEO 起步必备', category: 'marketing', tags: ['免费'] },
  { name: 'Ahrefs', url: 'https://ahrefs.com', desc: '外链分析与关键词研究，SEO 行业标杆', category: 'marketing', tags: ['付费'] },
  { name: 'Semrush', url: 'https://www.semrush.com', desc: 'SEO / SEM / 竞品分析一体化平台', category: 'marketing', tags: ['免费增值'] },
  { name: 'Similarweb', url: 'https://www.similarweb.com', desc: '竞品流量结构与渠道来源分析', category: 'marketing', tags: ['免费增值'] },
  { name: 'Mailchimp', url: 'https://mailchimp.com', desc: '老牌 EDM 邮件营销平台', category: 'marketing', tags: ['免费增值'] },
  { name: 'Klaviyo', url: 'https://www.klaviyo.com', desc: '电商邮件 + 短信自动化营销，复购利器', category: 'marketing', tags: ['免费增值'] },
  { name: 'Buffer', url: 'https://buffer.com', desc: '多平台社媒内容排期与统一发布', category: 'marketing', tags: ['免费增值'] },
  { name: 'Canva', url: 'https://www.canva.com', desc: '在线平面设计，广告图与社媒素材快速制作', category: 'marketing', tags: ['免费增值'] },
  { name: 'Hotjar', url: 'https://www.hotjar.com', desc: '用户行为热力图与会话回放，转化优化依据', category: 'marketing', tags: ['免费增值'] },

  // ── 支付与合规 ──────────────────────────────────────────────
  { name: 'Stripe', url: 'https://stripe.com', desc: '全球在线支付与订阅计费，开发者体验最佳', category: 'payment', tags: ['按交易费率'] },
  { name: 'PayPal', url: 'https://www.paypal.com', desc: '覆盖最广的电子钱包，海外用户信任度高', category: 'payment', tags: ['按交易费率'] },
  { name: 'Airwallex 空中云汇', url: 'https://www.airwallex.com', desc: '跨境收款、多币种账户与全球付款', category: 'payment', tags: ['注册免费'] },
  { name: 'Payoneer 派安盈', url: 'https://www.payoneer.com', desc: '平台卖家收款与供应商付款', category: 'payment', tags: ['按提现费率'] },
  { name: 'PingPong', url: 'https://www.pingpongx.com', desc: '跨境电商收款，费率友好，提现到国内便捷', category: 'payment', tags: ['注册免费'] },
  { name: 'Wise', url: 'https://wise.com', desc: '多币种账户与国际转账，汇率透明', category: 'payment', tags: ['按转账费率'] },
  { name: 'Stripe Atlas', url: 'https://stripe.com/atlas', desc: '一键注册美国公司、银行账户与税号', category: 'payment', tags: ['一次性付费'] },
  { name: 'Termly', url: 'https://termly.io', desc: 'GDPR / CCPA 隐私政策与 Cookie 合规生成', category: 'payment', tags: ['免费增值'] },
  { name: 'iubenda', url: 'https://www.iubenda.com', desc: '隐私政策与 Cookie 横幅，多法域合规', category: 'payment', tags: ['免费增值'] },
  { name: 'Avalara', url: 'https://www.avalara.com', desc: '销售税 / VAT 自动计算与申报', category: 'payment', tags: ['付费'] },
  { name: 'WIPO 马德里体系', url: 'https://www.wipo.int/madrid/', desc: '国际商标注册官方渠道，一次申请多国生效', category: 'payment', tags: ['官方'] },
  { name: 'Lemon Squeezy', url: 'https://www.lemonsqueezy.com', desc: '数字产品 / 软件出海收单，MoR 模式省去税务麻烦', category: 'payment', tags: ['按交易费率'] },

  // ── 电商与供应链 ──────────────────────────────────────────────
  { name: 'Shopify', url: 'https://www.shopify.com', desc: '独立站建站首选，插件生态最丰富', category: 'ecommerce', tags: ['订阅'] },
  { name: 'Amazon 全球开店', url: 'https://sellercentral.amazon.com', desc: '亚马逊跨境卖家后台，成熟市场主力渠道', category: 'ecommerce', tags: ['按平台佣金'] },
  { name: 'TikTok Shop', url: 'https://seller.tiktokglobalshop.com', desc: '短视频内容电商，东南亚与英美主要市场', category: 'ecommerce', tags: ['按平台佣金'] },
  { name: 'Shopee 虾皮', url: 'https://shopee.com', desc: '东南亚与中国台湾头部电商平台', category: 'ecommerce', tags: ['按平台佣金'] },
  { name: '速卖通 AliExpress', url: 'https://sell.aliexpress.com', desc: '阿里旗下跨境出口平台，覆盖俄语 / 西语市场', category: 'ecommerce', tags: ['按平台佣金'] },
  { name: 'Jungle Scout', url: 'https://www.junglescout.com', desc: '亚马逊选品与市场销量估算', category: 'ecommerce', tags: ['付费'] },
  { name: 'Helium 10', url: 'https://www.helium10.com', desc: '亚马逊关键词、选品与 Listing 优化一体化', category: 'ecommerce', tags: ['免费增值'] },
  { name: 'Keepa', url: 'https://keepa.com', desc: '亚马逊价格与销量历史追踪', category: 'ecommerce', tags: ['免费增值'] },
  { name: '17TRACK', url: 'https://www.17track.net', desc: '全球物流单号追踪聚合，支持 API 接入', category: 'ecommerce', tags: ['免费增值'] },
  { name: 'ShipStation', url: 'https://www.shipstation.com', desc: '多渠道订单打单发货管理', category: 'ecommerce', tags: ['订阅'] },
  { name: 'Easyship', url: 'https://www.easyship.com', desc: '跨境物流比价与关税税费计算', category: 'ecommerce', tags: ['免费增值'] },
  { name: 'Freightos', url: 'https://www.freightos.com', desc: '国际海运空运运价实时比价', category: 'ecommerce', tags: ['免费'] },
];
