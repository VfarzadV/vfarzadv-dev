"use client";

import { useState } from "react";
import { Lock, Mail, ArrowLeft, ShieldCheck } from "lucide-react";
import { loginAdmin } from "@/actions/auth";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await loginAdmin({ email, password });

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4"
    >
      <div className="w-full max-w-md rounded-2xl bg-slate-900/90 border border-slate-800 p-8 shadow-2xl shadow-indigo-500/5">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-sky-400/20 to-indigo-500/20 border border-sky-400/30 flex items-center justify-center mb-4">
            <ShieldCheck className="w-6 h-6 text-sky-400" />
          </div>
          <h1 className="text-xl font-bold text-white">ورود به پنل مدیریت</h1>
          <p className="text-sm text-slate-400 mt-1">
            VfarzadV Dev Admin Console
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              ایمیل ادمین
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@vfarzadv.ir"
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none pr-10 pl-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              رمز عبور
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none pr-10 pl-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-xs text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 hover:opacity-95 disabled:opacity-50 text-slate-950 font-semibold py-2.5 text-sm flex items-center justify-center gap-2 transition-opacity cursor-pointer"
          >
            <span>{loading ? "در حال بررسی..." : "ورود به داشبورد"}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
