"use client";

import { useMemo, useState } from "react";
import { Copy, Check, RefreshCw, Play } from "lucide-react";
import ExtendedToolWorkspace from "@/components/tools/ExtendedToolWorkspace";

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
      <div className="iso-surface rounded-2xl p-5 space-y-4">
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
          className="min-h-87 rounded-xl bg-slate-950 border border-slate-800 p-4 text-xs font-mono text-sky-300 overflow-x-auto"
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

      <div className="rounded-2xl bg-linear-to-br from-sky-500/20 via-slate-900 to-indigo-600/20 border border-slate-800 p-8 flex items-center justify-center min-h-85">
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

function CssLayoutBuilderTool() {
  const [layout, setLayout] = useState<"grid" | "flex">("grid");
  const [columns, setColumns] = useState(3);
  const [gap, setGap] = useState(16);
  const [justifyContent, setJustifyContent] = useState("center");
  const [justifyItems, setJustifyItems] = useState("stretch");
  const [alignItems, setAlignItems] = useState("stretch");
  const [flexDirection, setFlexDirection] = useState<"row" | "column">("row");

  const cssOutput =
    layout === "grid"
      ? `display: grid;\ngrid-template-columns: repeat(${columns}, minmax(0, 1fr));\ngap: ${gap}px;\njustify-items: ${justifyItems};\nalign-items: ${alignItems};`
      : `display: flex;\nflex-direction: ${flexDirection};\nflex-wrap: wrap;\ngap: ${gap}px;\njustify-content: ${justifyContent};\nalign-items: ${alignItems};`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-5">
          <h2 className="text-base font-bold text-white">تنظیمات چیدمان</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-xs text-slate-300">
              <span className="block">نوع چیدمان</span>
              <select
                value={layout}
                onChange={(event) =>
                  setLayout(event.target.value as "grid" | "flex")
                }
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
              >
                <option value="grid">CSS Grid</option>
                <option value="flex">Flexbox</option>
              </select>
            </label>

            {layout === "grid" ? (
              <label className="space-y-2 text-xs text-slate-300">
                <span className="block">تعداد ستون‌ها: {columns}</span>
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={columns}
                  onChange={(event) => setColumns(Number(event.target.value))}
                  className="w-full accent-sky-400"
                />
              </label>
            ) : (
              <label className="space-y-2 text-xs text-slate-300">
                <span className="block">جهت آیتم‌ها</span>
                <select
                  value={flexDirection}
                  onChange={(event) =>
                    setFlexDirection(event.target.value as "row" | "column")
                  }
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                >
                  <option value="row">ردیفی</option>
                  <option value="column">ستونی</option>
                </select>
              </label>
            )}

            <label className="space-y-2 text-xs text-slate-300">
              <span className="block">فاصلهٔ آیتم‌ها: {gap}px</span>
              <input
                type="range"
                min={0}
                max={48}
                value={gap}
                onChange={(event) => setGap(Number(event.target.value))}
                className="w-full accent-sky-400"
              />
            </label>

            {layout === "grid" ? (
              <label className="space-y-2 text-xs text-slate-300">
                <span className="block">تراز افقی آیتم‌ها</span>
                <select
                  value={justifyItems}
                  onChange={(event) => setJustifyItems(event.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                >
                  <option value="stretch">کشیده</option>
                  <option value="start">ابتدا</option>
                  <option value="center">وسط</option>
                  <option value="end">انتها</option>
                </select>
              </label>
            ) : (
              <label className="space-y-2 text-xs text-slate-300">
                <span className="block">تراز افقی محتوا</span>
                <select
                  value={justifyContent}
                  onChange={(event) => setJustifyContent(event.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                >
                  <option value="flex-start">ابتدا</option>
                  <option value="center">وسط</option>
                  <option value="flex-end">انتها</option>
                  <option value="space-between">با فاصلهٔ مساوی</option>
                </select>
              </label>
            )}

            <label className="space-y-2 text-xs text-slate-300">
              <span className="block">تراز عمودی</span>
              <select
                value={alignItems}
                onChange={(event) => setAlignItems(event.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
              >
                <option value="stretch">کشیده</option>
                <option value="flex-start">ابتدا</option>
                <option value="center">وسط</option>
                <option value="flex-end">انتها</option>
              </select>
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4">
          <h2 className="text-base font-bold text-white">پیش‌نمایش زنده</h2>
          <div
            dir="ltr"
            style={{
              display: layout,
              gridTemplateColumns:
                layout === "grid"
                  ? `repeat(${columns}, minmax(0, 1fr))`
                  : undefined,
              flexDirection: layout === "flex" ? flexDirection : undefined,
              flexWrap: "wrap",
              justifyContent: layout === "flex" ? justifyContent : undefined,
              justifyItems: layout === "grid" ? justifyItems : undefined,
              alignItems,
              gap: `${gap}px`,
            }}
            className="min-h-56 rounded-xl border border-slate-800 bg-slate-950 p-4"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="flex min-h-16 min-w-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 px-3 text-sm font-medium text-sky-200"
              >
                Item {index + 1}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-white">CSS خروجی</h2>
          <CopyButton text={cssOutput} />
        </div>
        <pre
          dir="ltr"
          className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm font-mono text-sky-300"
        >
          {cssOutput}
        </pre>
      </section>
    </div>
  );
}

function CssGradientGeneratorTool() {
  const [startColor, setStartColor] = useState("#38bdf8");
  const [endColor, setEndColor] = useState("#6366f1");
  const [angle, setAngle] = useState(135);
  const gradient = `linear-gradient(${angle}deg, ${startColor}, ${endColor})`;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-6">
        <h2 className="text-base font-bold text-white">تنظیمات گرادیان</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 p-3 text-sm text-slate-200">
            <span>رنگ اول</span>
            <input
              type="color"
              value={startColor}
              onChange={(event) => setStartColor(event.target.value)}
              className="h-10 w-14 cursor-pointer rounded border-0 bg-transparent"
            />
          </label>
          <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 p-3 text-sm text-slate-200">
            <span>رنگ دوم</span>
            <input
              type="color"
              value={endColor}
              onChange={(event) => setEndColor(event.target.value)}
              className="h-10 w-14 cursor-pointer rounded border-0 bg-transparent"
            />
          </label>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <label htmlFor="gradient-angle">زاویه</label>
            <span dir="ltr">{angle}deg</span>
          </div>
          <input
            id="gradient-angle"
            type="range"
            min={0}
            max={360}
            value={angle}
            onChange={(event) => setAngle(Number(event.target.value))}
            className="w-full accent-sky-400"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4">
        <h2 className="text-base font-bold text-white">پیش‌نمایش</h2>
        <div
          role="img"
          aria-label="پیش‌نمایش گرادیان"
          style={{ background: gradient }}
          className="min-h-52 rounded-xl border border-white/10"
        />
        <div className="flex items-center justify-between gap-3">
          <pre
            dir="ltr"
            className="min-w-0 flex-1 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs font-mono text-sky-300"
          >
            background: {gradient};
          </pre>
          <CopyButton text={`background: ${gradient};`} />
        </div>
      </section>
    </div>
  );
}

function getRelativeLuminance(hex: string): number {
  const channels = [1, 3, 5].map((offset) => {
    const channel = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function ColorContrastCheckerTool() {
  const [textColor, setTextColor] = useState("#ffffff");
  const [backgroundColor, setBackgroundColor] = useState("#0f172a");
  const textLuminance = getRelativeLuminance(textColor);
  const backgroundLuminance = getRelativeLuminance(backgroundColor);
  const contrastRatio =
    (Math.max(textLuminance, backgroundLuminance) + 0.05) /
    (Math.min(textLuminance, backgroundLuminance) + 0.05);
  const normalTextPasses = contrastRatio >= 4.5;
  const cssOutput = `color: ${textColor};\nbackground-color: ${backgroundColor};`;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-5">
        <h2 className="text-base font-bold text-white">رنگ‌های متن و پس‌زمینه</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 p-3 text-sm text-slate-200">
            <span>رنگ متن</span>
            <input
              type="color"
              value={textColor}
              onChange={(event) => setTextColor(event.target.value)}
              className="h-10 w-14 cursor-pointer rounded border-0 bg-transparent"
            />
          </label>
          <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 p-3 text-sm text-slate-200">
            <span>رنگ پس‌زمینه</span>
            <input
              type="color"
              value={backgroundColor}
              onChange={(event) => setBackgroundColor(event.target.value)}
              className="h-10 w-14 cursor-pointer rounded border-0 bg-transparent"
            />
          </label>
        </div>
        <div className="rounded-xl border border-slate-800 p-6 text-center">
          <p
            style={{ color: textColor, backgroundColor }}
            className="rounded-lg p-6 text-lg font-semibold"
          >
            نمونهٔ متن برای بررسی خوانایی
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-5">
        <div>
          <p className="text-xs text-slate-400">نسبت کنتراست</p>
          <p dir="ltr" className="mt-1 text-4xl font-extrabold text-white">
            {contrastRatio.toFixed(2)}:1
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <p className={normalTextPasses ? "text-emerald-400" : "text-red-400"}>
            متن معمولی AA (حداقل 4.5:1): {normalTextPasses ? "قبول" : "رد"}
          </p>
          <p
            className={
              contrastRatio >= 3 ? "text-emerald-400" : "text-red-400"
            }
          >
            متن بزرگ AA (حداقل 3:1): {contrastRatio >= 3 ? "قبول" : "رد"}
          </p>
          <p
            className={
              contrastRatio >= 7 ? "text-emerald-400" : "text-red-400"
            }
          >
            متن معمولی AAA (حداقل 7:1): {contrastRatio >= 7 ? "قبول" : "رد"}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <pre
            dir="ltr"
            className="min-w-0 flex-1 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs font-mono text-sky-300"
          >
            {cssOutput}
          </pre>
          <CopyButton text={cssOutput} />
        </div>
      </section>
    </div>
  );
}

function CssClampGeneratorTool() {
  const [minSize, setMinSize] = useState(16);
  const [maxSize, setMaxSize] = useState(48);
  const [minViewport, setMinViewport] = useState(360);
  const [maxViewport, setMaxViewport] = useState(1440);
  const validRange =
    minSize >= 0 &&
    maxSize >= minSize &&
    minViewport > 0 &&
    maxViewport > minViewport;
  const slope = validRange
    ? ((maxSize - minSize) / (maxViewport - minViewport)) * 100
    : 0;
  const intercept = minSize - (slope * minViewport) / 100;
  const clampValue = validRange
    ? `clamp(${minSize}px, calc(${intercept.toFixed(2)}px + ${slope.toFixed(3)}vw), ${maxSize}px)`
    : "";

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-5">
        <h2 className="text-base font-bold text-white">محدودهٔ اندازه</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-xs text-slate-300">
            <span className="block">اندازهٔ حداقل (px)</span>
            <input
              type="number"
              min={0}
              value={minSize}
              onChange={(event) => setMinSize(Number(event.target.value))}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
            />
          </label>
          <label className="space-y-2 text-xs text-slate-300">
            <span className="block">اندازهٔ حداکثر (px)</span>
            <input
              type="number"
              min={0}
              value={maxSize}
              onChange={(event) => setMaxSize(Number(event.target.value))}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
            />
          </label>
          <label className="space-y-2 text-xs text-slate-300">
            <span className="block">عرض صفحهٔ حداقل (px)</span>
            <input
              type="number"
              min={1}
              value={minViewport}
              onChange={(event) => setMinViewport(Number(event.target.value))}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
            />
          </label>
          <label className="space-y-2 text-xs text-slate-300">
            <span className="block">عرض صفحهٔ حداکثر (px)</span>
            <input
              type="number"
              min={1}
              value={maxViewport}
              onChange={(event) => setMaxViewport(Number(event.target.value))}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
            />
          </label>
        </div>
        {!validRange && (
          <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-3.5 py-2 text-xs text-red-400">
            اندازهٔ حداکثر باید از حداقل کمتر نباشد و عرض صفحهٔ حداکثر باید
            بزرگ‌تر از حداقل باشد.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-5">
        <h2 className="text-base font-bold text-white">پیش‌نمایش واکنش‌گرا</h2>
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
          <p
            style={validRange ? { fontSize: clampValue } : undefined}
            className="wrap-break-word font-bold text-sky-300"
          >
            متن واکنش‌گرا با clamp()
          </p>
        </div>
        {validRange && (
          <div className="flex items-center justify-between gap-3">
            <pre
              dir="ltr"
              className="min-w-0 flex-1 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs font-mono text-sky-300"
            >
              font-size: {clampValue};
            </pre>
            <CopyButton text={`font-size: ${clampValue};`} />
          </div>
        )}
      </section>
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
    <div className="grid grid-cols-1 gap-6">
      <div className="min-w-0 rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-white">
            کدهای HTML / CSS / JS
          </span>
          <button
            type="button"
            onClick={runCode}
            className="inline-flex items-center gap-1.5 rounded-xl bg-linear-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-3.5 py-1.5 text-xs cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>اجرا</span>
          </button>
        </div>

        <div className="min-w-0">
          <label className="block text-xs text-slate-400 mb-1">HTML</label>
          <textarea
            rows={8}
            dir="ltr"
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            className="w-full resize-y rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-slate-200"
          />
        </div>

        <div className="min-w-0">
          <label className="block text-xs text-slate-400 mb-1">CSS</label>
          <textarea
            rows={8}
            dir="ltr"
            value={css}
            onChange={(e) => setCss(e.target.value)}
            className="w-full resize-y rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-slate-200"
          />
        </div>

        <div className="min-w-0">
          <label className="block text-xs text-slate-400 mb-1">
            JavaScript
          </label>
          <textarea
            rows={8}
            dir="ltr"
            value={js}
            onChange={(e) => setJs(e.target.value)}
            className="w-full resize-y rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-slate-200"
          />
        </div>
      </div>

      <div className="min-w-0 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col min-h-130">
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

export default function ToolWorkspace({ slug, toolSlug }: { slug: string; toolSlug?: string }) {
  let tool = null;
  if (slug === "json-to-typescript") tool = <JsonToTsTool />;
  if (slug === "glass-shadow-generator") tool = <GlassShadowTool />;
  if (slug === "meta-og-preview") tool = <MetaOgTool />;
  if (slug === "code-playground") tool = <CodePlaygroundTool />;
  if (slug === "css-layout-builder") tool = <CssLayoutBuilderTool />;
  if (slug === "css-gradient-generator") tool = <CssGradientGeneratorTool />;
  if (slug === "color-contrast-checker") tool = <ColorContrastCheckerTool />;
  if (slug === "css-clamp-generator") tool = <CssClampGeneratorTool />;

  if (slug === "developer-utilities" && toolSlug) tool = <ExtendedToolWorkspace slug={toolSlug} />;

  return <div className="tool-workspace">{tool}</div>;
}
