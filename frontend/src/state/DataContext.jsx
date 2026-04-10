import { createContext, useCallback, useContext, useState } from "react";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchItems = useCallback(async (params = {}, signal) => {
    const { limit = 10, offset = 0, searchQuery } = params;
    setIsLoading(true);
    setError(null);

    try {
      const url = `/api/items?limit=${limit}&offset=${offset}${searchQuery ? `&q=${searchQuery}` : ""}`;
      const res = await fetch(url, { signal });

      if (!res.ok) throw new Error(`Request failed: ${res.status}`);

      const json = await res.json();

      if (!signal?.aborted) {
        setItems(json.items);
        setTotal(json.total);
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        setItems([]);
        setTotal(0);
        setError("Failed to load items. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <DataContext.Provider
      value={{ items, total, isLoading, error, fetchItems }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
