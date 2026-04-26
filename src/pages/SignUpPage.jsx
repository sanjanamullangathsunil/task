// ─── pages/SignUpPage.jsx ─────────────────────────────────────────────────────
//
//  Registration form — new users create an account.
//
//  Fields + validation:
//    • name     – min 2 chars
//    • email    – must contain "@"
//    • password – min 6 chars
//    • confirm  – must match password
//
//  On success the AuthContext sets `user`, which triggers ProtectedRoute
//  to render Dashboard automatically — no redirect needed.
//
//  Props:
//    onSwitch  – callback to navigate back to LoginPage
// ─────────────────────────────────────────────────────────────────────────────
import { useState }              from "react";
import { useAuth }               from "../context/AuthContext";
import { COLOR, RADIUS }         from "../tokens";
import { AuthShell, InputField, SubmitBtn, AuthFooter } from "../components/AuthShared";

export default function SignUpPage({ onSwitch }) {
  const { register, authError, loading } = useAuth();

  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [pwd,     setPwd]     = useState("");
  const [confirm, setConfirm] = useState("");
  const [touched, setTouched] = useState({});
  const [success, setSuccess] = useState(false);

  const errors = {
    name:    name.trim().length < 2      ? "Full name must be at least 2 characters." : "",
    email:   !email.includes("@")        ? "Enter a valid email address." : "",
    pwd:     pwd.length < 6              ? "Password must be at least 6 characters." : "",
    confirm: confirm !== pwd             ? "Passwords do not match." : "",
  };
  const isValid = Object.values(errors).every((e) => !e);

  const touch = (field) => setTouched((p) => ({ ...p, [field]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, pwd: true, confirm: true });
    if (!isValid) return;
    try {
      await register(name.trim(), email, pwd);
      setSuccess(true);          // user is now logged in; Dashboard will appear
    } catch (_) {}
  };

  // ── Password strength meter ────────────────────────────────────────────────
  const strength =
    pwd.length === 0 ? 0 :
    pwd.length < 6   ? 1 :
    pwd.length < 10 && /[A-Z]/.test(pwd) ? 2 :
    /[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd) ? 4 : 3;

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColor = ["", COLOR.red, COLOR.amber, COLOR.amber, COLOR.green];

  return (
    <AuthShell
      heading="Create your account"
      sub="Start organising your tasks in seconds."
    >
      <form onSubmit={handleSubmit} style={styles.form} noValidate>
        {/* Full name */}
        <InputField
          label="Full name"
          type="text"
          value={name}
          onChange={setName}
          error={touched.name ? errors.name : ""}
          onBlur={() => touch("name")}
          placeholder="Jane Doe"
        />

        {/* Email */}
        <InputField
          label="Email address"
          type="email"
          value={email}
          onChange={setEmail}
          error={touched.email ? errors.email : ""}
          onBlur={() => touch("email")}
          placeholder="you@example.com"
        />

        {/* Password + strength */}
        <div>
          <InputField
            label="Password"
            type="password"
            value={pwd}
            onChange={setPwd}
            error={touched.pwd ? errors.pwd : ""}
            onBlur={() => touch("pwd")}
            placeholder="Min. 6 characters"
          />
          {/* Strength bar */}
          {pwd.length > 0 && (
            <div style={{ marginTop: "8px" }}>
              <div style={styles.strengthTrack}>
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    style={{
                      ...styles.strengthSeg,
                      background: i <= strength ? strengthColor[strength] : COLOR.border,
                    }}
                  />
                ))}
              </div>
              <span style={{ fontSize: "11px", color: strengthColor[strength] }}>
                {strengthLabel[strength]}
              </span>
            </div>
          )}
        </div>

        {/* Confirm password */}
        <InputField
          label="Confirm password"
          type="password"
          value={confirm}
          onChange={setConfirm}
          error={touched.confirm ? errors.confirm : ""}
          onBlur={() => touch("confirm")}
          placeholder="Re-enter your password"
        />

        {/* Terms notice */}
        <p style={styles.terms}>
          By creating an account you agree to our{" "}
          <span style={{ color: COLOR.accent, cursor: "pointer" }}>Terms of Service</span>
          {" "}and{" "}
          <span style={{ color: COLOR.accent, cursor: "pointer" }}>Privacy Policy</span>.
        </p>

        {/* API error */}
        {authError && (
          <div style={styles.apiError}>{authError}</div>
        )}

        {/* Submit */}
        <SubmitBtn loading={loading} label="Create account" loadingLabel="Creating account…" />
      </form>

      {/* Switch to Login */}
      <AuthFooter
        text="Already have an account?"
        linkText="Sign in"
        onLink={onSwitch}
      />
    </AuthShell>
  );
}

const styles = {
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  strengthTrack: { display: "flex", gap: "4px", marginBottom: "4px" },
  strengthSeg: { flex: 1, height: "3px", borderRadius: "99px", transition: "background .3s" },
  terms: { fontSize: "12px", color: COLOR.faint, lineHeight: 1.6 },
  apiError: {
    background:   "#2D0E0E",
    border:       "1px solid #5C1A1A",
    borderRadius: RADIUS.md,
    padding:      "10px 14px",
    color:        "#F87171",
    fontSize:     "13px",
  },
};