"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, Eye, Save, Rocket } from "lucide-react";
import { createToolVersion, publishToolVersion, restoreToolVersion } from "@/actions/tools";
import DatabaseToolRuntime from "@/components/tools/DatabaseToolRuntime";
import type { DeveloperTool, ToolVersion } from "@/types/tool";

const editorClass = "min-h-64 w-full resize-y rounded-xl border border-slate-800 bg-[#070b14] p-4 font-mono text-xs leading-6 text-sky-200 outline-none focus:border-sky-400";

export default function ToolCodeEditor({
  tool,
  latestVersion,
  versions,
  embedded = false,
}: {
  tool: DeveloperTool;
  latestVersion: ToolVersion | null;
  versions: ToolVersion[];
  embedded?: boolean;
}) {
  const [htmlCode, setHtmlCode] = useState(latestVersion?.html_code ?? '<main><h1>Hello VFarzadV</h1><p>Start building your tool.</p></main>');
  const [cssCode, setCssCode] = useState(latestVersion?.css_code ?? 'body { margin: 0; padding: 32px; font-family: sans-serif; color: #0f172a; }\nmain { max-width: 720px; margin: auto; }');
  const [jsCode, setJsCode] = useState(latestVersion?.js_code ?? 'document.querySelector("h1")?.addEventListener("click", () => {\n  document.querySelector("h1").textContent = "It works!";\n});');
  const [changelog, setChangelog] = useState("");
  const [preview, setPreview] = useState(false);
  const [savedVersionId, setSavedVersionId] = useState(latestVersion?.id ?? "");
  const [selectedVersionStatus, setSelectedVersionStatus] = useState(latestVersion?.status ?? "draft");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function saveDraft() {
    setMessage("");
    startTransition(async () => {
      const result = await createToolVersion({ toolId: tool.id, htmlCode, cssCode, jsCode, changelog });
      if (result.error || !result.versionId) {
        setMessage(result.error ?? "ذخیره انجام نشد.");
        return;
      }
      setSavedVersionId(result.versionId);
      setSelectedVersionStatus("draft");
      setMessage(`نسخه ${result.version} با موفقیت به‌صورت پیش‌نویس ذخیره شد.`);
    });
  }

  function restore(versionId: string) {
    setMessage("");
    startTransition(async () => {
      const result = await restoreToolVersion(versionId);
      if (result.error || !result.versionId) {
        setMessage(result.error ?? "بازیابی نسخه انجام نشد.");
        return;
      }
      const source = versions.find((version) => version.id === versionId);
      if (source) {
        setHtmlCode(source.html_code);
        setCssCode(source.css_code);
        setJsCode(source.js_code);
        setChangelog(`بازیابی از نسخه ${source.version}`);
      }
      setSavedVersionId(result.versionId);
      setSelectedVersionStatus("draft");
      setMessage(`نسخه ${result.version} به‌عنوان پیش‌نویس جدید بازیابی شد. برای فعال‌سازی، آن را منتشر کن.`);
    });
  }

  function publish() {
    if (!savedVersionId || selectedVersionStatus !== "draft") {
      setMessage("برای انتشار، ابتدا تغییرات را به‌عنوان یک نسخه جدید ذخیره کن.");
      return;
    }
    startTransition(async () => {
      const result = await publishToolVersion(savedVersionId);
      if (result.error) {
        setMessage(result.error);
        return;
      }
      setSelectedVersionStatus("published");
      setMessage("نسخه با موفقیت منتشر شد و اکنون نسخه فعال ابزار است.");
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {!embedded && <Link href="/admin/tools" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-white"><ArrowRight className="h-4 w-4" /></Link>}
          <div>
            <p className="text-[11px] text-sky-400">TOOL EXECUTION</p>
            <h2 className="text-lg font-bold text-white">{embedded ? "کد اجرایی و پیش‌نمایش" : tool.title}</h2>
            {!embedded && <p dir="ltr" className="mt-1 text-xs text-slate-500">{tool.slug}</p>}
            {embedded && <p className="mt-1 text-xs text-slate-500">ویرایش کد، بررسی خروجی و مدیریت نسخه‌های اجرایی</p>}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setPreview((value) => !value)} className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-700 px-4 text-xs text-slate-200"><Eye className="h-4 w-4" />{preview ? "بستن پیش‌نمایش" : "پیش‌نمایش"}</button>
          <button type="button" disabled={pending} onClick={saveDraft} className="inline-flex h-10 items-center gap-2 rounded-xl bg-sky-400 px-4 text-xs font-bold text-slate-950 disabled:opacity-50"><Save className="h-4 w-4" />ذخیره نسخه</button>
          <button type="button" disabled={pending || !savedVersionId || selectedVersionStatus !== "draft"} onClick={publish} className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-400 px-4 text-xs font-bold text-slate-950 disabled:opacity-50"><Rocket className="h-4 w-4" />انتشار نسخه ذخیره‌شده</button>
        </div>
      </div>

      {(() => { const activeVersion = versions.filter((version) => version.status === "published").sort((a, b) => b.version - a.version)[0]; return activeVersion ? <p className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3 text-xs text-emerald-200">نسخه فعال فعلی: <span dir="ltr" className="font-bold">v{activeVersion.version}</span></p> : null; })()}
      {message && <p className="rounded-xl border border-sky-400/20 bg-sky-400/5 px-4 py-3 text-sm text-sky-200">{message}</p>}
      {!versions.length && <p className="rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-xs leading-6 text-amber-200">برای این ابزار هنوز کد اختصاصی در دیتابیس ذخیره نشده است. کدهای زیر قالب شروع هستند؛ قبل از انتشار، منطق واقعی ابزار را جایگزین کن. تا آن زمان نسخه فعلی ابزار در سایت بدون تغییر باقی می‌ماند.</p>}

      <section className="rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-white">تاریخچه نسخه‌ها</h2>
          <span className="text-[10px] text-slate-500">{versions.length} نسخه</span>
        </div>
        {versions.length ? <div className="flex flex-wrap gap-2">{versions.map((version) => (
          <div key={version.id} className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-950 p-1">
          <button
            type="button"
            onClick={() => {
              setHtmlCode(version.html_code);
              setCssCode(version.css_code);
              setJsCode(version.js_code);
              setSavedVersionId(version.id);
              setSelectedVersionStatus(version.status);
              setChangelog(version.changelog);
              setMessage(`نسخه ${version.version} برای مشاهده و ویرایش بارگذاری شد.`);
            }}
            className={`rounded-xl border px-3 py-2 text-xs transition-colors ${savedVersionId === version.id ? "border-sky-400/40 bg-sky-400/10 text-sky-200" : "border-slate-700 bg-slate-950 text-slate-400 hover:text-white"}`}
          >
            v{version.version} · {version.status === "published" ? "منتشرشده" : "پیش‌نویس"}
          </button>
          <button type="button" disabled={pending} onClick={() => restore(version.id)} className="rounded-lg px-2 py-2 text-[10px] text-amber-300 hover:bg-amber-300/10 disabled:opacity-50">بازیابی</button>
          </div>
        ))}</div> : <p className="text-xs text-slate-500">هنوز نسخه‌ای ذخیره نشده است.</p>}
      </section>

      <div className="grid gap-5">
        <section className="rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-bold text-white">HTML</h2><span className="text-[10px] text-slate-500">Markup</span></div>
          <textarea spellCheck={false} dir="ltr" value={htmlCode} onChange={(event) => { setHtmlCode(event.target.value); setSavedVersionId(""); setSelectedVersionStatus("draft"); }} className={editorClass} />
        </section>
        <section className="rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-bold text-white">CSS</h2><span className="text-[10px] text-slate-500">Styles</span></div>
          <textarea spellCheck={false} dir="ltr" value={cssCode} onChange={(event) => { setCssCode(event.target.value); setSavedVersionId(""); setSelectedVersionStatus("draft"); }} className={editorClass} />
        </section>
        <section className="rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-bold text-white">JavaScript</h2><span className="text-[10px] text-slate-500">Logic</span></div>
          <textarea spellCheck={false} dir="ltr" value={jsCode} onChange={(event) => { setJsCode(event.target.value); setSavedVersionId(""); setSelectedVersionStatus("draft"); }} className={editorClass} />
        </section>
      </div>

      {preview && <DatabaseToolRuntime title={tool.title} htmlCode={htmlCode} cssCode={cssCode} jsCode={jsCode} />}
      <p className="text-xs leading-6 text-slate-500">کدها در Supabase ذخیره می‌شوند. اجرای پیش‌نمایش در iframe بدون دسترسی به کوکی‌ها و محیط اصلی سایت انجام می‌شود. در نسخه اول، اتصال شبکه و بارگذاری کتابخانه خارجی مسدود است.</p>
    </div>
  );
}
