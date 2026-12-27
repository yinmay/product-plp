"use client";
import { useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { CategorySelect } from "./CategorySelect";
import { ProductGrid } from "./ProductGrid";
import { ProductSkeleton } from "./ProductCard";
import { ListingStatus } from "./ListingStatus";
export function ProductListing() {
  const { products, error, retry } = useProducts();
  const [category, setCategory] = useState("");
  if (error) return <ListingStatus retry={retry} />;
  if (!products)
    return (
      <div
        role="status"
        aria-label="Loading products"
        className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
      >
        {Array.from({ length: 8 }, (_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    );
  const categories = [...new Set(products.map((p) => p.category))].sort();
  const matches = products.filter((p) => !category || p.category === category);
  return (
    <>
      <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-baseline gap-3">
          <h1 className="text-3xl font-bold tracking-tight">All products</h1>
          <span role="status" className="text-sm text-muted">
            {matches.length} {matches.length === 1 ? "item" : "items"}
          </span>
        </div>
        <CategorySelect
          categories={categories}
          value={category}
          onChange={setCategory}
        />
      </div>
      {matches.length ? (
        <ProductGrid key={category} products={matches} />
      ) : (
        <ListingStatus />
      )}
    </>
  );
}
