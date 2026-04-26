import { createContext, useContext, useState } from "react";

const TaskContext = createContext(null);

let idCounter = 5; // start above seed data

const SEED_TASKS = [
  { 
    id: 1, 
    title: "Morning Yoga Session",              
    desc: "Complete 30 minutes of stretching and breathing exercises.",  
    status: "completed",   
    priority: "Medium",   
    category: "Morning Routine",    
    due: "2026-04-11" 
  },

  { 
    id: 2, 
    title: "Check Emails & Team Updates",             
    desc: "Review client emails, internal messages, and urgent notifications.",                 
    status: "pending", 
    priority: "High", 
    category: "Work",  
    due: "2026-04-12" 
  },

  { 
    id: 3, 
    title: "Prepare Daily Task Planner", 
    desc: "Organize the day's priorities and set estimated completion times.",                         
    status: "pending",   
    priority: "High",    
    category: "Planning",   
    due: "2026-04-12" 
  },

  { 
    id: 4, 
    title: "Project Progress Review",           
    desc: "Analyze current sprint tasks and update development progress.",   
    status: "pending",   
    priority: "High",   
    category: "Work", 
    due: "2026-04-13" 
  },

  { 
    id: 5, 
    title: "Evening Walk & Reflection",           
    desc: "Take a 20-minute walk and review accomplishments of the day.",   
    status: "pending",   
    priority: "Low",   
    category: "Morning Routine", 
    due: "2026-04-13" 
  }
];

export function TaskProvider({ children }) {
  const [allTasks, setAllTasks] = useState(SEED_TASKS);
  const [filter,   setFilter]   = useState("all");
  const [search,   setSearch]   = useState("");

  // ── CRUD ───────────────────────────────────────────────────────────────────
  const addTask = (data) =>
    setAllTasks((prev) => [{ ...data, id: idCounter++, status: "pending" }, ...prev]);

  const updateTask = (id, data) =>
    setAllTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));

  const deleteTask = (id) =>
    setAllTasks((prev) => prev.filter((t) => t.id !== id));

  const toggleStatus = (id) =>
    setAllTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "completed" ? "pending" : "completed" }
          : t
      )
    );

  // ── Derived state ──────────────────────────────────────────────────────────
  const tasks = allTasks.filter((t) => {
    const matchFilter = filter === "all" || t.status === filter;
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.desc || "").toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const stats = {
    total:     allTasks.length,
    completed: allTasks.filter((t) => t.status === "completed").length,
    pending:   allTasks.filter((t) => t.status === "pending").length,
  };

  return (
    <TaskContext.Provider
      value={{ tasks, allTasks, addTask, updateTask, deleteTask, toggleStatus, filter, setFilter, search, setSearch, stats }}
    >
      {children}
    </TaskContext.Provider>
  );
}

// ── Custom hook ────────────────────────────────────────────────────────────────
export function useTask() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTask must be used inside <TaskProvider>");
  return ctx;
}