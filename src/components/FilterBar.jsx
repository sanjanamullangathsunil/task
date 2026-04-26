import { useTask }       from "../context/TaskContext";
import { COLOR, RADIUS } from "../tokens";

const TABS = ["all", "pending", "completed"];

export default function FilterBar({ onAdd }) {
  const { filter, setFilter, search, setSearch } = useTask();

  return (
    <div style={styles.bar}>
      {/* ── Search ── */}
      <div style={styles.searchWrap}>
        <span style={styles.searchIcon}>⌕</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks…"
          style={styles.searchInput}
        />
      </div>

      {/* ── Filter tabs ── */}
      <div style={styles.tabs}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            style={{
              ...styles.tab,
              ...(filter === tab ? styles.tabActive : {}),
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* ── Add button ── */}
      <button onClick={onAdd} style={styles.addBtn}>
        + New Task
      </button>
    </div>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────────
const styles = {
  bar: {
    display:    "flex",
    alignItems: "center",
    gap:        "12px",
    flexWrap:   "wrap",
  },
  searchWrap: {
    position: "relative",
    flex:     1,
    minWidth: "180px",
  },
  searchIcon: {
    position:  "absolute",
    left:      "12px",
    top:       "50%",
    transform: "translateY(-50%)",
    color:     COLOR.faint,
    fontSize:  "18px",
    pointerEvents: "none",
  },
  searchInput: {
    width:        "100%",
    background:   COLOR.card,
    border:       `1px solid ${COLOR.border}`,
    borderRadius: RADIUS.md,
    padding:      "10px 14px 10px 38px",
    color:        COLOR.text,
    fontSize:     "14px",
    boxSizing:    "border-box",
    outline:      "none",
    fontFamily:   "inherit",
  },
  tabs: {
    display:      "flex",
    background:   COLOR.card,
    borderRadius: RADIUS.md,
    border:       `1px solid ${COLOR.border}`,
    overflow:     "hidden",
    padding:      "3px",
    gap:          "3px",
  },
  tab: {
    padding:      "7px 16px",
    border:       "none",
    borderRadius: "8px",
    background:   "transparent",
    color:        COLOR.muted,
    fontSize:     "13px",
    fontWeight:   500,
    cursor:       "pointer",
    transition:   "all .15s",
    fontFamily:   "inherit",
  },
  tabActive: {
    background: COLOR.accent,
    color:      "#fff",
  },
  addBtn: {
    background:   COLOR.accent,
    color:        "#fff",
    border:       "none",
    borderRadius: RADIUS.md,
    padding:      "10px 20px",
    fontSize:     "14px",
    fontWeight:   600,
    cursor:       "pointer",
    whiteSpace:   "nowrap",
    fontFamily:   "inherit",
  },
};