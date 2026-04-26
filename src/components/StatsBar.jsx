// ─── components/StatsBar.jsx ──────────────────────────────────────────────────
//
//  Displays four metric cards: Total | Completed | Pending | Progress %
//  Each card has a coloured value, a label, and a mini progress bar.
//
//  Props: none (reads stats from TaskContext)
//
//  Usage:
//    <StatsBar />
// ─────────────────────────────────────────────────────────────────────────────
import { useTask }       from "../context/TaskContext";
import { COLOR, RADIUS } from "../tokens";

export default function StatsBar() {
  const { stats } = useTask();

  const pct  = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;
  const pPct = stats.total ? Math.round((stats.pending   / stats.total) * 100) : 0;

  const cards = [
    { label: "Total Tasks", value: stats.total,     color: COLOR.accent, fill: 100    },
    { label: "Completed",   value: stats.completed, color: COLOR.green,  fill: pct    },
    { label: "Pending",     value: stats.pending,   color: COLOR.amber,  fill: pPct   },
    { label: "Progress",    value: `${pct}%`,        color: COLOR.accent, fill: pct    },
  ];

  return (
    <div style={styles.grid}>
      {cards.map((c) => (
        <StatCard key={c.label} {...c} />
      ))}
    </div>
  );
}

// ── StatCard sub-component ─────────────────────────────────────────────────────
function StatCard({ label, value, color, fill }) {
  return (
    <div style={styles.card}>
      <span style={{ ...styles.value, color }}>{value}</span>
      <span style={styles.label}>{label}</span>
      {/* Mini progress bar */}
      <div style={styles.track}>
        <div style={{ ...styles.fill, width: `${fill}%`, background: color }} />
      </div>
    </div>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────────
const styles = {
  grid: {
    display:             "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap:                 "12px",
  },
  card: {
    background:   COLOR.card,
    border:       `1px solid ${COLOR.border}`,
    borderRadius: RADIUS.lg,
    padding:      "16px 18px",
    display:      "flex",
    flexDirection:"column",
    gap:          "4px",
  },
  value: {
    fontSize:   "28px",
    fontWeight: 700,
    lineHeight: 1.1,
  },
  label: {
    fontSize:      "11px",
    color:         COLOR.muted,
    fontWeight:    600,
    textTransform: "uppercase",
    letterSpacing: ".05em",
    marginBottom:  "8px",
  },
  track: {
    height:       "4px",
    background:   COLOR.border,
    borderRadius: "99px",
  },
  fill: {
    height:       "100%",
    borderRadius: "99px",
    transition:   "width .5s ease",
  },
};