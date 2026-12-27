import { Button, Rating, Skeleton } from "@mui/material";
import type { Product } from "@/services/products";
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-xl border border-line bg-white p-3 sm:p-5">
      <img
        src={product.image}
        loading="lazy"
        alt=""
        className="h-36 w-full object-contain p-2 sm:h-52 sm:p-4"
      />
      <h2
        className="line-clamp-2 min-h-10 text-sm leading-5 font-semibold sm:text-base sm:leading-6 sm:min-h-12"
        title={product.title}
      >
        {product.title}
      </h2>
      <div className="flex flex-wrap items-center gap-1 text-xs text-muted">
        <Rating
          readOnly
          size="small"
          value={product.rating.rate}
          precision={0.1}
          getLabelText={(v) => v + " out of 5"}
        />
        <span>
          {product.rating.rate} ({product.rating.count})
        </span>
      </div>
      <p className="mt-auto text-xl font-bold">
        {currency.format(product.price)}
      </p>
      <Button
        variant="contained"
        aria-disabled="true"
        title="Cart unavailable in this demo"
      >
        Add to Cart
      </Button>
    </article>
  );
}
export function ProductSkeleton() {
  return <Skeleton variant="rounded" height={370} />;
}
