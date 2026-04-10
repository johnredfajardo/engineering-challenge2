import { useRef } from "react";
import { Link } from "react-router-dom";
import { useVirtualizer } from "@tanstack/react-virtual";

export function ItemList({ items }) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 32,
    overscan: 5,
  });

  return (
    <div
      ref={parentRef}
      style={{ height: Math.min(items.length * 32, 320), overflowY: "auto" }}
    >
      <div style={{ height: virtualizer.getTotalSize(), position: "relative" }}>
        {virtualizer.getVirtualItems().map((virtualItem) => (
          <div
            key={virtualItem.key}
            style={{
              position: "absolute",
              top: virtualItem.start,
              height: virtualItem.size,
              width: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Link to={"/items/" + items[virtualItem.index].id}>
              {items[virtualItem.index].name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
