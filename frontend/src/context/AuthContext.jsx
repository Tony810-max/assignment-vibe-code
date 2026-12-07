import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function refresh(signal) {
    setLoading(true);
    setError("");
    try {
      const account = await api("/auth/me", { signal });
      if (!signal?.aborted) setUser(account);
    } catch (err) {
      if (signal?.aborted) return;
      setUser(null);
      if (err.status !== 401) setError(err.message);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }
  useEffect(() => {
    const controller = new AbortController();
    const expired = () => {
      setUser(null);
      setError("");
    };
    window.addEventListener("pcshop:session-expired", expired);
    refresh(controller.signal);
    return () => {
      controller.abort();
      window.removeEventListener("pcshop:session-expired", expired);
    };
  }, []);
  async function authenticate(mode, body) {
    const result = await api(`/auth/${mode}`, { method: "POST", body });
    setUser(result);
    setError("");
    return result;
  }
  async function logout() {
    try {
      await api("/auth/logout", { method: "POST", body: {} });
    } catch (err) {
      if (err.status !== 401) throw err;
    }
    setUser(null);
  }
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        refresh: () => refresh(),
        authenticate,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
