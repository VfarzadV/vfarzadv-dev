"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { ArrowRight, Eye, Save } from "lucide-react";
import { createTool, updateTool, type ToolInput } from "@/actions/tools";
import DatabaseToolRuntime from "@/components/tools/DatabaseToolRuntime";
import type { DeveloperTool } from "@/types/tool";

const fieldClass = "w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-sky-400";
const codeClass = "min-h-48 w-full resize-y rounded-xl border border-slate-800 bg-[#070b14] p-4 font-mono text-xs leading-6 text-sky-200 outline-none focus:border-sky-400";

export default function ToolForm({ initialData }: { initialData?: DeveloperTool | null }) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [subtitle, setSubtitle] = useState(initialData?.subtitle ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [badge, setBadge] = useState(initialData?.badge ?? "");
  const [status, setStatus] = useState<ToolInput["status"]>(initialData?.status ?? "draft");
  const [sortOrder, setSortOrder] = useState(initialData?.sort_order ?? 0);
  const [htmlCode, setHtmlCode] = useState('<main class="tool"><h1>ابزار من</h1><input id="value" placeholder="مقدار را وارد کن"><button id="run">اجرا</button><pre id="output"></pre></main>');
  const [cssCode, setCssCode] = useState('body { margin: 0; padding: 24px; font-family: sans-serif; color: #0f172a; }\n.tool { max-width: 680px; margin: auto; display: grid; gap: 12px; }\ninput, button { padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; }');
  const [jsCode, setJsCode] = useState('document.querySelector("#run")?.addEventListener("click", () => {\n  const value = document.querySelector("#value").value;\n  document.querySelector("#output").textContent = value || "سلام!";\n});');
  const [changelog, setChangelog] = useState("نسخه اولیه");
  const [preview, setPreview] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      const payload: ToolInput = {
        title, slug, subtitle, description, badge,
        tool_key: initialData ? (initialData.tool_key as ToolInput["tool_key"]) : "database-tool",
        status, sort_order: sortOrder,
        ...(initialData ? {} : { html_code: htmlCode, css_code: cssCode, js_code: jsCode, changelog }),
      };
      const result = initialData
        ? await updateTool(initialData.id, payload)
        : await createTool(payload);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/admin/tools" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-white"><ArrowRight className="h-4 w-4" /></Link>
          <div><h1 className="text-xl font-bold text-white">{initialData ? "ویرایش اطلاعات ابزار" : "افزودن ابزار جدید"}</h1><p className="mt-1 text-xs text-slate-500">اطلاعات و کد اجرایی را همین‌جا وارد و پیش‌نمایش کن.</p></div>
        </div>
        <button disabled={pending} className="inline-flex h-10 items-center gap-2 rounded-xl bg-linear-to-r from-sky-400 to-indigo-500 px-5 text-sm font-bold text-slate-950 disabled:opacity-50"><Save className="h-4 w-4" />{pending ? "در حال ذخیره..." : initialData ? "ذخیره اطلاعات ابزار" : "ذخیره ابزار و کد"}</button>
      </div>
      {error && <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</div>}

      <section className="space-y-4 rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
        <h2 className="text-sm font-bold text-white">اطلاعات ابزار</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-xs text-slate-300">عنوان ابزار<input required minLength={2} value={title} onChange={(event) => setTitle(event.target.value)} className={fieldClass} /></label>
          <label className="space-y-2 text-xs text-slate-300">Slug<input required dir="ltr" value={slug} onChange={(event) => setSlug(event.target.value)} placeholder="my-tool" className={fieldClass} /></label>
          <label className="space-y-2 text-xs text-slate-300">عنوان فرعی<input dir="ltr" value={subtitle} onChange={(event) => setSubtitle(event.target.value)} className={fieldClass} /></label>
          <label className="space-y-2 text-xs text-slate-300">Badge<input required value={badge} onChange={(event) => setBadge(event.target.value)} placeholder="CSS" className={fieldClass} /></label>
          <label className="space-y-2 text-xs text-slate-300 sm:col-span-2">توضیحات<textarea required rows={3} value={description} onChange={(event) => setDescription(event.target.value)} className={fieldClass} /></label>
        </div>
      </section>

      {!initialData && <section className="space-y-5 rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-sm font-bold text-white">ماژول اجرایی ابزار</h2><p className="mt-1 text-xs text-slate-500">کدهای این ابزار مستقل از سایر ابزارها ذخیره می‌شوند.</p></div><button type="button" onClick={() => setPreview((value) => !value)} className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-700 px-3 text-xs text-slate-200"><Eye className="h-4 w-4" />{preview ? "بستن پیش‌نمایش" : "نمایش پیش‌نمایش"}</button></div>
        <div className="grid gap-4">
          <label className="space-y-2 text-xs text-slate-300"><span className="font-bold text-white">HTML</span><textarea required spellCheck={false} dir="ltr" value={htmlCode} onChange={(event) => setHtmlCode(event.target.value)} className={codeClass} /></label>
          <label className="space-y-2 text-xs text-slate-300"><span className="font-bold text-white">CSS</span><textarea required spellCheck={false} dir="ltr" value={cssCode} onChange={(event) => setCssCode(event.target.value)} className={codeClass} /></label>
          <label className="space-y-2 text-xs text-slate-300"><span className="font-bold text-white">JavaScript</span><textarea required spellCheck={false} dir="ltr" value={jsCode} onChange={(event) => setJsCode(event.target.value)} className={codeClass} /></label>
          <label className="space-y-2 text-xs text-slate-300">یادداشت نسخه<textarea rows={2} value={changelog} onChange={(event) => setChangelog(event.target.value)} className={fieldClass} /></label>
        </div>
        {preview && <div className="space-y-2"><h3 className="text-xs font-bold text-white">پیش‌نمایش زنده</h3><DatabaseToolRuntime title={title || "پیش‌نمایش ابزار"} htmlCode={htmlCode} cssCode={cssCode} jsCode={jsCode} /></div>}
      </section>}

      <aside className="grid gap-4 rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5 sm:grid-cols-2">
        <label className="block space-y-2 text-xs text-slate-300">وضعیت انتشار<select value={status} onChange={(event) => setStatus(event.target.value as ToolInput["status"])} className={fieldClass}><option value="draft">پیش‌نویس</option><option value="published">منتشرشده</option></select></label>
        <label className="block space-y-2 text-xs text-slate-300">ترتیب نمایش<input type="number" min={0} value={sortOrder} onChange={(event) => setSortOrder(Number(event.target.value))} className={fieldClass} /></label>
      </aside>
    </form>
  );
}
