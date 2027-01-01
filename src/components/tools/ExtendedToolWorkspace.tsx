"use client";

import { useMemo, useState } from "react";
import { Check, Copy, RotateCcw, WandSparkles } from "lucide-react";

type Props = { slug: string };

const examples: Record<string, string> = {
  "json-formatter":
    '{"name":"Farzad","skills":["React","TypeScript"],"active":true}',
  "json-validator": '{"valid":true,"items":[1,2,3]}',
  "json-minifier": '{\n  "name": "VFarzadV",\n  "active": true\n}',
  "json-to-yaml": '{"app":{"name":"VFarzadV","port":3000},"enabled":true}',
  "yaml-to-json": "name: VFarzadV\nactive: true\nport: 3000",
  "json-to-csv": '[{"name":"Ali","age":20},{"name":"Sara","age":22}]',
  "csv-to-json": "name,age\nAli,20\nSara,22",
  "json-diff-checker":
    '{"name":"Farzad","version":1}\n---\n{"name":"Farzad","version":2,"active":true}',
  "json-schema-generator": '{"id":1,"name":"Farzad","active":true}',
  "xml-to-json": "<user><name>Farzad</name><active>true</active></user>",
  "regex-tester":
    "/[\\w.+-]+@[\\w-]+\\.[\\w.-]+/g\nContact: hello@example.com and team@vfarzadv.ir",
  "regex-generator": "Find email addresses",
  "uuid-generator": "5",
  "javascript-formatter":
    'const user={name:"Farzad",active:true};console.log(user);',
  "javascript-minifier":
    'function greet(name) {\n  const message = "Hello " + name;\n  return message;\n}',
  "typescript-type-generator": '{"id":1,"name":"Farzad","active":true}',
  "typescript-to-zod":
    "type User = { id: number; name: string; active?: boolean };",
  "base64-encoder-decoder": "VFarzadV Developer Hub",
  "url-encoder-decoder":
    "https://dev.vfarzadv.ir/tools?category=frontend developer",
  "unix-timestamp-converter": "1798790400",
  "jwt-decoder":
    "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJmYXJ6YWQiLCJhZG1pbiI6ZmFsc2V9.",
  "date-formatter": new Date().toISOString(),
  "react-component-generator": "UserCard",
  "react-hook-generator": "useLocalStorage",
  "html-to-jsx":
    '<div class="card"><label for="email">Email</label><input id="email" /></div>',
  "jsx-to-html":
    '<button className="primary" onClick={handleClick}>Save</button>',
  "tailwind-class-sorter":
    "text-white flex p-4 bg-slate-900 rounded-xl items-center gap-2",
  "css-to-tailwind":
    "display: flex; padding: 16px; border-radius: 12px; background-color: #0f172a;",
  "tailwind-config-generator": "#38bdf8",
  "svg-to-jsx": '<svg viewBox="0 0 24 24"><path d="M5 12h14" /></svg>',
  "word-counter": "Build better interfaces with reusable React components.",
  "text-case-converter": "VFarzadV Developer Hub",
  "slug-generator": "ابزارهای کاربردی برنامه نویسی فرزاد",
  "text-diff-checker": "Old text goes here\n---\nNew text goes here",
  "duplicate-line-remover": "React\nNext.js\nReact\nTypeScript",
  "markdown-to-html": "# Hello\n\nThis is **VFarzadV**.",
  "lorem-ipsum-generator": "3",
  "url-parser": "https://dev.vfarzadv.ir/tools?category=css&page=2",
  "query-string-parser": "?category=css&page=2&sort=latest",
  "curl-to-fetch":
    "curl -X GET 'https://api.example.com/users' -H 'Accept: application/json'",
  "curl-to-axios":
    "curl -X GET 'https://api.example.com/users' -H 'Accept: application/json'",
  "http-status-lookup": "404",
  "http-header-parser":
    "Content-Type: application/json\nCache-Control: no-cache",
  "git-command-generator": "undo last commit",
  "gitignore-generator": "next",
  "commit-message-generator": "Add developer tools workspace",
  "package-json-generator": "my-next-app",
  "semantic-version-calculator": "1.4.2",
  "css-box-shadow": "0 12px 30px rgba(56,189,248,.2)",
  "css-border-radius": "16",
  "css-text-shadow": "0 2px 8px rgba(0,0,0,.35)",
  "css-transform": "rotate(8deg) scale(1.05)",
  "css-filter": "blur(2px) brightness(1.1)",
  "css-animation": "fadeIn",
  "css-transition": "all 250ms ease",
  "css-clip-path": "polygon(0 0, 100% 0, 85% 100%, 0 100%)",
  "css-background-pattern": "dots",
  "css-loader-generator": "spin",
  "css-button-generator": "primary",
  "css-neumorphism": "12",
  "color-palette-generator": "#38bdf8",
  "hex-rgb-converter": "#38bdf8",
  "hex-hsl-converter": "#38bdf8",
  "color-shades-generator": "#38bdf8",
  "random-color-generator": "5",
  "complementary-color-finder": "#38bdf8",
  "tailwind-color-generator": "#38bdf8",
  "color-blindness-simulator": "#38bdf8",
};

function hexToRgb(hex: string) {
  const value = hex.replace("#", "").trim();
  if (!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))
    throw new Error("کد HEX معتبر وارد کن.");
  const full =
    value.length === 3
      ? value
          .split("")
          .map((x) => x + x)
          .join("")
      : value;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}
function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

function runTool(slug: string, input: string): string {
  const parsed = () => JSON.parse(input);
  switch (slug) {
    case "json-formatter":
      return JSON.stringify(parsed(), null, 2);
    case "json-validator":
      parsed();
      return "✓ JSON معتبر است.";
    case "json-minifier":
      return JSON.stringify(parsed());
    case "json-to-yaml": {
      const convert = (v: unknown, depth = 0): string => {
        const pad = "  ".repeat(depth);
        if (Array.isArray(v))
          return v
            .map(
              (x) =>
                pad +
                "- " +
                (typeof x === "object" && x !== null
                  ? "\n" + convert(x, depth + 1)
                  : String(x)),
            )
            .join("\n");
        if (v && typeof v === "object")
          return Object.entries(v)
            .map(
              ([k, x]) =>
                pad +
                k +
                ": " +
                (x && typeof x === "object"
                  ? "\n" + convert(x, depth + 1)
                  : JSON.stringify(x)),
            )
            .join("\n");
        return pad + String(v);
      };
      return convert(parsed());
    }
    case "yaml-to-json": {
      const obj: Record<string, unknown> = {};
      input
        .split(/\r?\n/)
        .filter(Boolean)
        .forEach((line) => {
          const match = line.match(/^\s*([\w-]+):\s*(.*)$/);
          if (match) {
            const raw = match[2];
            obj[match[1]] =
              raw === "true"
                ? true
                : raw === "false"
                  ? false
                  : raw !== "" && !Number.isNaN(Number(raw))
                    ? Number(raw)
                    : raw.replace(/^['"]|['"]$/g, "");
          }
        });
      return JSON.stringify(obj, null, 2);
    }
    case "json-to-csv": {
      const rows = parsed();
      if (!Array.isArray(rows) || !rows.length)
        throw new Error("ورودی باید آرایه‌ای از آبجکت‌ها باشد.");
      const keys = Array.from(new Set(rows.flatMap((row) => Object.keys(row))));
      return [
        keys.join(","),
        ...rows.map((row) =>
          keys
            .map(
              (key) => '"' + String(row[key] ?? "").replaceAll('"', '""') + '"',
            )
            .join(","),
        ),
      ].join("\n");
    }
    case "csv-to-json": {
      const [header, ...lines] = input.trim().split(/\r?\n/);
      const keys = header.split(",").map((x) => x.trim());
      return JSON.stringify(
        lines.map((line) =>
          Object.fromEntries(
            line.split(",").map((v, i) => [keys[i], v.trim()]),
          ),
        ),
        null,
        2,
      );
    }
    case "json-diff-checker": {
      const [left, right] = input.split(/\r?\n---\r?\n/);
      if (!right) throw new Error("دو JSON را با یک خط --- از هم جدا کن.");
      const a = JSON.parse(left);
      const b = JSON.parse(right);
      const changes: string[] = [];
      const compare = (x: unknown, y: unknown, path = "$") => {
        if (JSON.stringify(x) === JSON.stringify(y)) return;
        if (
          x &&
          y &&
          typeof x === "object" &&
          typeof y === "object" &&
          !Array.isArray(x) &&
          !Array.isArray(y)
        ) {
          const keys = new Set([...Object.keys(x), ...Object.keys(y)]);
          keys.forEach((key) =>
            compare(
              (x as Record<string, unknown>)[key],
              (y as Record<string, unknown>)[key],
              path + "." + key,
            ),
          );
          return;
        }
        if (x === undefined)
          changes.push("+ " + path + ": " + JSON.stringify(y));
        else if (y === undefined)
          changes.push("- " + path + ": " + JSON.stringify(x));
        else
          changes.push(
            "~ " + path + ": " + JSON.stringify(x) + " → " + JSON.stringify(y),
          );
      };
      compare(a, b);
      return changes.length
        ? changes.join("\n")
        : "دو ساختار JSON یکسان هستند.";
    }
    case "json-schema-generator": {
      const value = parsed();
      const typeOf = (v: unknown): string =>
        v === null ? "null" : Array.isArray(v) ? "array" : typeof v;
      const properties =
        value && typeof value === "object" && !Array.isArray(value)
          ? Object.fromEntries(
              Object.entries(value).map(([k, v]) => [k, { type: typeOf(v) }]),
            )
          : {};
      return JSON.stringify(
        {
          type: Array.isArray(value) ? "array" : typeof value,
          properties,
          required: Object.keys(properties),
        },
        null,
        2,
      );
    }
    case "xml-to-json": {
      const doc = new DOMParser().parseFromString(input, "application/xml");
      if (doc.querySelector("parsererror"))
        throw new Error("ساختار XML معتبر نیست.");
      const node = (el: Element): unknown => {
        const children = Array.from(el.children);
        if (!children.length) return el.textContent ?? "";
        return Object.fromEntries(
          children.map((child) => [child.tagName, node(child)]),
        );
      };
      return JSON.stringify(node(doc.documentElement), null, 2);
    }
    case "regex-tester": {
      const [pattern, flags = "g"] = input.split("\n---\n");
      const [expression, text] = pattern.split("\n");
      const match = expression.match(/^\/(.*)\/([dgimsuvy]*)$/);
      const regex = match
        ? new RegExp(match[1], match[2])
        : new RegExp(expression, flags);
      return JSON.stringify(
        Array.from(text ?? "", (x) => x)
          .join("")
          .match(regex) ?? [],
        null,
        2,
      );
    }
    case "regex-generator":
      return input.toLowerCase().includes("email")
        ? "/[\\w.+-]+@[\\w-]+\\.[\\w.-]+/g"
        : input.toLowerCase().includes("number")
          ? "/\\d+/g"
          : "/^[a-zA-Z0-9_]+$/";
    case "uuid-generator":
      return Array.from(
        { length: Math.min(100, Math.max(1, Number(input) || 1)) },
        () => crypto.randomUUID(),
      ).join("\n");
    case "javascript-formatter":
      return input
        .replace(/;\s*/g, ";\n")
        .replace(/\{\s*/g, "{\n  ")
        .replace(/\s*\}/g, "\n}")
        .replace(/,\s*/g, ", ");
    case "javascript-minifier":
      return input
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/(^|\s)\/\/.*$/gm, "")
        .replace(/\s+/g, " ")
        .trim();
    case "typescript-type-generator": {
      const value = parsed();
      const type = (v: unknown): string =>
        v === null
          ? "null"
          : Array.isArray(v)
            ? "unknown[]"
            : typeof v === "object"
              ? "Record<string, unknown>"
              : typeof v;
      if (!value || typeof value !== "object" || Array.isArray(value))
        return "export type Root = " + type(value) + ";";
      return (
        "export interface Root {\n" +
        Object.entries(value)
          .map(
            ([k, v]) =>
              "  " +
              (/^[a-z_$][\w$]*$/i.test(k) ? k : JSON.stringify(k)) +
              ": " +
              type(v) +
              ";",
          )
          .join("\n") +
        "\n}"
      );
    }
    case "typescript-to-zod":
      return input.replace(
        /^type\s+(\w+)\s*=\s*\{([\s\S]*)\};?$/,
        (_, name, body: string) =>
          "const " +
          name +
          "Schema = z.object({\n" +
          body
            .split(";")
            .map((line: string) => line.trim())
            .filter(Boolean)
            .map((line: string) => {
              const m = line.match(/(\w+)(\?)?:\s*(\w+)/);
              return m
                ? "  " +
                    m[1] +
                    ": z." +
                    ({ string: "string", number: "number", boolean: "boolean" }[
                      m[3] as "string" | "number" | "boolean"
                    ] ?? "unknown") +
                    "()" +
                    (m[2] ? ".optional()" : "") +
                    ","
                : "";
            })
            .join("\n") +
          "\n});\n\ntype " +
          name +
          " = z.infer<typeof " +
          name +
          "Schema>;",
      );
    case "base64-encoder-decoder":
      return /^[A-Za-z0-9+/]*={0,2}$/.test(input.trim()) &&
        input.trim().length % 4 === 0
        ? decodeURIComponent(escape(atob(input.trim())))
        : btoa(unescape(encodeURIComponent(input)));
    case "url-encoder-decoder":
      return /%[0-9A-F]{2}/i.test(input)
        ? decodeURIComponent(input)
        : encodeURIComponent(input);
    case "unix-timestamp-converter": {
      const n = Number(input);
      const d = new Date(n < 1e12 ? n * 1000 : n);
      if (Number.isNaN(d.getTime())) throw new Error("Timestamp معتبر نیست.");
      return d.toISOString() + "\nLocal: " + d.toLocaleString();
    }
    case "jwt-decoder": {
      const parts = input.trim().split(".");
      if (parts.length < 2) throw new Error("JWT معتبر نیست.");
      const decode = (v: string) =>
        JSON.stringify(
          JSON.parse(
            decodeURIComponent(
              escape(atob(v.replace(/-/g, "+").replace(/_/g, "/"))),
            ),
          ),
          null,
          2,
        );
      return (
        "HEADER\n" +
        decode(parts[0]) +
        "\n\nPAYLOAD\n" +
        decode(parts[1]) +
        "\n\nامضا بررسی نشده است."
      );
    }
    case "date-formatter": {
      const d = new Date(input);
      if (Number.isNaN(d.getTime())) throw new Error("تاریخ معتبر نیست.");
      return (
        "ISO: " +
        d.toISOString() +
        "\nLocal: " +
        d.toLocaleString() +
        "\nPersian: " +
        new Intl.DateTimeFormat("fa-IR", { dateStyle: "full" }).format(d)
      );
    }
    case "react-component-generator": {
      const name = input.trim().replace(/[^a-zA-Z0-9]/g, "") || "MyComponent";
      return (
        "type " +
        name +
        "Props = { title?: string };\n\nexport default function " +
        name +
        '({ title = "' +
        name +
        '" }: ' +
        name +
        'Props) {\n  return <section className="rounded-xl p-4">\n    <h2>{title}</h2>\n  </section>;\n}'
      );
    }
    case "react-hook-generator": {
      const name = input.trim().replace(/[^a-zA-Z0-9]/g, "") || "useExample";
      return (
        'import { useState } from "react";\n\nexport function ' +
        name +
        '() {\n  const [value, setValue] = useState("");\n  return { value, setValue };\n}'
      );
    }
    case "html-to-jsx":
      return input
        .replace(/class=/g, "className=")
        .replace(/for=/g, "htmlFor=")
        .replace(/(\w+)=("[^"]*")/g, (m, k) =>
          k.startsWith("aria-") || k.startsWith("data-") ? m : m,
        )
        .replace(/<input([^>]*?)(?<!\/)\s*>/g, "<input$1 />")
        .replace(/<img([^>]*?)(?<!\/)\s*>/g, "<img$1 />");
    case "jsx-to-html":
      return input
        .replace(/className=/g, "class=")
        .replace(/htmlFor=/g, "for=")
        .replace(/\{([^{}]+)\}/g, "$1");
    case "tailwind-class-sorter": {
      const order = [
        "flex",
        "grid",
        "block",
        "hidden",
        "relative",
        "absolute",
        "items-",
        "justify-",
        "gap-",
        "w-",
        "h-",
        "p-",
        "px-",
        "py-",
        "m-",
        "text-",
        "font-",
        "bg-",
        "border",
        "rounded-",
        "shadow",
      ];
      return input
        .trim()
        .split(/\s+/)
        .sort((a, b) => {
          const ai = order.findIndex((x) => a.startsWith(x));
          const bi = order.findIndex((x) => b.startsWith(x));
          return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi) || a.localeCompare(b);
        })
        .join(" ");
    }
    case "css-to-tailwind":
      return input
        .split(";")
        .map((x) => x.trim())
        .filter(Boolean)
        .map(
          (x) =>
            (
              ({
                "display: flex": "flex",
                "display: grid": "grid",
                "padding: 16px": "p-4",
                "border-radius: 12px": "rounded-xl",
                "background-color: #0f172a": "bg-slate-900",
              }) as Record<string, string>
            )[x] ?? "/* تبدیل دستی لازم است: " + x + " */",
        )
        .join(" ");
    case "tailwind-config-generator":
      return (
        "export const colors = {\n  brand: {\n    500: '" +
        input.trim() +
        "'\n  }\n};"
      );
    case "svg-to-jsx":
      return input
        .replace(/class=/g, "className=")
        .replace(/stroke-width=/g, "strokeWidth=")
        .replace(/fill-rule=/g, "fillRule=")
        .replace(/clip-rule=/g, "clipRule=");
    case "word-counter":
      return (
        "Words: " +
        (input.trim().match(/\S+/g)?.length ?? 0) +
        "\nCharacters: " +
        input.length +
        "\nCharacters (no spaces): " +
        input.replace(/\s/g, "").length +
        "\nLines: " +
        (input ? input.split(/\r?\n/).length : 0)
      );
    case "text-case-converter":
      return [
        "UPPERCASE: " + input.toUpperCase(),
        "lowercase: " + input.toLowerCase(),
        "Title Case: " +
          input.toLowerCase().replace(/\b\w/g, (x) => x.toUpperCase()),
        "camelCase: " +
          input
            .toLowerCase()
            .replace(/[^\p{L}\p{N}]+(\p{L})/gu, (_, x) => x.toUpperCase()),
        "snake_case: " + input.trim().toLowerCase().replace(/\s+/g, "_"),
      ].join("\n");
    case "slug-generator":
      return slugify(input);
    case "text-diff-checker": {
      const [a, b] = input.split("\n---\n");
      const aa = a.split(/\s+/);
      const bb = (b ?? "").split(/\s+/);
      return (
        "متن اول: " +
        aa.length +
        " واژه\nمتن دوم: " +
        bb.length +
        " واژه\n\n" +
        bb
          .filter((x) => !aa.includes(x))
          .map((x) => "+ " + x)
          .join("\n")
      );
    }
    case "duplicate-line-remover":
      return Array.from(new Set(input.split(/\r?\n/))).join("\n");
    case "markdown-to-html":
      return input
        .split(/\n/)
        .map((line) =>
          line.startsWith("### ")
            ? "<h3>" + escapeHtml(line.slice(4)) + "</h3>"
            : line.startsWith("## ")
              ? "<h2>" + escapeHtml(line.slice(3)) + "</h2>"
              : line.startsWith("# ")
                ? "<h1>" + escapeHtml(line.slice(2)) + "</h1>"
                : line.trim()
                  ? "<p>" +
                    escapeHtml(line).replace(
                      /\*\*(.*?)\*\*/g,
                      "<strong>$1</strong>",
                    ) +
                    "</p>"
                  : "",
        )
        .join("\n");
    case "lorem-ipsum-generator":
      return Array.from(
        { length: Math.min(20, Math.max(1, Number(input) || 3)) },
        () =>
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      ).join("\n\n");
    case "url-parser": {
      const u = new URL(input);
      return JSON.stringify(
        {
          protocol: u.protocol,
          hostname: u.hostname,
          port: u.port,
          pathname: u.pathname,
          search: u.search,
          hash: u.hash,
          params: Object.fromEntries(u.searchParams),
        },
        null,
        2,
      );
    }
    case "query-string-parser": {
      const u = new URL(
        input.startsWith("?") ? "https://example.com/" + input : input,
      );
      return JSON.stringify(Object.fromEntries(u.searchParams), null, 2);
    }
    case "curl-to-fetch": {
      const url =
        input.match(/https?:\/\/[^'"]+/)?.[0] ?? "https://api.example.com";
      const method = input.match(/-X\s+(\w+)/)?.[1] ?? "GET";
      return (
        'const response = await fetch("' +
        url +
        '", {\n  method: "' +
        method +
        '",\n  headers: { "Accept": "application/json" }\n});\nconst data = await response.json();'
      );
    }
    case "curl-to-axios": {
      const url =
        input.match(/https?:\/\/[^'"]+/)?.[0] ?? "https://api.example.com";
      const method = input.match(/-X\s+(\w+)/)?.[1]?.toLowerCase() ?? "get";
      return "const { data } = await axios." + method + '("' + url + '");';
    }
    case "http-status-lookup": {
      const codes: Record<string, string> = {
        "200": "OK — درخواست موفق",
        "201": "Created — منبع ساخته شد",
        "204": "No Content — بدون محتوا",
        "301": "Moved Permanently — انتقال دائمی",
        "302": "Found — انتقال موقت",
        "400": "Bad Request — درخواست نامعتبر",
        "401": "Unauthorized — احراز هویت لازم است",
        "403": "Forbidden — دسترسی ممنوع",
        "404": "Not Found — پیدا نشد",
        "429": "Too Many Requests — درخواست بیش از حد",
        "500": "Internal Server Error — خطای سرور",
        "502": "Bad Gateway — خطای Gateway",
        "503": "Service Unavailable — سرویس در دسترس نیست",
      };
      return codes[input.trim()] ?? "کد در فهرست داخلی موجود نیست.";
    }
    case "http-header-parser":
      return JSON.stringify(
        Object.fromEntries(
          input
            .split(/\r?\n/)
            .map((line) => line.match(/^([^:]+):\s*(.*)$/))
            .filter(Boolean)
            .map((m) => [m![1].trim(), m![2].trim()]),
        ),
        null,
        2,
      );
    case "git-command-generator":
      return 'git status\ngit add .\ngit commit -m "feat: update project"\ngit push';
    case "gitignore-generator":
      return (
        (
          {
            next: "node_modules/\n.next/\nout/\n.env*\n.DS_Store",
            react: "node_modules/\nbuild/\n.env*\n.DS_Store",
            node: "node_modules/\n.env\ncoverage/\n.DS_Store",
            python: "__pycache__/\n.venv/\n*.pyc\n.env",
          } as Record<string, string>
        )[input.trim().toLowerCase()] ??
        "node_modules/\n.env*\n.DS_Store\ncoverage/"
      );
    case "commit-message-generator":
      return "feat: " + input.trim().toLowerCase().replace(/\s+/g, " ");
    case "package-json-generator": {
      const name = slugify(input) || "my-app";
      return JSON.stringify(
        {
          name,
          version: "1.0.0",
          private: true,
          scripts: {
            dev: "next dev",
            build: "next build",
            start: "next start",
            lint: "eslint",
          },
          dependencies: {
            next: "latest",
            react: "latest",
            "react-dom": "latest",
          },
        },
        null,
        2,
      );
    }
    case "semantic-version-calculator": {
      const m = input.trim().match(/^(\d+)\.(\d+)\.(\d+)$/);
      if (!m) throw new Error("نسخه را با الگوی 1.2.3 وارد کن.");
      return (
        "patch: " +
        m[1] +
        "." +
        m[2] +
        "." +
        (Number(m[3]) + 1) +
        "\nminor: " +
        m[1] +
        "." +
        (Number(m[2]) + 1) +
        ".0\nmajor: " +
        (Number(m[1]) + 1) +
        ".0.0"
      );
    }
    case "css-box-shadow":
      return "box-shadow: " + input.trim() + ";";
    case "css-border-radius":
      return (
        "border-radius: " +
        (input.trim().includes("px") ? input.trim() : input.trim() + "px") +
        ";"
      );
    case "css-text-shadow":
      return "text-shadow: " + input.trim() + ";";
    case "css-transform":
      return "transform: " + input.trim() + ";";
    case "css-filter":
      return "filter: " + input.trim() + ";";
    case "css-animation":
      return (
        "@keyframes " +
        (input.trim().replace(/[^a-zA-Z0-9_-]/g, "") || "fadeIn") +
        " { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }\n.animation { animation: " +
        (input.trim().replace(/[^a-zA-Z0-9_-]/g, "") || "fadeIn") +
        " .3s ease both; }"
      );
    case "css-transition":
      return "transition: " + input.trim() + ";";
    case "css-clip-path":
      return "clip-path: " + input.trim() + ";";
    case "css-background-pattern":
      return input.trim() === "lines"
        ? "background: repeating-linear-gradient(135deg, #0f172a 0 10px, #1e293b 10px 11px);"
        : "background-image: radial-gradient(#64748b 1px, transparent 1px); background-size: 16px 16px;";
    case "css-loader-generator":
      return "@keyframes spin { to { transform: rotate(360deg); } }\n.loader { width: 32px; height: 32px; border: 3px solid #334155; border-top-color: #38bdf8; border-radius: 50%; animation: spin .8s linear infinite; }";
    case "css-button-generator":
      return ".button { padding: 10px 18px; border: 0; border-radius: 12px; background: linear-gradient(135deg,#38bdf8,#6366f1); color: #020617; font-weight: 700; cursor: pointer; }";
    case "css-neumorphism":
      return (
        "box-shadow: " +
        input.trim() +
        "px " +
        input.trim() +
        "px " +
        (Number(input) || 12) * 2 +
        "px #080d18, -" +
        input.trim() +
        "px -" +
        input.trim() +
        "px " +
        (Number(input) || 12) * 2 +
        "px #18243a;"
      );
    case "color-palette-generator": {
      const [r, g, b] = hexToRgb(input);
      return Array.from({ length: 5 }, (_, i) => {
        const f = 0.35 + i * 0.16;
        return (
          "#" +
          [r, g, b]
            .map((v) =>
              Math.round(v * f)
                .toString(16)
                .padStart(2, "0"),
            )
            .join("")
        );
      }).join("\n");
    }
    case "hex-rgb-converter": {
      const [r, g, b] = hexToRgb(input);
      return "rgb(" + r + ", " + g + ", " + b + ")";
    }
    case "hex-hsl-converter": {
      const [r0, g0, b0] = hexToRgb(input);
      const r = r0 / 255,
        g = g0 / 255,
        b = b0 / 255,
        max = Math.max(r, g, b),
        min = Math.min(r, g, b),
        d = max - min;
      let h = 0;
      const l = (max + min) / 2;
      let s = 0;
      if (d) {
        s = d / (1 - Math.abs(2 * l - 1));
        switch (max) {
          case r:
            h = ((g - b) / d) % 6;
            break;
          case g:
            h = (b - r) / d + 2;
            break;
          default:
            h = (r - g) / d + 4;
        }
        h *= 60;
        if (h < 0) h += 360;
      }
      return (
        "hsl(" +
        Math.round(h) +
        ", " +
        Math.round(s * 100) +
        "%, " +
        Math.round(l * 100) +
        "%)"
      );
    }
    case "color-shades-generator": {
      const [r, g, b] = hexToRgb(input);
      return Array.from({ length: 9 }, (_, i) => {
        const f = i / 8;
        return (
          "#" +
          [r, g, b]
            .map((v) =>
              Math.round(255 - (255 - v) * f)
                .toString(16)
                .padStart(2, "0"),
            )
            .join("")
        );
      }).join("\n");
    }
    case "random-color-generator":
      return Array.from(
        { length: Math.min(30, Math.max(1, Number(input) || 5)) },
        () =>
          "#" +
          Math.floor(Math.random() * 16777215)
            .toString(16)
            .padStart(6, "0"),
      ).join("\n");
    case "complementary-color-finder": {
      const [r, g, b] = hexToRgb(input);
      return (
        "#" +
        [255 - r, 255 - g, 255 - b]
          .map((v) => v.toString(16).padStart(2, "0"))
          .join("")
      );
    }
    case "tailwind-color-generator": {
      const [r, g, b] = hexToRgb(input);
      return (
        'brand: {\n  500: "' +
        input.trim() +
        '",\n  600: "rgb(' +
        [r, g, b].map((v) => Math.round(v * 0.85)).join(" ") +
        ')",\n}'
      );
    }
    case "color-blindness-simulator": {
      const [r, g, b] = hexToRgb(input);
      return (
        "Original RGB: " +
        [r, g, b].join(", ") +
        "\nProtanopia approximation: " +
        [0.567 * r + 0.433 * g, 0.558 * r + 0.442 * g, 0.242 * g + 0.758 * b]
          .map(Math.round)
          .join(", ") +
        "\nDeuteranopia approximation: " +
        [0.625 * r + 0.375 * g, 0.7 * r + 0.3 * g, 0.3 * g + 0.7 * b]
          .map(Math.round)
          .join(", ")
      );
    }
    default:
      throw new Error("برای این ابزار ماژول اجرایی ثبت نشده است.");
  }
}

const titles: Record<string, string> = {
  "json-formatter": "JSON Formatter",
  "json-validator": "JSON Validator",
  "json-minifier": "JSON Minifier",
  "json-to-yaml": "JSON to YAML",
  "yaml-to-json": "YAML to JSON",
  "json-to-csv": "JSON to CSV",
  "csv-to-json": "CSV to JSON",
  "json-diff-checker": "JSON Diff Checker",
  "json-schema-generator": "JSON Schema Generator",
  "xml-to-json": "XML to JSON",
  "regex-tester": "Regex Tester",
  "regex-generator": "Regex Generator",
  "uuid-generator": "UUID Generator",
  "javascript-formatter": "JavaScript Formatter",
  "javascript-minifier": "JavaScript Minifier",
  "typescript-type-generator": "TypeScript Type Generator",
  "typescript-to-zod": "TypeScript to Zod",
  "base64-encoder-decoder": "Base64 Encoder / Decoder",
  "url-encoder-decoder": "URL Encoder / Decoder",
  "unix-timestamp-converter": "Unix Timestamp Converter",
  "jwt-decoder": "JWT Decoder",
  "date-formatter": "Date Formatter",
  "react-component-generator": "React Component Generator",
  "react-hook-generator": "React Hook Generator",
  "html-to-jsx": "HTML to JSX",
  "jsx-to-html": "JSX to HTML",
  "tailwind-class-sorter": "Tailwind Class Sorter",
  "css-to-tailwind": "CSS to Tailwind",
  "tailwind-config-generator": "Tailwind Config Generator",
  "svg-to-jsx": "SVG to JSX",
  "word-counter": "Word Counter",
  "text-case-converter": "Text Case Converter",
  "slug-generator": "Slug Generator",
  "text-diff-checker": "Text Diff Checker",
  "duplicate-line-remover": "Duplicate Line Remover",
  "markdown-to-html": "Markdown to HTML",
  "lorem-ipsum-generator": "Lorem Ipsum Generator",
  "url-parser": "URL Parser",
  "query-string-parser": "Query String Parser",
  "curl-to-fetch": "cURL to Fetch",
  "curl-to-axios": "cURL to Axios",
  "http-status-lookup": "HTTP Status Lookup",
  "http-header-parser": "HTTP Header Parser",
  "git-command-generator": "Git Command Generator",
  "gitignore-generator": "Gitignore Generator",
  "commit-message-generator": "Commit Message Generator",
  "package-json-generator": "Package.json Generator",
  "semantic-version-calculator": "Semantic Version Calculator",
  "css-box-shadow": "CSS Box Shadow",
  "css-border-radius": "CSS Border Radius",
  "css-text-shadow": "CSS Text Shadow",
  "css-transform": "CSS Transform",
  "css-filter": "CSS Filter",
  "css-animation": "CSS Animation",
  "css-transition": "CSS Transition",
  "css-clip-path": "CSS Clip Path",
  "css-background-pattern": "CSS Background Pattern",
  "css-loader-generator": "CSS Loader",
  "css-button-generator": "CSS Button",
  "css-neumorphism": "CSS Neumorphism",
  "color-palette-generator": "Color Palette Generator",
  "hex-rgb-converter": "HEX / RGB Converter",
  "hex-hsl-converter": "HEX / HSL Converter",
  "color-shades-generator": "Color Shades Generator",
  "random-color-generator": "Random Color Generator",
  "complementary-color-finder": "Complementary Color Finder",
  "tailwind-color-generator": "Tailwind Color Generator",
  "color-blindness-simulator": "Color Blindness Simulator",
};

export default function ExtendedToolWorkspace({ slug }: Props) {
  const [input, setInput] = useState(examples[slug] ?? "");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const title = titles[slug] ?? "Developer Utility";
  const isColor =
    slug.includes("color") || slug.includes("palette") || slug.includes("hex-");
  const result = useMemo(() => output, [output]);

  function execute() {
    try {
      setOutput(runTool(slug, input));
      setError("");
    } catch (e) {
      setOutput("");
      setError(e instanceof Error ? e.message : "خطایی رخ داد.");
    }
  }
  async function copy() {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500">ورودی ابزار</p>
            <h2 className="mt-1 text-base font-bold text-white">{title}</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setInput(examples[slug] ?? "");
              setOutput("");
              setError("");
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-300 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> بازنشانی
          </button>
        </div>
        <textarea
          dir="auto"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          rows={15}
          className="w-full resize-y rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-sm leading-7 text-slate-200 outline-none focus:border-sky-500"
          placeholder="مقدار ورودی را وارد کن..."
        />
        {error && (
          <p
            role="alert"
            className="mt-3 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-300"
          >
            {error}
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={execute}
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-sky-400 to-indigo-500 px-5 py-2.5 text-sm font-bold text-slate-950"
          >
            <WandSparkles className="h-4 w-4" /> اجرای ابزار
          </button>
          <button
            type="button"
            onClick={() => {
              setInput("");
              setOutput("");
              setError("");
            }}
            className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm text-slate-300"
          >
            پاک کردن
          </button>
        </div>
        {isColor && (
          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs text-slate-400">پیش‌نمایش رنگ ورودی</span>
            <span
              className="h-8 w-8 rounded-lg border border-white/10"
              style={{ backgroundColor: input.trim() }}
            />
          </div>
        )}
      </section>
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">نتیجه پردازش</p>
            <h2 className="mt-1 text-base font-bold text-white">خروجی</h2>
          </div>
          <button
            type="button"
            disabled={!result}
            onClick={copy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-300 disabled:opacity-40"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "کپی شد" : "کپی خروجی"}
          </button>
        </div>
        <pre
          dir="auto"
          className="min-h-87 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-7 text-sky-300"
        >
          {result || "پس از وارد کردن اطلاعات، روی «اجرای ابزار» بزن."}
        </pre>
      </section>
    </div>
  );
}
