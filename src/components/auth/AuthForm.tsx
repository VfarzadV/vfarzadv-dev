"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, AtSign, Lock, Mail, UserRound } from "lucide-react";
import { loginUser, registerUser } from "@/actions/auth";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      if (isRegister) {
        const result = await registerUser({
          email,
          password,
          displayName,
          username,
        });

        if (result.error) {
          setError(result.error);
        } else if (result.message) {
          setSuccess(result.message);
        }
      } else {
        const result = await loginUser({ email, password });

        if (result.error) {
          setError(result.error);
        }
      }
    } catch {
      setError("خطایی رخ داد. لطفاً دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-sky-400/60 focus:ring-4 focus:ring-sky-400/5";

  return (
    <section className="iso-hero w-full max-w-md rounded-3xl border border-white/10 p-6 shadow-2xl sm:p-8">
      <div className="mb-8">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1.5 text-xs text-sky-300">
          <UserRound className="h-3.5 w-3.5" />
          VfarzadV Account
        </span>

        <h1 className="text-2xl font-bold text-white">
          {isRegister ? "ساخت حساب کاربری" : "ورود به حساب کاربری"}
        </h1>

        <p className="mt-3 text-sm leading-7 text-slate-400">
          {isRegister
            ? "حساب خود را بسازید و فضای شخصی‌تان را در VfarzadV Dev ایجاد کنید."
            : "برای دسترسی به فضای شخصی خود وارد حساب شوید."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {isRegister && (
          <>
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-300">
                نام نمایشی
              </label>
              <div className="relative">
                <UserRound className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  required
                  minLength={2}
                  maxLength={40}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="نام شما"
                  className={`${inputClass} pr-10`}
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-slate-300">
                Username
              </label>
              <div className="relative">
                <AtSign className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  required
                  dir="ltr"
                  minLength={3}
                  maxLength={24}
                  pattern="[a-zA-Z0-9_]{3,24}"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase())}
                  placeholder="your_username"
                  className={`${inputClass} pl-4 pr-10`}
                />
              </div>
              <p className="mt-2 text-[11px] text-slate-500" dir="ltr">
                3–24 characters: letters, numbers and underscore.
              </p>
            </div>
          </>
        )}

        <div>
          <label className="mb-2 block text-xs font-medium text-slate-300">
            ایمیل
          </label>
          <div className="relative">
            <Mail className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="email"
              required
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className={`${inputClass} pl-4 pr-10`}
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
              minLength={8}
              dir="ltr"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="حداقل ۸ کاراکتر"
              className={`${inputClass} pl-4 pr-10`}
            />
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-xs leading-6 text-red-300"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-xs leading-6 text-emerald-300"
          >
            {success}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="iso-button flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-sky-400 text-sm font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>
            {loading
              ? "لطفاً صبر کنید..."
              : isRegister
                ? "ایجاد حساب کاربری"
                : "ورود به حساب"}
          </span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </form>

      <div className="mt-7 border-t border-white/[0.07] pt-5 text-center text-xs text-slate-400">
        {isRegister ? (
          <>
            قبلاً حساب ساخته‌اید؟{" "}
            <Link
              href="/login"
              className="font-semibold text-sky-300 hover:text-sky-200"
            >
              وارد شوید
            </Link>
          </>
        ) : (
          <>
            هنوز حساب ندارید؟{" "}
            <Link
              href="/register"
              className="font-semibold text-sky-300 hover:text-sky-200"
            >
              ثبت‌نام کنید
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
