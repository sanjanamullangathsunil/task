// ─── components/Navbar.jsx ────────────────────────────────────────────────────
//
//  Sticky top navigation bar.
//  Displays: brand logo | user avatar + name | logout button
//
//  Props: none (reads auth state from context)
//
//  Usage:
//    <Navbar />
// ─────────────────────────────────────────────────────────────────────────────
import { useAuth }    from "../context/AuthContext";
import { COLOR, RADIUS } from "../tokens";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={styles.nav}>
      {/* ── Brand ── */}
      <div style={styles.brand}>
        <div style={styles.brandDot} />
        <span style={styles.brandText}>Taskflow</span>
      </div>

      {/* ── Right side ── */}
      <div style={styles.right}>
        <Avatar initials={user?.avatar} />
        <span style={styles.userName}>{user?.name}</span>
        <button onClick={logout} style={styles.logoutBtn}>
          Sign out
        </button>
      </div>
    </nav>
  );
}

// ── Avatar sub-component (used only here) ─────────────────────────────────────
function Avatar({ initials }) {
  return (
    <div style={styles.avatar}>
      {initials}
    </div>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────────
const styles = {
  nav: {
    display:        "flex",
    alignItems:     "center",
    justifyContent: "space-between",
    padding:        "0 28px",
    height:         "60px",
    background:     COLOR.surface,
    borderBottom:   `1px solid ${COLOR.border}`,
    position:       "sticky",
    top:            0,
    zIndex:         100,
  },
  brand: {
    display:    "flex",
    alignItems: "center",
    gap:        "10px",
  },
  brandDot: {
    width:        "9px",
    height:       "9px",
    borderRadius: "50%",
    background:   COLOR.accent,
    boxShadow:    `0 0 8px ${COLOR.accent}`,
  },
  brandText: {
    fontSize:   "17px",
    fontWeight: 600,
    color:      COLOR.text,
    letterSpacing: "-0.3px",
  },
  right: {
    display:    "flex",
    alignItems: "center",
    gap:        "14px",
  },
  avatar: {
    width:        "34px",
    height:       "34px",
    borderRadius: "50%",
    background:   COLOR.accent,
    color:        "#fff",
    fontSize:     "12px",
    fontWeight:   600,
    display:      "flex",
    alignItems:   "center",
    justifyContent: "center",
    flexShrink:   0,
  },
  userName: {
    fontSize:   "14px",
    color:      COLOR.text,
    fontWeight: 500,
  },
  logoutBtn: {
    background:   "transparent",
    border:       `1px solid ${COLOR.border}`,
    borderRadius: RADIUS.sm,
    padding:      "6px 14px",
    color:        COLOR.muted,
    fontSize:     "13px",
    cursor:       "pointer",
  },
};