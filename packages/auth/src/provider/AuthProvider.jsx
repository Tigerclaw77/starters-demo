"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getSupabaseClient } from "../lib/supabaseClient.js";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const sb = useMemo(() => getSupabaseClient(), []);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // If Supabase isn’t configured, don’t crash – just be “logged out”
  useEffect(() => {
    if (!sb) { setLoading(false); return; }
    let alive = true;
    (async () => {
      const { data } = await sb.auth.getSession();
      if (alive) { setUser(data?.session?.user ?? null); setLoading(false); }
    })();
    const { data: sub } = sb.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => { alive = false; sub?.subscription?.unsubscribe?.(); };
  }, [sb]);

  const notConfigured = () => { throw new Error("Supabase not configured"); };

  const api = {
    user,
    loading,
    login: sb ? (email, password) => sb.auth.signInWithPassword({ email, password }).then(({ error }) => { if (error) throw error; })
              : notConfigured,
    signup: sb ? (email, password) => sb.auth.signUp({ email, password }).then(({ error }) => { if (error) throw error; })
               : notConfigured,
    resetPassword: sb ? (email) => {
      const redirectTo = (typeof window !== "undefined" ? window.location.origin : "") + "/reset-password";
      return sb.auth.resetPasswordForEmail(email, { redirectTo }).then(({ error }) => { if (error) throw error; });
    } : notConfigured,
    logout: sb ? () => sb.auth.signOut() : notConfigured
  };

  return <AuthCtx.Provider value={api}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider/>");
  return ctx;
}
