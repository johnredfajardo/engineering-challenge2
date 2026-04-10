import { useState, useEffect } from "react";
import { useData } from "../state/DataContext";
import { ItemList, ItemsControls, Pagination } from "../components";

function Items() {
  const [limitInput, setLimitInput] = useState(10);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearchInput, setDebouncedSearchInput] = useState(searchInput);

  const { items, total, isLoading, error, fetchItems } = useData();
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;

  useEffect(() => {
    const controller = new AbortController();

    fetchItems(
      { limit, offset, searchQuery: debouncedSearchInput },
      controller.signal,
    );

    return () => controller.abort();
  }, [limit, offset, debouncedSearchInput]);

  // Debounce search and limit inputs
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setDebouncedSearchInput(searchInput);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const timer = setTimeout(() => setLimit(limitInput), 500);
    return () => clearTimeout(timer);
  }, [limitInput]);

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 24,
        marginTop: 10,
      }}
    >
      <ItemsControls
        searchInput={searchInput}
        limit={limitInput}
        onSearchChange={setSearchInput}
        onLimitChange={setLimitInput}
      />

      {isLoading && <p>Fetching items...</p>}
      {!isLoading && error && <p style={{ color: "red" }}>{error}</p>}
      {!isLoading && !error && items.length === 0 && <p>No items.</p>}
      {!isLoading && !error && items.length > 0 && <ItemList items={items} />}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}

export default Items;
