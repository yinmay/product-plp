export type Product = {
  id: number;
  title: string;
  image: string;
  category: string;
  price: number;
  rating: { rate: number; count: number };
};
function isProduct(item: unknown): item is Product {
  if (!item || typeof item !== "object") return false;
  const p = item as Partial<Product>;
  return (
    Number.isInteger(p.id) &&
    typeof p.title === "string" &&
    !!p.title.trim() &&
    typeof p.category === "string" &&
    !!p.category.trim() &&
    typeof p.image === "string" &&
    p.image.startsWith("https://") &&
    URL.canParse(p.image) &&
    Number.isFinite(p.price) &&
    typeof p.rating?.rate === "number" &&
    p.rating.rate >= 0 &&
    p.rating.rate <= 5 &&
    Number.isInteger(p.rating?.count)
  );
}
export async function getProducts(signal: AbortSignal) {
  const response = await fetch("https://fakestoreapi.com/products", { signal });
  if (!response.ok) throw new Error("Catalog unavailable");
  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isProduct))
    throw new Error("Invalid product data");
  return [...new Map(data.map((product) => [product.id, product])).values()];
}
