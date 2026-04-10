const BTN_STYLES = {
  background: "#e0e0e0",
  padding: "6px 12px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
};

export function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <button
        style={BTN_STYLES}
        onClick={() => onPageChange((p) => p - 1)}
        disabled={page === 1}
      >
        Prev
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button
        style={BTN_STYLES}
        onClick={() => onPageChange((p) => p + 1)}
        disabled={page >= totalPages}
      >
        Next
      </button>
    </div>
  );
}
