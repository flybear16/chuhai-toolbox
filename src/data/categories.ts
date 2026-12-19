import type { Category } from './types';

export const categories: Category[] = [
  {
    id: 'dev',
    name: '开发与技术',
    icon: '🛠️',
    color: '#0ea5e9',
    description: '多语言、部署托管、翻译与基础设施，产品出海的技术底座',
    subcategories: [
      { id: 'infra', name: '基础设施与部署' },
      { id: 'backend', name: '数据库与后端服务' },
      { id: 'i18n', name: '多语言与翻译' },
      { id: 'analytics', name: '分析与监控' },
    ],
  },
  {
    id: 'marketing',
    name: '营销与增长',
    icon: '📈',
    color: '#f59e0b',
    description: '广告投放、SEO、社媒运营与内容工具，把用户带进来',
    subcategories: [
      { id: 'ads', name: '广告投放' },
      { id: 'seo', name: 'SEO 与搜索' },
      { id: 'social', name: '社媒运营' },
      { id: 'email', name: '邮件与触达' },
      { id: 'design', name: '素材与设计' },
      { id: 'research', name: '市场与用户调研' },
    ],
  },
  {
    id: 'payment',
    name: '支付与合规',
    icon: '💳',
    color: '#10b981',
    description: '跨境收款、海外主体、税务与隐私合规，收得到也要收得稳',
    subcategories: [
      { id: 'gateway', name: '在线收单' },
      { id: 'payout', name: '跨境收款与账户' },
      { id: 'entity', name: '海外主体与团队' },
      { id: 'tax', name: '税务' },
      { id: 'legal', name: '隐私与合规' },
      { id: 'ip', name: '商标与知识产权' },
    ],
  },
  {
    id: 'ecommerce',
    name: '电商与供应链',
    icon: '📦',
    color: '#8b5cf6',
    description: '电商平台、选品分析与跨境物流，把货卖出去、送到位',
    subcategories: [
      { id: 'platform', name: '电商平台' },
      { id: 'storefront', name: '独立站建站' },
      { id: 'product-research', name: '选品与竞品' },
      { id: 'logistics', name: '物流与履约' },
    ],
  },
];
