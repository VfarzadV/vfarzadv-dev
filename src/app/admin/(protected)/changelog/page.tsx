"use client";

import { useEffect, useState, useTransition } from "react";
import { Plus, Trash2, History } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { createChangelog, deleteChangelog } from "@/actions/changelog";
import type { ChangelogItem, ChangeType } from "@/types/database";

export default function AdminChangelogPage() {
  const [items, setItems] = useState<ChangelogItem[]>([]);
  const [version, setVersion] = useState("v1.0.0");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [changeType, setChangeType] = useState<ChangeType>("feature");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function loadChangelogs() {
    const supabase = createClient();
    const { data } = await supabase
      .from("changelogs")
      .select("*")
      .order("released_at", { ascending: false });

    if (data) setItems(data);
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialChangelogs() {
      const supabase = createClient();
      const { data } = await supabase
        .from("changelogs")
        .select("*")
        .order("released_at", { ascending: false });

      if (!cancelled && data) setItems(data);
    }

    void loadInitialChangelogs();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);

    startTransition(async () => {
      const res = await createChangelog({
        version,
        title,
        description,
        change_type: changeType,
      });

      if (res.error) {
        setError(res.error);
      } else {
        setMessage("آیتم جدید در Changelog ثبت شد.");
        setTitle("");
        setDescription("");
        await loadChangelogs();
      }
    });
  }

  function handleDelete(id: string) {
    setMessage(null);
    setError(null);

    startTransition(async () => {
      const res = await deleteChangelog(id);
      if (res.error) {
        setError(res.error);
      } else {
        setMessage("آیتم حذف شد.");
        await loadChangelogs();
      }
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">مدیریت Changelog</h1>
        <p className="text-sm text-slate-400 mt-1">
          ثبت نسخه‌ها و تغییرات جدید پلتفرم VfarzadV Dev
        </p>
      </div>

      {message && (
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-sm text-emerald-400">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <History className="w-5 h-5 text-sky-400" />
          <h2 className="text-base font-semibold text-white">ثبت تغییر جدید</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            required
            dir="ltr"
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            placeholder="v1.1.0"
            className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
          />
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="عنوان تغییر"
            className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
          />
          <select
            value={changeType}
            onChange={(e) => setChangeType(e.target.value as ChangeType)}
            className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
          >
            <option value="feature">قابلیت جدید (Feature)</option>
            <option value="improvement">بهبود (Improvement)</option>
            <option value="fix">رفع باگ (Fix)</option>
            <option value="content">محتوای جدید (Content)</option>
          </select>
        </div>

        <textarea
          rows={3}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="شرح دقیق تغییرات..."
          className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
        />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-5 py-2.5 text-sm hover:opacity-95 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>انتشار در Changelog</span>
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-5 flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span
                  dir="ltr"
                  className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-sky-400/10 text-sky-300 border border-sky-400/20"
                >
                  {item.version}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-400">
                  {item.change_type}
                </span>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
              </div>
              <p className="text-xs text-slate-400 leading-6">
                {item.description}
              </p>
            </div>

            <button
              type="button"
              disabled={isPending}
              onClick={() => handleDelete(item.id)}
              className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
