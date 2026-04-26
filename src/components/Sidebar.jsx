import { useTask }       from "../context/TaskContext";
import { COLOR, RADIUS } from "../tokens";

const NAV_ITEMS = [
  { id: "tasks",     label: "My Tasks"  },
  { id: "completed", label: "Completed" },
  { id: "calendar",  label: "Calendar"  },
  { id: "settings",  label: "Settings"  },
];

export default function Sidebar({ activeNav, setNav, setFilter }) {
  const { stats } = useTask();

  const handleClick = (id) => {
    setNav(id);
    // Sync task filter with sidebar navigation
    setFilter(id === "completed" ? "completed" : "all");
  };

  return (
    <aside style={styles.aside}>
      <p style={styles.sectionLabel}>Menu</p>

      {NAV_ITEMS.map((item) => {
        const isActive = activeNav === item.id;
        const badge    = item.id === "tasks" ? stats.pending : 0;

        return (
          <NavItem
            key={item.id}
            label={item.label}
            badge={badge}
            active={isActive}
            onClick={() => handleClick(item.id)}
          />
        );
      })}
    </aside>
  );
}

function NavItem({ label, badge, active, onClick }) {
  return (
    <div onClick={onClick} style={{ ...styles.item, ...(active ? styles.itemActive : {}) }}>
      <span style={{ flex: 1, color: active ? COLOR.text : COLOR.muted }}>{label}</span>

      {badge > 0 && (
        <span style={styles.badge}>{badge}</span>
      )}
    </div>
  );
}

const styles = {
  aside: {
    width:       "210px",
    background:  COLOR.surface,
    borderRight: `1px solid ${COLOR.border}`,
    padding:     "20px 0",
    flexShrink:  0,
  },
  sectionLabel: {
    fontSize:      "11px",
    color:         COLOR.faint,
    fontWeight:    600,
    letterSpacing: ".07em",
    textTransform: "uppercase",
    padding:       "0 18px",
    marginBottom:  "10px",
  },
  item: {
    display:    "flex",
    alignItems: "center",
    gap:        "10px",
    padding:    "9px 18px",
    fontSize:   "14px",
    cursor:     "pointer",
    transition: "background .15s",
    borderRadius: 0,
  },
  itemActive: {
    background: `${COLOR.accent}18`,
    borderLeft: `3px solid ${COLOR.accent}`,
    paddingLeft: "15px",
  },
  badge: {
    width:        "20px",
    height:       "20px",
    borderRadius: "99px",
    background:   COLOR.accent,
    color:        "#fff",
    fontSize:     "10px",
    fontWeight:   600,
    display:      "flex",
    alignItems:   "center",
    justifyContent: "center",
  },
};