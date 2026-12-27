import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import type { Product } from "@/services/products";
import { richGridConfig } from "@/config/richGrid.config";
import { useGridColumns } from "@/hooks/useGridColumns";
import { composeGrid } from "@/utils/composeGrid";
import { RichBlock } from "../rich/registry";
import { ProductCard } from "./ProductCard";
export function ProductGrid({ products }: { products: Product[] }) {
  const { ref, columns } = useGridColumns();
  const { limit, hasMore, sentinel } = useInfiniteScroll(products.length);
  const items = composeGrid(products.slice(0, limit), columns, richGridConfig);
  return (
    <>
      <div
        ref={ref}
        className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
      >
        {items.map((item) =>
          "content" in item ? (
            <RichBlock key={"rich-" + item.content.id} content={item.content} />
          ) : (
            <ProductCard key={item.product.id} product={item.product} />
          ),
        )}
      </div>
      {hasMore && <div ref={sentinel} className="h-4" />}
    </>
  );
}
