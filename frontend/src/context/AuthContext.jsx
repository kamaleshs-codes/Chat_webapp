import { createContext, useState, useEffect } from "react";
import api from "../services/api";

// Context lets us share "who is logged in" across the whole app
// (Sidebar, Chat Window, Profile Panel, etc.) without passing props
// down through every single component manually.
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // loading = true while we check if a saved token is still valid.
  // We use this to avoid flashing the login page before we know the answer.
  const [loading, setLoading] = useState(true);

  // On first app load, check localStorage for a saved token.
  // If one exists, ask the backend "is this still valid, and who am I?"
  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get("/auth/me");
        setUser({ ...data, token });
      } catch (error) {
        // Token was invalid or expired - clear it
        localStorage.removeItem("token");
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, []);

  const register = async (username, email, password) => {
    const { data } = await api.post("/auth/register", {
      username,
      email,
      password,
    });
    localStorage.setItem("token", data.token);
    setUser(data);
  };

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", data.token);
    setUser(data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
