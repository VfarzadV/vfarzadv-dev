"use client";

import { useEffect, useRef, useState } from "react";

interface ComponentCodePreviewProps {
  code: string;
  title: string;
  description: string;
}

function toBase64(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

function getPreviewStyles() {
  const stylesheets: string[] = [];
  const inlineStyles: string[] = [];

  for (const sheet of Array.from(document.styleSheets)) {
    if (sheet.href) {
      try {
        if (new URL(sheet.href).origin === window.location.origin) {
          stylesheets.push(sheet.href);
        }
      } catch {
        // Ignore invalid or inaccessible stylesheet URLs.
      }
      continue;
    }

    try {
      inlineStyles.push(
        Array.from(sheet.cssRules, (rule) => rule.cssText).join("\n"),
      );
    } catch {
      // Some browser-managed stylesheets do not expose their rules.
    }
  }

  return { stylesheets, inlineStyles };
}

function createPreviewDocument(
  compiledCode: string,
  stylesheets: string[],
  inlineStyles: string[],
  title: string,
  description: string,
) {
  const origin = window.location.origin;
  const styleLinks = JSON.stringify(stylesheets).replace(/</g, "\\u003c");
  const compiledPayload = toBase64(compiledCode);
  const stylePayload = toBase64(inlineStyles.join("\n"));
  const propsPayload = toBase64(JSON.stringify({ title, description }));

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline' ${origin}; img-src data: blob: ${origin}; font-src data: ${origin}; connect-src 'none';">
    <script>
      const stylesheetUrls = ${styleLinks};
      for (const href of stylesheetUrls) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
      }
      const inlineStyles = decodeURIComponent(Array.from(atob("${stylePayload}"), (char) =>
        "%" + char.charCodeAt(0).toString(16).padStart(2, "0")
      ).join(""));
      const style = document.createElement("style");
      style.textContent = inlineStyles;
      document.head.appendChild(style);
    </script>
  </head>
  <body style="margin:0;min-height:100vh;padding:1.5rem;box-sizing:border-box;background:transparent;color:#e2e8f0;font-family:ui-sans-serif,system-ui,sans-serif">
    <div id="preview-root"></div>
    <script>
      function reportError(message) {
        parent.postMessage({ type: "component-preview-error", message: String(message).slice(0, 500) }, "*");
      }
      window.onerror = (message) => reportError(message);
      window.addEventListener("unhandledrejection", (event) => reportError(event.reason));

      function createElement(type, props, ...children) {
        const nextProps = { ...(props || {}) };
        if (children.length) {
          nextProps.children = children.length === 1 ? children[0] : children;
        }
        return { type, props: nextProps };
      }
      const React = { createElement, Fragment: Symbol("Fragment") };
      const requireModule = (name) => {
        if (name === "react") return React;
        throw new Error("پیش‌نمایش فقط از React پشتیبانی می‌کند؛ importهای دیگر قابل اجرا نیستند.");
      };

      function appendNode(value, parent) {
        if (value == null || typeof value === "boolean") return;
        if (Array.isArray(value)) {
          value.forEach((child) => appendNode(child, parent));
          return;
        }
        if (typeof value === "string" || typeof value === "number") {
          parent.appendChild(document.createTextNode(String(value)));
          return;
        }
        if (typeof value.type === "function") {
          appendNode(value.type(value.props), parent);
          return;
        }
        if (value.type === React.Fragment) {
          appendNode(value.props.children, parent);
          return;
        }
        if (typeof value.type !== "string") {
          throw new Error("نوع عنصر JSX پشتیبانی نمی‌شود.");
        }

        const isSvg = value.type === "svg" || parent.namespaceURI === "http://www.w3.org/2000/svg";
        const element = isSvg
          ? document.createElementNS("http://www.w3.org/2000/svg", value.type)
          : document.createElement(value.type);

        for (const [name, prop] of Object.entries(value.props)) {
          if (name === "children" || name === "key" || name === "ref" || name === "dangerouslySetInnerHTML") continue;
          if (name === "style" && prop && typeof prop === "object") {
            Object.assign(element.style, prop);
            continue;
          }
          if (/^on[A-Z]/.test(name) && typeof prop === "function") {
            element.addEventListener(name.slice(2).toLowerCase(), prop);
            continue;
          }
          if (/^on/i.test(name) || prop == null || prop === false) continue;

          const attribute = name === "className" ? "class" : name === "htmlFor" ? "for" : name;
          element.setAttribute(attribute, prop === true ? "" : String(prop));
        }

        appendNode(value.props.children, element);
        parent.appendChild(element);
      }

      try {
        const exports = {};
        const compiledCode = decodeURIComponent(Array.from(atob("${compiledPayload}"), (char) =>
          "%" + char.charCodeAt(0).toString(16).padStart(2, "0")
        ).join(""));
        const componentProps = JSON.parse(decodeURIComponent(Array.from(atob("${propsPayload}"), (char) =>
          "%" + char.charCodeAt(0).toString(16).padStart(2, "0")
        ).join("")));
        new Function("React", "exports", "require", compiledCode)(React, exports, requireModule);
        const PreviewComponent =
          exports.default || Object.values(exports).find((value) => typeof value === "function");
        if (!PreviewComponent) throw new Error("یک کامپوننت export شده در کد پیدا نشد.");
        appendNode(PreviewComponent(componentProps), document.getElementById("preview-root"));
      } catch (error) {
        reportError(error instanceof Error ? error.message : error);
      }
    </script>
  </body>
</html>`;
}

export default function ComponentCodePreview({
  code,
  title,
  description,
}: ComponentCodePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [preview, setPreview] = useState<{
    code: string;
    title: string;
    description: string;
    srcDoc?: string;
    error?: string;
  } | null>(null);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (
        event.source !== iframeRef.current?.contentWindow ||
        event.data?.type !== "component-preview-error"
      ) {
        return;
      }
      setPreview((current) =>
        current
          ? {
              ...current,
              error:
                typeof event.data.message === "string"
                  ? event.data.message
                  : "خطا در اجرای پیش‌نمایش.",
            }
          : current,
      );
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  useEffect(() => {
    if (!code.trim()) {
      return;
    }

    let cancelled = false;
    const timeout = window.setTimeout(async () => {
      try {
        const Babel = await import("@babel/standalone");
        const result = Babel.transform(code, {
          filename: "component.tsx",
          presets: [
            "typescript",
            ["react", { runtime: "classic" }],
          ],
          plugins: ["transform-modules-commonjs"],
        });

        if (!result?.code) {
          throw new Error("کد TSX قابل تبدیل نیست.");
        }

        if (!cancelled) {
          const { stylesheets, inlineStyles } = getPreviewStyles();
          setPreview({
            code,
            title,
            description,
            srcDoc: createPreviewDocument(
              result.code,
              stylesheets,
              inlineStyles,
              title,
              description,
            ),
          });
        }
      } catch (previewError) {
        if (!cancelled) {
          setPreview({
            code,
            title,
            description,
            error:
              previewError instanceof Error
                ? previewError.message
                : "خطا در آماده‌سازی پیش‌نمایش.",
          });
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [code, title, description]);

  if (!code.trim()) {
    return (
      <p className="text-xs text-slate-500">
        برای دیدن پیش‌نمایش، کد TSX را وارد کنید.
      </p>
    );
  }

  const currentPreview =
    preview?.code === code &&
    preview.title === title &&
    preview.description === description
      ? preview
      : null;

  return (
    <div className="w-full space-y-3">
      {currentPreview?.error && (
        <p
          role="alert"
          className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-300"
        >
          {currentPreview.error}
        </p>
      )}
      {currentPreview?.srcDoc ? (
        <iframe
          ref={iframeRef}
          title="پیش‌نمایش زندهٔ کامپوننت"
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          srcDoc={currentPreview.srcDoc}
          className="min-h-56 w-full rounded-lg bg-slate-950"
        />
      ) : !currentPreview ? (
        <p className="text-xs text-slate-500">در حال آماده‌سازی پیش‌نمایش...</p>
      ) : null}
    </div>
  );
}
