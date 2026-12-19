# 🧭 出海工具箱

精选出海工具导航站：开发与技术 · 营销与增长 · 支付与合规 · 电商与供应链。

**线上地址**：https://flybear16.github.io/chuhai-toolbox/

## 开发

```bash
npm install
npm run dev      # 本地开发 http://localhost:4321
npm run build    # 构建到 dist/
npm run preview  # 预览构建产物
```

## 数据维护

工具数据集中在 [src/data/tools.ts](src/data/tools.ts)，加一个工具就是往 `tools` 数组加一条：

```ts
{ name: '工具名', url: 'https://…', desc: '一句话介绍', category: 'dev', tags: ['免费'] },
```

`category` 取值：`dev` / `marketing` / `payment` / `ecommerce`。
改完提交推送到 `main` 即自动重新部署。

## 部署

GitHub Actions 自动部署到 GitHub Pages（[deploy.yml](.github/workflows/deploy.yml)），
使用官方 `withastro/action`，站点配置见 `astro.config.mjs`（base: `/chuhai-toolbox`）。

---

Built with [Astro](https://astro.build) · 数据来自公开官网，仅供导航参考。
