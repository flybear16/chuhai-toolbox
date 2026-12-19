# 🧭 出海工具箱

精选出海工具导航站：开发与技术 · 营销与增长 · 支付与合规 · 电商与供应链。

**线上地址**：https://flybear16.github.io/chuhai-toolbox/

## 功能

- **92 个精选工具**，4 个一级分类 + 20 个二级分类
- **工具详情页**：每个工具有独立页面（`/tool/<slug>/`），含简介、核心特性、适用场景与同类工具推荐
- 实时搜索（名称 / 简介 / 标签 / 分类）、一级分类筛选、深浅色主题
- sitemap + robots.txt，对 SEO 友好

## 开发

```bash
npm install
npm run dev      # 本地开发 http://localhost:4321
npm run build    # 构建到 dist/
npm run preview  # 预览构建产物
```

## 数据维护

### 加 / 改工具

编辑对应分类的数据文件（[src/data/](src/data/) 下按分类拆分）：

| 文件 | 分类 |
|---|---|
| `tools-dev.ts` | 🛠️ 开发与技术 |
| `tools-marketing.ts` | 📈 营销与增长 |
| `tools-payment.ts` | 💳 支付与合规 |
| `tools-ecommerce.ts` | 📦 电商与供应链 |

往数组加一条（详情页会自动生成）：

```ts
{
  slug: 'tool-name',            // 详情页路径 /tool/tool-name/
  name: '工具名',
  url: 'https://…',
  desc: '卡片上的一句话简介',
  category: 'dev',              // 一级分类 id
  subcategory: 'infra',         // 二级分类 id（见 categories.ts）
  tags: ['免费增值'],
  long: '详情页的详细介绍',
  features: ['特性一', '特性二', '特性三'],
  fit: '适用场景',
  rating: 4.5,                  // 编辑评分 0-5（一位小数），卡片与详情页展示
  repo: 'https://github.com/…', // 可选，开源项目仓库
},
```

同一二级分类内的卡片按 `rating` 降序排列，详情页「同类工具」也按评分推荐。

### 加二级分类

在 [src/data/categories.ts](src/data/categories.ts) 对应分类的 `subcategories` 数组里加 `{ id, name }`，然后把工具的 `subcategory` 指向它。

改完提交推送到 `main` 即自动重新部署。

## 部署

GitHub Actions 自动部署到 GitHub Pages（[deploy.yml](.github/workflows/deploy.yml)），
使用官方 `withastro/action`，站点配置见 `astro.config.mjs`（base: `/chuhai-toolbox`）。

---

Built with [Astro](https://astro.build) · 数据来自公开官网，仅供导航参考。
