// ─── components/TaskList.jsx ──────────────────────────────────────────────────
//
//  Renders the filtered list of TaskCards, or an empty-state message.
//
//  Props:
//    onEdit  – callback(task) passed down to each TaskCard
//
//  Usage:
//    <TaskList onEdit={(t) => setModal(t)} />
// ─────────────────────────────────────────────────────────────────────────────
import { useTask }  from "../context/TaskContext";
import TaskCard     from "./TaskCard";
import { COLOR }    from "../tokens";

export default function TaskList({ onEdit }) {
  const { tasks } = useTask();

  // ── Empty state ────────────────────────────────────────────────────────────
  if (tasks.length === 0) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyIcon}>📋</div>
        <p style={styles.emptyText}>No tasks found.</p>
        <p style={styles.emptyHint}>Create one with the "+ New Task" button.</p>
      </div>
    );
  }

  // ── Task cards ─────────────────────────────────────────────────────────────
  return (
    <div style={styles.list}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEdit} />
      ))}
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  list: {
    display:       "flex",
    flexDirection: "column",
    gap:           "10px",
  },
  empty: {
    textAlign: "center",
    padding:   "60px 0",
  },
  emptyIcon: {
    fontSize:     "48px",
    marginBottom: "12px",
  },
  emptyText: {
    color:        COLOR.text,
    fontSize:     "16px",
    fontWeight:   600,
    marginBottom: "4px",
  },
  emptyHint: {
    color:    COLOR.muted,
    fontSize: "14px",
  },
};