import { categories } from './categories';
import { devTools } from './tools-dev';
import { marketingTools } from './tools-marketing';
import { paymentTools } from './tools-payment';
import { ecommerceTools } from './tools-ecommerce';
import type { Category, Tool } from './types';

export type { Category, Subcategory, Tool } from './types';
export { categories };

export const tools: Tool[] = [
  ...devTools,
  ...marketingTools,
  ...paymentTools,
  ...ecommerceTools,
];

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getSubcategory(
  categoryId: string,
  subId: string,
): { name: string } | undefined {
  return getCategory(categoryId)?.subcategories.find((s) => s.id === subId);
}

export function getRelatedTools(tool: Tool, limit = 4): Tool[] {
  return tools
    .filter((t) => t.subcategory === tool.subcategory && t.slug !== tool.slug)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export function findTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}
