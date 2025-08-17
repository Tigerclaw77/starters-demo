"use client";
import { useState } from "react";
import { useAuth } from "../provider/useAuth.js";

export function ResetPasswordForm() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setMsg(""); setError("");
    try { await resetPassword(email); setMsg("Check your email for a reset link."); }
    catch (err) { setError(err.message || "Reset failed"); }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 max-w-sm">
      <h2 className="text-lg font-semibold">Reset password</h2>
      <input className="w-full rounded border px-3 py-2" type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      {msg && <div className="text-sm text-green-700">{msg}</div>}
      {error && <div className="text-sm text-red-600">{error}</div>}
      <button className="rounded bg-blue-600 px-4 py-2 text-white">Send reset link</button>
    </form>
  );
}
