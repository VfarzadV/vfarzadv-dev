"use client";

import { useMemo } from "react";

type ToolRuntimeProps = {
  htmlCode: string;
  cssCode: string;
  jsCode: string;
  title: string;
};

function buildDocument(htmlCode: string, cssCode: string, jsCode: string) {
  const safeCss = cssCode.replace(/<\/style/gi, "<\\/style");
  const safeJs = jsCode.replace(/<\/script/gi, "<\\/script");
  const policy = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; frame-src data: blob:; form-action 'none'; base-uri 'none'; object-src 'none'";

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<style>${safeCss}</style>
</head>
<body>
${htmlCode}
<script>${safeJs}</script>
</body>
</html>`;
}

export default function DatabaseToolRuntime({ htmlCode, cssCode, jsCode, title }: ToolRuntimeProps) {
  const srcDoc = useMemo(
    () => buildDocument(htmlCode, cssCode, jsCode),
    [htmlCode, cssCode, jsCode],
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
      <div className="border-b border-slate-800 px-4 py-3 text-xs text-slate-400">محیط اجرای ایزوله · {title}</div>
      <iframe
        title={`اجرای ابزار ${title}`}
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        srcDoc={srcDoc}
        className="min-h-[560px] w-full bg-white"
      />
    </div>
  );
}
