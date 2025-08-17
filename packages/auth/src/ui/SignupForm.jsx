"use client";
import { useState } from "react";
import { useAuth } from "../provider/useAuth.js";

export function SignupForm() {
  const { signup } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setMsg(""); setError("");
    try { await signup(email, password); setMsg("Check your email to confirm."); } 
    catch (err) { setError(err.message || "Signup failed"); }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 max-w-sm">
      <h2 className="text-lg font-semibold">Create account</h2>
      <input className="w-full rounded border px-3 py-2" type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      <input className="w-full rounded border px-3 py-2" type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
      {msg && <div className="text-sm text-green-700">{msg}</div>}
      {error && <div className="text-sm text-red-600">{error}</div>}
      <button className="rounded bg-blue-600 px-4 py-2 text-white">Sign up</button>
    </form>
  );
}
