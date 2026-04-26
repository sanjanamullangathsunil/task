import { useState }  from "react";
import { useAuth }   from "../context/AuthContext";
import LoginPage     from "../pages/LoginPage";
import SignUpPage    from "../pages/SignUpPage";

export default function ProtectedRoute({ children }) {
  const { user }                    = useAuth();
  const [authView, setAuthView]     = useState("login"); // "login" | "signup"

  // Authenticated → show the protected content
  if (user) return children;

  // Not authenticated → show the appropriate auth page
  if (authView === "signup") {
    return <SignUpPage onSwitch={() => setAuthView("login")} />;
  }

  return <LoginPage onSwitch={() => setAuthView("signup")} />;
}