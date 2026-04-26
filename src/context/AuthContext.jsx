import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const userStore = [
  { id: 1, name: "Chakku", email: "chakku@gmail.com",   password: "Chakku@123", avatar: "C" },
  { id: 2, name: "Sanju",  email: "sanju@gmail.com", password: "Sanju@123", avatar: "S" },
];
let nextId = 3;

function makeAvatar(name = "") {
  return name.split(" ").map((w) => w[0]?.toUpperCase() ?? "").slice(0, 2).join("");
}

export function AuthProvider({ children }) {
  const [user,      setUser]      = useState(null);
  const [authError, setAuthError] = useState("");
  const [loading,   setLoading]   = useState(false);

  const login = (email, password) => {
    setLoading(true); setAuthError("");
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const found = userStore.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );
        if (found) {
          const { password: _, ...safe } = found;
          setUser(safe); setLoading(false); resolve(safe);
        } else {
          setAuthError("Incorrect email or password. Please try again.");
          setLoading(false); reject(new Error("Invalid credentials"));
        }
      }, 800);
    });
  };

  const register = (name, email, password) => {
    setLoading(true); setAuthError("");
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const exists = userStore.some((u) => u.email.toLowerCase() === email.toLowerCase());
        if (exists) {
          setAuthError("An account with this email already exists.");
          setLoading(false); reject(new Error("Email taken")); return;
        }
        const newUser = { id: nextId++, name, email, password, avatar: makeAvatar(name) };
        userStore.push(newUser);
        const { password: _, ...safe } = newUser;
        setUser(safe); setLoading(false); resolve(safe);
      }, 900);
    });
  };

  const logout = () => { setUser(null); setAuthError(""); };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, authError, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}