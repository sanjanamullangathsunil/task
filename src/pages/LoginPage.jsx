import { useState }              from "react";
import { useAuth }               from "../context/AuthContext";
import { COLOR, RADIUS }         from "../tokens";
import { AuthShell, InputField, SubmitBtn, AuthFooter } from "../components/AuthShared";

export default function LoginPage({ onSwitch }) {
  const { login, authError, loading } = useAuth();

  const [email,   setEmail]   = useState("sanju@gmail.com");
  const [pwd,     setPwd]     = useState("Sanju@123");
  const [touched, setTouched] = useState({});

  const errors = {
    email: !email.includes("@") ? "Enter a valid email address." : "",
    pwd:   pwd.length < 6       ? "Password must be at least 6 characters." : "",
  };
  const isValid = !errors.email && !errors.pwd;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, pwd: true });
    if (!isValid) return;
    try { await login(email, pwd); } catch (_) {}
  };

  return (
    <AuthShell
      heading="Welcome back"
      sub="Sign in to continue to your workspace."
    >
      <form onSubmit={handleSubmit} style={styles.form} noValidate>
        {/* Email */}
        <InputField
          label="Email address"
          type="email"
          value={email}
          onChange={setEmail}
          error={touched.email ? errors.email : ""}
          onBlur={() => setTouched((p) => ({ ...p, email: true }))}
          placeholder="you@example.com"
        />

        {/* Password */}
        <InputField
          label="Password"
          type="password"
          value={pwd}
          onChange={setPwd}
          error={touched.pwd ? errors.pwd : ""}
          onBlur={() => setTouched((p) => ({ ...p, pwd: true }))}
          placeholder="••••••••"
        />

        {/* Forgot password link */}
        <div style={{ textAlign: "right", marginTop: "-6px" }}>
          <span style={styles.forgotLink}>Forgot password?</span>
        </div>

        {/* API error */}
        {authError && <ErrorBanner>{authError}</ErrorBanner>}

        {/* Submit */}
        <SubmitBtn loading={loading} label="Sign in" loadingLabel="Signing in…" />
      </form>

      {/* Divider */}
      <Divider />

      {/* Switch to Sign Up */}
      <AuthFooter
        text="Don't have an account?"
        linkText="Create one"   
        
        onLink={onSwitch}
      />
    </AuthShell>
  );
}

function ErrorBanner({ children }) {
  return (
    <div style={{
      background:   "#2D0E0E",
      border:       "1px solid #5C1A1A",
      borderRadius: RADIUS.md,
      padding:      "10px 14px",
      color:        "#F87171",
      fontSize:     "13px",
    }}>
      {children}
    </div>
  );
}

function Divider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "4px 0" }}>
      <div style={{ flex: 1, height: "1px", background: COLOR.border }} />
      <span style={{ fontSize: "12px", color: COLOR.faint }}>or</span>
      <div style={{ flex: 1, height: "1px", background: COLOR.border }} />
    </div>
  );
}

const styles = {
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  forgotLink: { fontSize: "13px", color: COLOR.accent, cursor: "pointer" },
  demo: { fontSize: "12px", color: COLOR.faint, textAlign: "center" },
};