import { useLayoutEffect, useRef, useState } from "react";
export function useGridColumns() {
  const ref = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(2);
  useLayoutEffect(() => {
    const grid = ref.current!;
    function measure() {
      setColumns(getComputedStyle(grid).gridTemplateColumns.split(" ").length);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);
  return { ref, columns };
}
