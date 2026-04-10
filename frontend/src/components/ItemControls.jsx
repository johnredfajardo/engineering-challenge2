const INPUT_STYLE = {
  background: "#FAFAFA",
  padding: "6px 12px",
  borderRadius: 4,
  border: "1px solid #000000",
};

export function ItemsControls({
  searchInput,
  limit,
  onSearchChange,
  onLimitChange,
}) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <div>
        <label htmlFor="searchInput" style={{ marginRight: 6 }}>
          Search by Item Name
        </label>
        <input
          type="text"
          id="searchInput"
          value={searchInput}
          style={INPUT_STYLE}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <span style={{ fontSize: 24 }}>|</span>
      <div>
        <label htmlFor="limitInput" style={{ marginRight: 6 }}>
          Limit
        </label>
        <input
          type="number"
          id="limitInput"
          min={1}
          value={limit}
          style={{ ...INPUT_STYLE, maxWidth: "50px" }}
          onChange={(e) => onLimitChange(Math.max(1, Number(e.target.value)))}
        />
      </div>
    </div>
  );
}
