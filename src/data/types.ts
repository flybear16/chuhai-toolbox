export interface Subcategory {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  subcategories: Subcategory[];
}

export interface Tool {
  /** 详情页路径标识，kebab-case */
  slug: string;
  name: string;
  url: string;
  /** 卡片上的一句话简介 */
  desc: string;
  category: string;
  subcategory: string;
  tags: string[];
  /** 详情页的详细介绍 */
  long: string;
  /** 详情页核心特性 */
  features: string[];
  /** 详情页适用场景 */
  fit: string;
  /** 编辑评分（0-5，一位小数） */
  rating: number;
  /** 开源项目的 GitHub 仓库（可选） */
  repo?: string;
}
