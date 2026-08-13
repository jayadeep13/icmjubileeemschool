"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed.");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white border border-paper-line rounded-lg shadow-[0_1px_2px_rgba(16,28,71,0.04)] p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="h-11 w-11 rounded-full bg-navy-50 flex items-center justify-center shrink-0">
            <Lock size={19} className="text-navy-900" />
          </span>
          <h1 className="font-display text-xl font-semibold text-navy-950">
            Admin Login
          </h1>
        </div>

        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          Password
        </label>
        <input
          type="password"
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-md border border-paper-line bg-paper-soft/40 px-4 py-3 text-sm transition-colors focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-gold-400/30 outline-none"
        />
        {error && <p className="text-xs text-maroon-600 mt-2">{error}</p>}

        <button
          type="submit"
          disabled={loading || !password}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 text-white px-6 py-3.5 text-sm font-semibold hover:bg-navy-800 transition-colors disabled:opacity-60"
        >
          {loading && <Loader2 size={16} className="animate-spin" />}
          Log In
        </button>
      </form>
    </div>
  );
}
