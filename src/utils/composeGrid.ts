import type { Product } from "@/services/products";
import type { RichContent } from "@/components/rich/types";
export function composeGrid(
  products: Product[],
  columns: number,
  config: RichContent[],
) {
  const items: ({ product: Product } | { content: RichContent })[] = [];
  products.forEach((product, index) => {
    items.push({ product });
    const row = (index + 1) / columns;
    if (Number.isInteger(row))
      items.push(
        ...config
          .filter((block) => block.afterRow === row)
          .map((content) => ({ content })),
      );
  });
  return items;
}
