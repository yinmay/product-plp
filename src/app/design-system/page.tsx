"use client";
import { useState } from "react";
import { Button } from "@mui/material";
import { CategorySelect } from "@/components/product/CategorySelect";
import { ProductCard, ProductSkeleton } from "@/components/product/ProductCard";
import { ListingStatus } from "@/components/product/ListingStatus";
import { PromoBanner } from "@/components/rich/PromoBanner";
const sample = {
  id: 1,
  title: "Everyday canvas backpack",
  category: "Accessories",
  price: 39.95,
  rating: { rate: 4.3, count: 128 },
  image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
};
export default function DesignSystem() {
  const [category, setCategory] = useState("");
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Design system</h1>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
        {Object.entries({
          Brand: "bg-brand",
          Orange: "bg-orange",
          Action: "bg-action",
          Text: "bg-ink",
          Secondary: "bg-muted",
          Border: "bg-line",
        }).map(([label, color]) => (
          <div key={label}>
            <div className={color + " mb-2 h-16 rounded-lg"} />
            {label}
          </div>
        ))}
      </div>
      <h2 className="text-xl font-bold">Inter · Section heading</h2>
      <p>
        Body copy{" "}
        <span className="text-sm text-muted">and supporting text</span>
      </p>
      <div className="flex flex-wrap gap-4">
        <CategorySelect
          categories={["Accessories", "Electronics"]}
          value={category}
          onChange={setCategory}
        />
        <Button variant="contained">Primary</Button>
        <Button variant="outlined">Secondary</Button>
        <Button disabled>Disabled</Button>
      </div>
      <PromoBanner
        title="Everyday essentials"
        description="Explore the collection."
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <ProductCard product={sample} />
        <div role="status" aria-label="Loading products">
          <ProductSkeleton />
        </div>
      </div>
      <ListingStatus />
      <ListingStatus retry={() => location.reload()} />
    </div>
  );
}
