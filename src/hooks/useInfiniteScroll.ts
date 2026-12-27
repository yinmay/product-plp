import { useEffect, useRef, useState } from "react";
const batchSize = 8;
export function useInfiniteScroll(total: number) {
  const [limit, setLimit] = useState(batchSize);
  const sentinel = useRef<HTMLDivElement>(null);
  const hasMore = limit < total;
  useEffect(() => {
    const target = sentinel.current;
    if (!target || !hasMore) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setLimit(limit + batchSize);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, limit]);
  return { limit, hasMore, sentinel };
}
