"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = typeof window !== "undefined" ? localStorage.getItem("cinelist:token") : null;
    if (t) setToken(t);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3001";
        const res = await fetch(`${base.replace(/\/$/, "")}/me`, {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        if (!res.ok) throw new Error(await res.text());
        const u = await res.json();
        if (!cancelled) setUser(u);
      } catch (e) {
        console.warn("Falha ao carregar perfil:", e);
        if (!cancelled) {
          setUser(null);
          setToken(null);
          localStorage.removeItem("cinelist:token");
        }
      }
    })();
    return () => { cancelled = true; };
  }, [token]);

  const signIn = async (email, password) => {
    const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3001";
    const r = await fetch(`${base.replace(/\/$/, "")}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await r.json().catch(async () => ({ message: await r.text() }));
    if (!r.ok) throw new Error(data?.message || "Falha no login");
    if (!data?.token) throw new Error("Resposta inválida do login");
    setToken(data.token);
    if (typeof window !== "undefined") localStorage.setItem("cinelist:token", data.token);
    return data;
  };

  const signUp = async ({ name, email, password }) => {
    const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";
    const r = await fetch(`${base.replace(/\/$/, "")}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await r.json().catch(async () => ({ message: await r.text() }));
    if (!r.ok) throw new Error(data?.message || "Falha no registro");
    return data; // backend retorna o usuário criado
  };

  const signOut = () => {
    setToken(null);
    setUser(null);
    if (typeof window !== "undefined") localStorage.removeItem("cinelist:token");
  };

  const value = useMemo(() => ({ token, user, loading, signIn, signUp, signOut, getToken: () => token }), [token, user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de <AuthProvider />");
  return ctx;
}
