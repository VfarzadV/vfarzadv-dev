"use client";

import { useMemo, useState } from "react";
import { Copy, Check, RefreshCw, Play } from "lucide-react";

function capitalize(str: string): string {
  if (!str) return "Root";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function inferTypeScript(value: unknown, interfaceName = "RootObject"): string {
  const interfaces: string[] = [];

  function resolveType(val: unknown, keyName: string): string {
    if (val === null) return "null";
    if (typeof val === "string") return "string";
    if (typeof val === "number") return "number";
    if (typeof val === "boolean") return "boolean";

    if (Array.isArray(val)) {
      if (val.length === 0) return "unknown[]";
      const itemTypes = Array.from(
        new Set(
          val.map((item) => resolveType(item, `${capitalize(keyName)}Item`)),
        ),
      );
      if (itemTypes.length === 1) {
        return `${itemTypes[0]}[]`;
      }
      return `(${itemTypes.join(" | ")})[]`;
    }

    if (typeof val === "object") {
      const subName = `${capitalize(keyName)}Object`;
      const entries = Object.entries(val as Record<string, unknown>);
      const lines = entries.map(([k, v]) => {
        const propType = resolveType(v, k);
        return `  ${k}: ${propType};`;
      });
      interfaces.push(`export interface ${subName} {\n${lines.join("\n")}\n}`);
      return subName;
    }

    return "unknown";
  }

  const rootResult = resolveType(value, interfaceName);
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    const entries = Object.entries(value as Record<string, unknown>);
    const lines = entries.map(([k, v]) => `  ${k}: ${resolveType(v, k)};`);
    interfaces.push(
      `export interface ${capitalize(interfaceName)} {\n${lines.join("\n")}\n}`,
    );
    return interfaces.join("\n\n");
  }

  return `${interfaces.join("\n\n")}\n\nexport type ${capitalize(
    interfaceName,
  )} = ${rootResult};`;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 text-xs text-slate-200 transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>کپی شد</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-sky-400" />
          <span>کپی خروجی</span>
        </>
      )}
    </button>
  );
}

function JsonToTsTool() {
  const [rawJson, setRawJson] = useState(
    JSON.stringify(
      {
        id: 1,
        developer: "Farzad Vatandoust",
        active: true,
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        stats: { posts: 24, rating: 4.9 },
      },
      null,
      2,
    ),
  );
  const [rootName, setRootName] = useState("ApiResponse");

  const { formattedJson, tsOutput, parseError } = useMemo(() => {
    try {
      const parsed = JSON.parse(rawJson);
      return {
        formattedJson: JSON.stringify(parsed, null, 2),
        tsOutput: inferTypeScript(parsed, rootName || "RootObject"),
        parseError: null,
      };
    } catch {
      return {
        formattedJson: rawJson,
        tsOutput: "",
        parseError: "ساختار JSON معتبر نیست.",
      };
    }
  }, [rawJson, rootName]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-bold text-white">ورودی JSON</span>
          <div className="flex items-center gap-2">
            <input
              type="text"
              dir="ltr"
              value={rootName}
              onChange={(e) => setRootName(e.target.value)}
              placeholder="Interface Name"
              className="w-36 rounded-lg bg-slate-950 border border-slate-800 px-2.5 py-1 text-xs font-mono text-sky-300"
            />
            <button
              type="button"
              onClick={() => setRawJson(formattedJson)}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-800 hover:bg-slate-700 px-2.5 py-1 text-xs text-slate-200 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3 text-sky-400" />
              <span>فرمت</span>
            </button>
          </div>
        </div>

        <textarea
          rows={15}
          dir="ltr"
          value={rawJson}
          onChange={(e) => setRawJson(e.target.value)}
          className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none p-4 text-xs font-mono text-slate-200"
        />

        {parseError && (
          <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-3.5 py-2">
            {parseError}
          </p>
        )}
      </div>

      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-white">خروجی TypeScript</span>
          {tsOutput && <CopyButton text={tsOutput} />}
        </div>

        <pre
          dir="ltr"
          className="min-h-[348px] rounded-xl bg-slate-950 border border-slate-800 p-4 text-xs font-mono text-sky-300 overflow-x-auto"
        >
          {tsOutput || "// منتظر JSON معتبر..."}
        </pre>
      </div>
    </div>
  );
}

function GlassShadowTool() {
  const [blur, setBlur] = useState(16);
  const [opacity, setOpacity] = useState(75);
  const [shadowBlur, setShadowBlur] = useState(32);

  const tailwindClasses = `rounded-2xl bg-slate-900/${Math.min(
    95,
    Math.max(20, Math.round(opacity / 5) * 5),
  )} backdrop-blur-md border border-sky-400/25 shadow-2xl`;

  const inlineStyle = {
    backdropFilter: `blur(${blur}px)`,
    backgroundColor: `rgba(15, 23, 42, ${(opacity / 100).toFixed(2)})`,
    boxShadow: `0 20px ${shadowBlur}px -10px rgba(56, 189, 248, 0.25)`,
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-6">
        <h2 className="text-base font-bold text-white">تنظیمات سطح و سایه</h2>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <span>میزان Blur پس‌زمینه</span>
            <span dir="ltr">{blur}px</span>
          </div>
          <input
            type="range"
            min={4}
            max={40}
            value={blur}
            onChange={(e) => setBlur(Number(e.target.value))}
            className="w-full accent-sky-400"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <span>شفافیت پس‌زمینه</span>
            <span dir="ltr">{opacity}%</span>
          </div>
          <input
            type="range"
            min={20}
            max={95}
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="w-full accent-sky-400"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <span>گسترش سایه</span>
            <span dir="ltr">{shadowBlur}px</span>
          </div>
          <input
            type="range"
            min={10}
            max={64}
            value={shadowBlur}
            onChange={(e) => setShadowBlur(Number(e.target.value))}
            className="w-full accent-sky-400"
          />
        </div>

        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              کلاس‌های پیشنهادی Tailwind
            </span>
            <CopyButton text={tailwindClasses} />
          </div>
          <div
            dir="ltr"
            className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-xs font-mono text-sky-300 break-all"
          >
            {tailwindClasses}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-sky-500/20 via-slate-900 to-indigo-600/20 border border-slate-800 p-8 flex items-center justify-center min-h-[340px]">
        <div
          style={inlineStyle}
          className="w-full max-w-sm rounded-2xl border border-sky-400/25 p-6 space-y-3"
        >
          <span className="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-sky-400/15 text-sky-300">
            Live Preview
          </span>
          <h3 className="text-lg font-bold text-white">VfarzadV Surface</h3>
          <p className="text-xs text-slate-300 leading-6">
            پیش‌نمایش زنده افکت شیشه‌ای و سایه روی پس‌زمینه گرادیانی تیره.
          </p>
        </div>
      </div>
    </div>
  );
}

function MetaOgTool() {
  const [title, setTitle] = useState(
    "VfarzadV Dev | پلتفرم فنی فرزاد وطن‌دوست",
  );
  const [description, setDescription] = useState(
    "مقالات فنی، ابزارهای برنامه‌نویسی و کتابخانه کامپوننت‌های Next.js و Tailwind CSS.",
  );
  const [url, setUrl] = useState("https://dev.vfarzadv.ir/journal");

  const metaSnippet = `<title>${title}</title>\n<meta name="description" content="${description}" />\n<meta property="og:title" content="${title}" />\n<meta property="og:description" content="${description}" />\n<meta property="og:url" content="${url}" />`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <div>
          <label className="block text-xs text-slate-300 mb-1.5">
            عنوان صفحه
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-300 mb-1.5">
            توضیحات متا
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-300 mb-1.5">
            آدرس canonical
          </label>
          <input
            type="text"
            dir="ltr"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-xs font-mono text-white"
          />
        </div>
      </div>

      <div className="space-y-5">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <p className="text-[11px] text-slate-400">
            پیش‌نمایش کارت اشتراک‌گذاری
          </p>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1.5">
            <p
              dir="ltr"
              className="text-[11px] font-mono text-sky-400 truncate"
            >
              {url}
            </p>
            <h3 className="text-sm font-bold text-white">{title}</h3>
            <p className="text-xs text-slate-400 leading-6">{description}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white">تگ‌های HTML</span>
            <CopyButton text={metaSnippet} />
          </div>
          <pre
            dir="ltr"
            className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-xs font-mono text-slate-300 overflow-x-auto"
          >
            {metaSnippet}
          </pre>
        </div>
      </div>
    </div>
  );
}

function CodePlaygroundTool() {
  const [html, setHtml] = useState(
    `<div class="box">\n  <h2>Hello VfarzadV Dev</h2>\n  <p id="msg">Click the button below</p>\n  <button id="btn">Run Action</button>\n</div>`,
  );
  const [css, setCss] = useState(
    `body { background: #020617; color: #f8fafc; font-family: sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; }\n.box { background: #0f172a; border: 1px solid #1e293b; padding: 24px; border-radius: 16px; text-align: center; }\nbutton { background: #38bdf8; color: #020617; border: 0; padding: 10px 16px; border-radius: 10px; font-weight: bold; cursor: pointer; }`,
  );
  const [js, setJs] = useState(
    `document.getElementById("btn")?.addEventListener("click", () => {\n  const el = document.getElementById("msg");\n  if (el) el.textContent = "Executed cleanly!";\n});`,
  );
  const [srcDoc, setSrcDoc] = useState("");

  function runCode() {
    const doc = `<!doctype html><html><head><style>${css}</style></head><body>${html}<script>${js}</script></body></html>`;
    setSrcDoc(doc);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-white">
            کدهای HTML / CSS / JS
          </span>
          <button
            type="button"
            onClick={runCode}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-3.5 py-1.5 text-xs cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>اجرا</span>
          </button>
        </div>

        <div>
          <label className="block text-xs text-slate-400 mb-1">HTML</label>
          <textarea
            rows={4}
            dir="ltr"
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-slate-200"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-400 mb-1">CSS</label>
          <textarea
            rows={4}
            dir="ltr"
            value={css}
            onChange={(e) => setCss(e.target.value)}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-slate-200"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-400 mb-1">
            JavaScript
          </label>
          <textarea
            rows={4}
            dir="ltr"
            value={js}
            onChange={(e) => setJs(e.target.value)}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-slate-200"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col min-h-[420px]">
        <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 text-xs text-slate-400">
          خروجی زنده (Sandboxed Preview)
        </div>
        <iframe
          title="Playground Preview"
          sandbox="allow-scripts"
          srcDoc={
            srcDoc ||
            `<!doctype html><html><head><style>${css}</style></head><body>${html}<script>${js}</script></body></html>`
          }
          className="w-full flex-1 bg-slate-950"
        />
      </div>
    </div>
  );
}

export default function ToolWorkspace({ slug }: { slug: string }) {
  if (slug === "json-to-typescript") return <JsonToTsTool />;
  if (slug === "glass-shadow-generator") return <GlassShadowTool />;
  if (slug === "meta-og-preview") return <MetaOgTool />;
  if (slug === "code-playground") return <CodePlaygroundTool />;
  return null;
}
