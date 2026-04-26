import { COLOR, RADIUS } from "../tokens";
export function AuthShell({ heading, sub, children }) {
  return (
    <div style={shellStyles.page}>
      <div style={shellStyles.card}>
        {/* Brand mark */}
        <div style={shellStyles.brand}>
          <div style={shellStyles.dot} />
          <span style={shellStyles.brandText}>Taskflow</span>
        </div>

        {/* Heading */}
        <h1 style={shellStyles.heading}>{heading}</h1>
        <p  style={shellStyles.sub}>{sub}</p>

        {/* Slot for form content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

const shellStyles = {
  page: {
    minHeight:      "100vh",
    display:        "flex",
    alignItems:     "center",
    justifyContent: "center",
    background:     COLOR.bg,
    padding:        "24px",
  },
  card: {
    background:    COLOR.surface,
    border:        `1px solid ${COLOR.border}`,
    borderRadius:  RADIUS.xl,
    padding:       "44px 40px",
    width:         "100%",
    maxWidth:      "440px",
    boxShadow:     "0 32px 64px rgba(0,0,0,.55)",
    display:       "flex",
    flexDirection: "column",
    gap:           "6px",
  },
  brand: {
    display:    "flex",
    alignItems: "center",
    gap:        "10px",
    marginBottom: "22px",
  },
  dot: {
    width:        "9px",
    height:       "9px",
    borderRadius: "50%",
    background:   COLOR.accent,
    boxShadow:    `0 0 10px ${COLOR.accent}`,
  },
  brandText: {
    fontSize:      "18px",
    fontWeight:    700,
    color:         COLOR.text,
    letterSpacing: "-0.3px",
  },
  heading: {
    fontSize:     "26px",
    fontWeight:   700,
    color:        COLOR.text,
    marginBottom: "4px",
  },
  sub: {
    fontSize:     "14px",
    color:        COLOR.muted,
    marginBottom: "20px",
  },
};

export function InputField({ label, type = "text", value, onChange, error, onBlur, placeholder }) {
  return (
    <div style={inputStyles.wrap}>
      <label style={inputStyles.label}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        style={{
          ...inputStyles.input,
          borderColor: error ? COLOR.red : COLOR.border,
          boxShadow:   error ? `0 0 0 3px rgba(239,68,68,.15)` : "none",
        }}
      />
      {error && <span style={inputStyles.error}>{error}</span>}
    </div>
  );
}

const inputStyles = {
  wrap:  { display: "flex", flexDirection: "column", gap: "5px" },
  label: {
    fontSize:      "11px",
    fontWeight:    600,
    color:         COLOR.muted,
    textTransform: "uppercase",
    letterSpacing: ".06em",
  },
  input: {
    background:   COLOR.card,
    border:       `1px solid ${COLOR.border}`,
    borderRadius: RADIUS.md,
    padding:      "12px 14px",
    color:        COLOR.text,
    fontSize:     "14px",
    outline:      "none",
    fontFamily:   "inherit",
    width:        "100%",
    boxSizing:    "border-box",
    transition:   "border-color .2s, box-shadow .2s",
  },
  error: { fontSize: "12px", color: COLOR.red },
};
export function SubmitBtn({ loading, label, loadingLabel }) {
  return (
    <button
      type="submit"
      disabled={loading}
      style={{
        background:   COLOR.accent,
        border:       "none",
        borderRadius: RADIUS.md,
        padding:      "13px",
        color:        "#fff",
        fontSize:     "15px",
        fontWeight:   600,
        cursor:       loading ? "not-allowed" : "pointer",
        opacity:      loading ? 0.72 : 1,
        width:        "100%",
        fontFamily:   "inherit",
        transition:   "opacity .2s",
        marginTop:    "4px",
      }}
    >
      {loading ? loadingLabel : label}
    </button>
  );
}
export function AuthFooter({ text, linkText, onLink }) {
  return (
    <p style={{ fontSize: "14px", color: COLOR.muted, textAlign: "center", marginTop: "4px" }}>
      {text}{" "}
      <span
        onClick={onLink}
        style={{ color: COLOR.accent, fontWeight: 600, cursor: "pointer" }}
      >
        {linkText}
      </span>
    </p>
  );
}