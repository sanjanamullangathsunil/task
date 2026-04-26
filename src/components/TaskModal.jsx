// ─── components/TaskModal.jsx ─────────────────────────────────────────────────
//
//  Create / Edit task modal dialog.
//  • If `task` prop is null  → "New Task" mode (calls addTask)
//  • If `task` prop is set   → "Edit Task" mode (calls updateTask)
//
//  Props:
//    task     – task object to edit, or null for create mode
//    onClose  – callback to close the modal
//
//  Usage:
//    <TaskModal task={null}       onClose={() => setModal(null)} />  ← create
//    <TaskModal task={someTask}   onClose={() => setModal(null)} />  ← edit
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect, useRef }          from "react";
import { useTask }                              from "../context/TaskContext";
import { COLOR, RADIUS, PRIORITIES, CATEGORIES } from "../tokens";

export default function TaskModal({ task, onClose }) {
  const { addTask, updateTask } = useTask();
  const isEdit  = !!task;
  const titleRef = useRef(null);

  // ── Form state ─────────────────────────────────────────────────────────────
  const [form, setForm] = useState({
    title:    task?.title    ?? "",
    desc:     task?.desc     ?? "",
    priority: task?.priority ?? "Medium",
    category: task?.category ?? "Work",
    due:      task?.due      ?? "",
  });
  const [error,   setError]   = useState("");
  const [saving,  setSaving]  = useState(false);

  // Auto-focus title input
  useEffect(() => { titleRef.current?.focus(); }, []);

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = () => {
    if (!form.title.trim()) return "Task title is required.";
    return "";
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSave = () => {
    const err = validate();
    if (err) { setError(err); return; }

    setSaving(true);
    // Simulate async save (replace with real API call)
    setTimeout(() => {
      if (isEdit) updateTask(task.id, form);
      else        addTask(form);
      setSaving(false);
      onClose();
    }, 400);
  };

  // ── Keyboard shortcut ──────────────────────────────────────────────────────
  const handleKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") handleSave();
  };

  return (
    /* Backdrop */
    <div onClick={onClose} style={styles.backdrop} onKeyDown={handleKeyDown}>
      {/* Modal panel */}
      <div onClick={(e) => e.stopPropagation()} style={styles.modal}>

        {/* ── Header ── */}
        <div style={styles.header}>
          <h2 style={styles.title}>{isEdit ? "Edit Task" : "New Task"}</h2>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>

        {/* ── Body ── */}
        <div style={styles.body}>
          {/* Title field */}
          <Field label="Title *" error={error}>
            <input
              ref={titleRef}
              value={form.title}
              onChange={(e) => { set("title", e.target.value); setError(""); }}
              placeholder="What needs to be done?"
              style={{ ...inputStyle, borderColor: error ? COLOR.red : COLOR.border }}
            />
          </Field>

          {/* Description field */}
          <Field label="Description">
            <textarea
              value={form.desc}
              onChange={(e) => set("desc", e.target.value)}
              rows={3}
              placeholder="Add more details…"
              style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }}
            />
          </Field>

          {/* Row: Priority | Category | Due Date */}
          <div style={styles.row}>
            <Field label="Priority" style={{ flex: 1 }}>
              <select value={form.priority} onChange={(e) => set("priority", e.target.value)} style={inputStyle}>
                {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
              </select>
            </Field>

            <Field label="Category" style={{ flex: 1 }}>
              <select value={form.category} onChange={(e) => set("category", e.target.value)} style={inputStyle}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>

            <Field label="Due Date" style={{ flex: 1 }}>
              <input
                type="date"
                value={form.due}
                onChange={(e) => set("due", e.target.value)}
                style={inputStyle}
              />
            </Field>
          </div>
        </div>

        {/* ── Footer ── */}
        <div style={styles.footer}>
          <p style={styles.hint}>Ctrl + Enter to save · Esc to close</p>
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={onClose} style={styles.cancelBtn}>Cancel</button>
            <button onClick={handleSave} disabled={saving} style={styles.saveBtn}>
              {saving ? "Saving…" : isEdit ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Field wrapper ─────────────────────────────────────────────────────────────
function Field({ label, children, error, style: s }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "5px", ...s }}>
      <label style={fieldStyles.label}>{label}</label>
      {children}
      {error && <span style={fieldStyles.error}>{error}</span>}
    </div>
  );
}

const fieldStyles = {
  label: {
    fontSize:      "11px",
    fontWeight:    600,
    color:         COLOR.muted,
    textTransform: "uppercase",
    letterSpacing: ".05em",
  },
  error: {
    fontSize: "12px",
    color:    COLOR.red,
  },
};

// ── Shared input style ─────────────────────────────────────────────────────────
const inputStyle = {
  background:   COLOR.bg,
  border:       `1px solid ${COLOR.border}`,
  borderRadius: RADIUS.sm,
  padding:      "10px 12px",
  color:        COLOR.text,
  fontSize:     "14px",
  outline:      "none",
  fontFamily:   "inherit",
  width:        "100%",
  boxSizing:    "border-box",
};

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  backdrop: {
    position:       "fixed",
    inset:          0,
    background:     "rgba(0,0,0,.65)",
    display:        "flex",
    alignItems:     "center",
    justifyContent: "center",
    zIndex:         200,
    padding:        "24px",
  },
  modal: {
    background:   COLOR.surface,
    border:       `1px solid ${COLOR.border}`,
    borderRadius: RADIUS.xl,
    width:        "100%",
    maxWidth:     "560px",
    display:      "flex",
    flexDirection:"column",
    boxShadow:    "0 24px 60px rgba(0,0,0,.7)",
  },
  header: {
    display:        "flex",
    alignItems:     "center",
    justifyContent: "space-between",
    padding:        "22px 28px 0",
  },
  title: {
    fontSize:   "20px",
    fontWeight: 700,
    color:      COLOR.text,
  },
  closeBtn: {
    background:   "transparent",
    border:       "none",
    color:        COLOR.muted,
    fontSize:     "18px",
    cursor:       "pointer",
    lineHeight:   1,
  },
  body: {
    padding: "20px 28px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  row: {
    display: "flex",
    gap:     "12px",
  },
  footer: {
    display:        "flex",
    alignItems:     "center",
    justifyContent: "space-between",
    padding:        "16px 28px",
    borderTop:      `1px solid ${COLOR.border}`,
  },
  hint: {
    fontSize: "11px",
    color:    COLOR.faint,
  },
  cancelBtn: {
    background:   "transparent",
    border:       `1px solid ${COLOR.border}`,
    borderRadius: RADIUS.md,
    padding:      "10px 22px",
    color:        COLOR.muted,
    fontSize:     "14px",
    cursor:       "pointer",
    fontFamily:   "inherit",
  },
  saveBtn: {
    background:   COLOR.accent,
    border:       "none",
    borderRadius: RADIUS.md,
    padding:      "10px 22px",
    color:        "#fff",
    fontSize:     "14px",
    fontWeight:   600,
    cursor:       "pointer",
    fontFamily:   "inherit",
  },
};