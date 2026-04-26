import { useState }                          from "react";
import { useTask }                           from "../context/TaskContext";
import { COLOR, RADIUS, PRIORITY_STYLE, CATEGORY_STYLE } from "../tokens";

export default function TaskCard({ task, onEdit }) {
  const { toggleStatus, deleteTask } = useTask();

  const isDone  = task.status === "completed";
  const isOver  = !isDone && task.due && new Date(task.due) < new Date();
  const ps      = PRIORITY_STYLE[task.priority]  || PRIORITY_STYLE.Low;
  const cs      = CATEGORY_STYLE[task.category]  || CATEGORY_STYLE.Work;

  return (
    <div style={{ ...styles.card, opacity: isDone ? 0.6 : 1 }}>
      {/* ── Checkbox ── */}
      <Checkbox checked={isDone} onChange={() => toggleStatus(task.id)} />

      {/* ── Body ── */}
      <div style={styles.body}>
        {/* Badges row */}
        <div style={styles.metaRow}>
          <Badge label={task.priority} style={ps} />
          <Badge label={task.category} style={cs} />
          {isOver && <Badge label="Overdue" style={{ bg: "#3B0E0E", color: "#F87171" }} />}
        </div>

        {/* Title */}
        <h3 style={{ ...styles.title, ...(isDone ? styles.titleDone : {}) }}>
          {task.title}
        </h3>

        {/* Description */}
        {task.desc && <p style={styles.desc}>{task.desc}</p>}

        {/* Due date */}
        {task.due && (
          <p style={{ ...styles.due, ...(isOver ? { color: COLOR.red } : {}) }}>
            📅 Due {task.due}
          </p>
        )}
      </div>

      {/* ── Actions ── */}
      <div style={styles.actions}>
        <IconButton title="Edit"   onClick={() => onEdit(task)}>✎</IconButton>
        <IconButton title="Delete" onClick={() => deleteTask(task.id)} danger>✕</IconButton>
      </div>
    </div>
  );
}

function Checkbox({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      style={{
        width:        "20px",
        height:       "20px",
        borderRadius: "5px",
        border:       `2px solid ${checked ? COLOR.green : COLOR.border}`,
        background:   checked ? COLOR.green : "transparent",
        color:        "#fff",
        fontWeight:   700,
        fontSize:     "11px",
        display:      "flex",
        alignItems:   "center",
        justifyContent: "center",
        flexShrink:   0,
        cursor:       "pointer",
        marginTop:    "2px",
        transition:   "all .2s",
      }}
    >
      {checked ? "✓" : ""}
    </button>
  );
}

function Badge({ label, style: s }) {
  return (
    <span
      style={{
        padding:      "3px 9px",
        borderRadius: "99px",
        fontSize:     "11px",
        fontWeight:   600,
        background:   s.bg,
        color:        s.color,
      }}
    >
      {label}
    </span>
  );
}

// ── IconButton ────────────────────────────────────────────────────────────────
function IconButton({ children, onClick, title, danger }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      title={title}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width:        "30px",
        height:       "30px",
        borderRadius: RADIUS.sm,
        border:       `1px solid ${hov && danger ? "#5C1A1A" : COLOR.border}`,
        background:   hov ? (danger ? "#3B0E0E" : COLOR.border) : "transparent",
        color:        hov && danger ? COLOR.red : COLOR.muted,
        fontSize:     "13px",
        cursor:       "pointer",
        display:      "flex",
        alignItems:   "center",
        justifyContent: "center",
        transition:   "all .15s",
      }}
    >
      {children}
    </button>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  card: {
    background:   COLOR.card,
    border:       `1px solid ${COLOR.border}`,
    borderRadius: RADIUS.lg,
    padding:      "14px 16px",
    display:      "flex",
    alignItems:   "flex-start",
    gap:          "14px",
    transition:   "border-color .2s",
  },
  body: {
    flex:     1,
    minWidth: 0,
  },
  metaRow: {
    display:      "flex",
    gap:          "6px",
    flexWrap:     "wrap",
    marginBottom: "6px",
  },
  title: {
    fontSize:     "15px",
    fontWeight:   600,
    color:        COLOR.text,
    marginBottom: "4px",
    lineHeight:   1.4,
  },
  titleDone: {
    textDecoration: "line-through",
    color:          COLOR.faint,
  },
  desc: {
    fontSize:     "13px",
    color:        COLOR.muted,
    lineHeight:   1.5,
    marginBottom: "5px",
  },
  due: {
    fontSize: "12px",
    color:    COLOR.faint,
  },
  actions: {
    display: "flex",
    gap:     "6px",
  },
};