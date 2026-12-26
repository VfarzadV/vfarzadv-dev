"use client";

import { useState } from "react";
import Image from "next/image";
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
    <main
      dir="rtl"
      className="admin-3d relative min-h-screen overflow-hidden bg-[#080d1a] px-4 text-slate-100"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky-400/[0.07] blur-[110px]" />
        <div className="absolute -bottom-40 -left-20 h-105 w-105 rounded-full bg-indigo-500/8 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-5xl items-center justify-center py-10">
        <div className="iso-hero grid w-full overflow-hidden rounded-[28px] border border-white/8 shadow-[0_30px_100px_rgba(0,0,0,.35)] backdrop-blur-xl lg:grid-cols-[1fr_420px]">
          <section className="hidden min-h-140 flex-col justify-between border-l border-white/[0.07] p-10 lg:flex">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-sky-400/20 bg-sky-400/10">
                <Image
                  src="/favicon/favicon-96x96.png"
                  alt=""
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </span>
              <div>
                <p className="text-sm font-bold text-white">کنسول مدیریت</p>
                <p className="mt-0.5 text-[10px] tracking-[0.18em] text-slate-500" dir="ltr">
                  VFARZADV DEV
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/15 bg-sky-400/[0.07] px-3 py-1.5 text-xs text-sky-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                دسترسی امن ادمین
              </span>
              <h1 className="max-w-md text-3xl font-bold leading-[1.55] text-white">
                مدیریت هوشمند محتوا و پروژه‌های VfarzadV
              </h1>
              <p className="max-w-md text-sm leading-7 text-slate-400">
                مقالات، کامپوننت‌ها، پروژه‌ها و رسانه‌ها را از یک محیط یکپارچه و حرفه‌ای مدیریت کنید.
              </p>
            </div>

            <p className="text-[11px] text-slate-600" dir="ltr">
              © 2026 VFARZADV DEV
            </p>
          </section>

          <section className="flex min-h-140 flex-col justify-center p-6 sm:p-10">
            <div className="mb-8 lg:hidden">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-sky-400/20 bg-sky-400/10">
                  <Image
                    src="/favicon/favicon-96x96.png"
                    alt=""
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className="text-sm font-bold text-white">کنسول مدیریت</span>
              </div>
            </div>

            <div className="mb-7">
              <h2 className="text-xl font-bold text-white">خوش آمدید</h2>
              <p className="mt-2 text-sm text-slate-400">
                برای ورود، اطلاعات حساب مدیر را وارد کنید.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-medium text-slate-300">
                  ایمیل ادمین
                </label>
                <div className="relative">
                  <Mail className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@vfarzadv.ir"
                    className="h-12 w-full rounded-xl border border-white/8 bg-white/2.5 pr-10 pl-4 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-sky-400/60 focus:bg-sky-400/2.5 focus:ring-4 focus:ring-sky-400/5"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-slate-300">
                  رمز عبور
                </label>
                <div className="relative">
                  <Lock className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="password"
                    required
                    dir="ltr"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-12 w-full rounded-xl border border-white/8 bg-white/2.5 pr-10 pl-4 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-sky-400/60 focus:bg-sky-400/2.5 focus:ring-4 focus:ring-sky-400/5"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-400/20 bg-red-500/8 px-4 py-3 text-xs leading-6 text-red-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-sky-400 text-sm font-bold text-slate-950 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>{loading ? "در حال بررسی..." : "ورود به داشبورد"}</span>
                <ArrowLeft className="h-4 w-4" />
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
