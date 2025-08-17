"use client";
import { useState } from "react";
import { useAuth } from "../provider/useAuth.js";

export function LoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    try { await login(email, password); } catch (err) { setError(err.message || "Login failed"); }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 max-w-sm">
      <h2 className="text-lg font-semibold">Login</h2>
      <input className="w-full rounded border px-3 py-2" type="email" placeholder="Email"
             value={email} onChange={(e)=>setEmail(e.target.value)} />
      <input className="w-full rounded border px-3 py-2" type="password" placeholder="Password"
             value={password} onChange={(e)=>setPassword(e.target.value)} />
      {error && <div className="text-sm text-red-600">{error}</div>}
      <button className="rounded bg-blue-600 px-4 py-2 text-white">Login</button>
    </form>
  );
}
