// ─── pages/Dashboard.jsx ─────────────────────────────────────────────────────
//
//  Main application page (rendered only when authenticated).
//  Composes: Navbar | Sidebar | StatsBar | FilterBar | TaskList | TaskModal
//
//  Local state:
//    navItem  – active sidebar item id
//    modal    – null | "new" | task-object-to-edit
//
//  Props: none
//
//  Usage:
//    <Dashboard />   ← rendered by ProtectedRoute
// ─────────────────────────────────────────────────────────────────────────────
import { useState }    from "react";
import Navbar          from "../components/Navbar";
import Sidebar         from "../components/Sidebar";
import StatsBar        from "../components/StatsBar";
import FilterBar       from "../components/FilterBar";
import TaskList        from "../components/TaskList";
import TaskModal       from "../components/TaskModal";
import { useTask }     from "../context/TaskContext";
import { COLOR, RADIUS } from "../tokens";

export default function Dashboard() {
  const { setFilter }                = useTask();
  const [navItem, setNavItem]        = useState("tasks");
  const [modal,   setModal]          = useState(null); // null | "new" | task

  const openCreate = ()     => setModal("new");
  const openEdit   = (task) => setModal(task);
  const closeModal = ()     => setModal(null);

  return (
    <div style={styles.page}>
      {/* ── Sticky top bar ── */}
      <Navbar />

      {/* ── Body ── */}
      <div style={styles.body}>
        {/* ── Left sidebar ── */}
        <Sidebar activeNav={navItem} setNav={setNavItem} setFilter={setFilter} />

        {/* ── Main content ── */}
        <main style={styles.main}>
          {/* Page heading */}
          <div style={styles.pageHead}>
            <div>
              <h1 style={styles.heading}>My Tasks</h1>
              <p style={styles.subHeading}>Stay organised. Stay focused.</p>
            </div>
            <button onClick={openCreate} style={styles.newBtn}>
              + New Task
            </button>
          </div>

          {/* Stats cards */}
          <StatsBar />

          {/* Search / Filter / Add */}
          <FilterBar onAdd={openCreate} />

          {/* Task rows */}
          <TaskList onEdit={openEdit} />
        </main>
      </div>

      {/* ── Modal (portal-like overlay) ── */}
      {modal && (
        <TaskModal
          task={modal === "new" ? null : modal}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────────
const styles = {
  page: {
    minHeight:     "100vh",
    background:    COLOR.bg,
    display:       "flex",
    flexDirection: "column",
    color:         COLOR.text,
    fontFamily:    "'Segoe UI', system-ui, sans-serif",
  },
  body: {
    display: "flex",
    flex:    1,
  },
  main: {
    flex:          1,
    padding:       "28px 32px",
    display:       "flex",
    flexDirection: "column",
    gap:           "20px",
    overflowY:     "auto",
  },
  pageHead: {
    display:        "flex",
    justifyContent: "space-between",
    alignItems:     "flex-start",
  },
  heading: {
    fontSize:     "30px",
    fontWeight:   800,
    color:        COLOR.text,
    marginBottom: "4px",
    letterSpacing: "-0.5px",
  },
  subHeading: {
    fontSize: "14px",
    color:    COLOR.muted,
  },
  newBtn: {
    background:   COLOR.accent,
    color:        "#fff",
    border:       "none",
    borderRadius: RADIUS.md,
    padding:      "11px 22px",
    fontSize:     "14px",
    fontWeight:   600,
    cursor:       "pointer",
    fontFamily:   "inherit",
  },
};