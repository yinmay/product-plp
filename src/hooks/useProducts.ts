import { useEffect, useRef, useState } from "react";
import { getProducts, type Product } from "@/services/products";
export function useProducts() {
  const [products, setProducts] = useState<Product[]>();
  const [error, setError] = useState(false);
  const request = useRef<Promise<Product[]> | null>(null);
  useEffect(() => {
    if (error) return;
    let active = true;
    // Share the in-flight request across Strict Mode's effect replay.
    request.current ??= getProducts(AbortSignal.timeout(15000));
    request.current
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [error]);
  return {
    products,
    error,
    retry: () => {
      request.current = null;
      setError(false);
    },
  };
}
