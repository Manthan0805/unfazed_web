import React, { createContext, useContext, useEffect, useState } from "react";
import { apiRequest, getStoredToken, setStoredToken } from "../api/client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadSession() {
      const token = getStoredToken();
      if (!token) {
        if (active) setAuthLoading(false);
        return;
      }

      const res = await apiRequest("/auth/me");
      if (active) {
        if (res.ok && res.user) {
          setUser(res.user);
        } else {
          setStoredToken("");
          setUser(null);
        }
        setAuthLoading(false);
      }
    }

    loadSession();
    return () => {
      active = false;
    };
  }, []);

  async function signup(payload) {
    const res = await apiRequest("/auth/signup", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    if (res.ok && res.token) {
      setStoredToken(res.token);
      setUser(res.user);
    }
    return res;
  }

  async function login(payload) {
    const res = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    if (res.ok && res.token) {
      setStoredToken(res.token);
      setUser(res.user);
    }
    return res;
  }

  async function logout() {
    await apiRequest("/auth/logout", { method: "POST" });
    setStoredToken("");
    setUser(null);
  }

  async function updateProfile(payload) {
    const res = await apiRequest("/auth/me", {
      method: "PATCH",
      body: JSON.stringify(payload)
    });
    if (res.ok && res.user) {
      setUser(res.user);
    }
    return res;
  }

  return (
    <AuthContext.Provider
      value={{ user, authLoading, signup, login, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
