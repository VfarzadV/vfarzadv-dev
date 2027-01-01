-- Migrates the 68 existing developer utilities to the database-backed runtime.

-- All imported versions remain drafts. Publish only after checking each preview.

begin;

update public.tools set tool_key = 'database-tool', updated_at = now() where slug in ('json-formatter','json-validator','json-minifier','json-to-yaml','yaml-to-json','json-to-csv','csv-to-json','json-diff-checker','json-schema-generator','xml-to-json','regex-tester','regex-generator','uuid-generator','javascript-formatter','javascript-minifier','typescript-type-generator','typescript-to-zod','base64-encoder-decoder','url-encoder-decoder','unix-timestamp-converter','jwt-decoder','date-formatter','react-component-generator','react-hook-generator','html-to-jsx','jsx-to-html','tailwind-class-sorter','css-to-tailwind','tailwind-config-generator','svg-to-jsx','word-counter','text-case-converter','slug-generator','text-diff-checker','duplicate-line-remover','markdown-to-html','lorem-ipsum-generator','url-parser','query-string-parser','curl-to-fetch','curl-to-axios','http-status-lookup','http-header-parser','git-command-generator','gitignore-generator','commit-message-generator','package-json-generator','semantic-version-calculator','css-box-shadow','css-border-radius','css-text-shadow','css-transform','css-filter','css-animation','css-transition','css-clip-path','css-background-pattern','css-loader-generator','css-button-generator','css-neumorphism','color-palette-generator','hex-rgb-converter','hex-hsl-converter','color-shades-generator','random-color-generator','complementary-color-finder','tailwind-color-generator','color-blindness-simulator');

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JSON Formatter · ورودی</label><textarea id="tool-input" spellcheck="false">{&quot;name&quot;:&quot;Farzad&quot;,&quot;skills&quot;:[&quot;React&quot;,&quot;TypeScript&quot;],&quot;active&quot;:true}</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="json-formatter";
 switch(slug){
     case "json-formatter": return JSON.stringify(parsed(), null, 2);
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'json-formatter'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JSON Validator · ورودی</label><textarea id="tool-input" spellcheck="false">{&quot;valid&quot;:true,&quot;items&quot;:[1,2,3]}</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="json-validator";
 switch(slug){
     case "json-validator": parsed(); return "✓ JSON معتبر است.";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'json-validator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JSON Minifier · ورودی</label><textarea id="tool-input" spellcheck="false">{
  &quot;name&quot;: &quot;VFarzadV&quot;,
  &quot;active&quot;: true
}</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="json-minifier";
 switch(slug){
     case "json-minifier": return JSON.stringify(parsed());
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'json-minifier'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JSON to YAML · ورودی</label><textarea id="tool-input" spellcheck="false">{&quot;app&quot;:{&quot;name&quot;:&quot;VFarzadV&quot;,&quot;port&quot;:3000},&quot;enabled&quot;:true}</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="json-to-yaml";
 switch(slug){
     case "json-to-yaml": {
      const convert = (v, depth = 0) => {
        const pad = "  ".repeat(depth);
        if (Array.isArray(v)) return v.map((x) => pad + "- " + (typeof x === "object" && x !== null ? "\n" + convert(x, depth + 1) : String(x))).join("\n");
        if (v && typeof v === "object") return Object.entries(v).map(([k, x]) => pad + k + ": " + (x && typeof x === "object" ? "\n" + convert(x, depth + 1) : JSON.stringify(x))).join("\n");
        return pad + String(v);
      };
      return convert(parsed());
    }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'json-to-yaml'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">YAML to JSON · ورودی</label><textarea id="tool-input" spellcheck="false">name: VFarzadV
active: true
port: 3000</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="yaml-to-json";
 switch(slug){
     case "yaml-to-json": {
      const obj = {};
      input.split(/\r?\n/).filter(Boolean).forEach((line) => {
        const match = line.match(/^\s*([\w-]+):\s*(.*)$/);
        if (match) {
          const raw = match[2];
          obj[match[1]] = raw === "true" ? true : raw === "false" ? false : raw !== "" && !Number.isNaN(Number(raw)) ? Number(raw) : raw.replace(/^['"]|['"]$/g, "");
        }
      });
      return JSON.stringify(obj, null, 2);
    }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'yaml-to-json'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JSON to CSV · ورودی</label><textarea id="tool-input" spellcheck="false">[{&quot;name&quot;:&quot;Ali&quot;,&quot;age&quot;:20},{&quot;name&quot;:&quot;Sara&quot;,&quot;age&quot;:22}]</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="json-to-csv";
 switch(slug){
     case "json-to-csv": {
      const rows = parsed();
      if (!Array.isArray(rows) || !rows.length) throw new Error("ورودی باید آرایه‌ای از آبجکت‌ها باشد.");
      const keys = Array.from(new Set(rows.flatMap((row) => Object.keys(row))));
      return [keys.join(","), ...rows.map((row) => keys.map((key) => '"' + String(row[key] ?? "").replaceAll('"', '""') + '"').join(","))].join("\n");
    }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'json-to-csv'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSV to JSON · ورودی</label><textarea id="tool-input" spellcheck="false">name,age
Ali,20
Sara,22</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="csv-to-json";
 switch(slug){
     case "csv-to-json": {
      const [header, ...lines] = input.trim().split(/\r?\n/);
      const keys = header.split(",").map((x) => x.trim());
      return JSON.stringify(lines.map((line) => Object.fromEntries(line.split(",").map((v, i) => [keys[i], v.trim()]))), null, 2);
    }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'csv-to-json'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JSON Diff Checker · ورودی</label><textarea id="tool-input" spellcheck="false">{&quot;name&quot;:&quot;Farzad&quot;,&quot;version&quot;:1}
---
{&quot;name&quot;:&quot;Farzad&quot;,&quot;version&quot;:2,&quot;active&quot;:true}</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="json-diff-checker";
 switch(slug){
     case "json-diff-checker": {
      const [left, right] = input.split(/\r?\n---\r?\n/);
      if (!right) throw new Error("دو JSON را با یک خط --- از هم جدا کن.");
      const a = JSON.parse(left);
      const b = JSON.parse(right);
      const changes = [];
      const compare = (x, y, path = "$") => {
        if (JSON.stringify(x) === JSON.stringify(y)) return;
        if (x && y && typeof x === "object" && typeof y === "object" && !Array.isArray(x) && !Array.isArray(y)) {
          const keys = new Set([...Object.keys(x), ...Object.keys(y)]);
          keys.forEach((key) => compare((x)[key], (y)[key], path + "." + key));
          return;
        }
        if (x === undefined) changes.push("+ " + path + ": " + JSON.stringify(y));
        else if (y === undefined) changes.push("- " + path + ": " + JSON.stringify(x));
        else changes.push("~ " + path + ": " + JSON.stringify(x) + " → " + JSON.stringify(y));
      };
      compare(a, b);
      return changes.length ? changes.join("\n") : "دو ساختار JSON یکسان هستند.";
    }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'json-diff-checker'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JSON Schema Generator · ورودی</label><textarea id="tool-input" spellcheck="false">{&quot;id&quot;:1,&quot;name&quot;:&quot;Farzad&quot;,&quot;active&quot;:true}</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="json-schema-generator";
 switch(slug){
     case "json-schema-generator": {
      const value = parsed();
      const typeOf = (v) => v === null ? "null" : Array.isArray(v) ? "array" : typeof v;
      const properties = value && typeof value === "object" && !Array.isArray(value) ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, { type: typeOf(v) }])) : {};
      return JSON.stringify({ type: Array.isArray(value) ? "array" : typeof value, properties, required: Object.keys(properties) }, null, 2);
    }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'json-schema-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">XML to JSON · ورودی</label><textarea id="tool-input" spellcheck="false">&lt;user&gt;&lt;name&gt;Farzad&lt;/name&gt;&lt;active&gt;true&lt;/active&gt;&lt;/user&gt;</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="xml-to-json";
 switch(slug){
     case "xml-to-json": {
      const doc = new DOMParser().parseFromString(input, "application/xml");
      if (doc.querySelector("parsererror")) throw new Error("ساختار XML معتبر نیست.");
      const node = (el) => {
        const children = Array.from(el.children);
        if (!children.length) return el.textContent ?? "";
        return Object.fromEntries(children.map((child) => [child.tagName, node(child)]));
      };
      return JSON.stringify(node(doc.documentElement), null, 2);
    }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'xml-to-json'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Regex Tester · ورودی</label><textarea id="tool-input" spellcheck="false">/[\w.+-]+@[\w-]+\.[\w.-]+/g
Contact: hello@example.com and team@vfarzadv.ir</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="regex-tester";
 switch(slug){
     case "regex-tester": {
      const [pattern, flags = "g"] = input.split("\n---\n");
      const [expression, text] = pattern.split("\n");
      const match = expression.match(/^\/(.*)\/([dgimsuvy]*)$/);
      const regex = match ? new RegExp(match[1], match[2]) : new RegExp(expression, flags);
      return JSON.stringify(Array.from(text ?? "", (x) => x).join("").match(regex) ?? [], null, 2);
    }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'regex-tester'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Regex Generator · ورودی</label><textarea id="tool-input" spellcheck="false">Find email addresses</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="regex-generator";
 switch(slug){
     case "regex-generator": return input.toLowerCase().includes("email") ? "/[\\w.+-]+@[\\w-]+\\.[\\w.-]+/g" : input.toLowerCase().includes("number") ? "/\\d+/g" : "/^[a-zA-Z0-9_]+$/";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'regex-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">UUID Generator · ورودی</label><textarea id="tool-input" spellcheck="false">5</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="uuid-generator";
 switch(slug){
     case "uuid-generator": return Array.from({ length: Math.min(100, Math.max(1, Number(input) || 1)) }, () => crypto.randomUUID()).join("\n");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'uuid-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JavaScript Formatter · ورودی</label><textarea id="tool-input" spellcheck="false">const user={name:&quot;Farzad&quot;,active:true};console.log(user);</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="javascript-formatter";
 switch(slug){
     case "javascript-formatter": return input.replace(/;\s*/g, ";\n").replace(/\{\s*/g, "{\n  ").replace(/\s*\}/g, "\n}").replace(/,\s*/g, ", ");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'javascript-formatter'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JavaScript Minifier · ورودی</label><textarea id="tool-input" spellcheck="false">function greet(name) {
  const message = &quot;Hello &quot; + name;
  return message;
}</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="javascript-minifier";
 switch(slug){
     case "javascript-minifier": return input.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, "").replace(/\s+/g, " ").trim();
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'javascript-minifier'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">TypeScript Type Generator · ورودی</label><textarea id="tool-input" spellcheck="false">{&quot;id&quot;:1,&quot;name&quot;:&quot;Farzad&quot;,&quot;active&quot;:true}</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="typescript-type-generator";
 switch(slug){
     case "typescript-type-generator": {
      const value = parsed();
      const type = (v) => v === null ? "null" : Array.isArray(v) ? "unknown[]" : typeof v === "object" ? "Record<string, unknown>" : typeof v;
      if (!value || typeof value !== "object" || Array.isArray(value)) return "export type Root = " + type(value) + ";";
      return "export interface Root {\n" + Object.entries(value).map(([k, v]) => "  " + (/^[a-z_$][\w$]*$/i.test(k) ? k : JSON.stringify(k)) + ": " + type(v) + ";").join("\n") + "\n}";
    }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'typescript-type-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">TypeScript to Zod · ورودی</label><textarea id="tool-input" spellcheck="false">type User = { id: number; name: string; active?: boolean };</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="typescript-to-zod";
 switch(slug){
     case "typescript-to-zod": return input.replace(/^type\s+(\w+)\s*=\s*\{([\s\S]*)\};?$/, (_, name, body) => "const " + name + "Schema = z.object({\n" + body.split(";").map((line) => line.trim()).filter(Boolean).map((line) => { const m = line.match(/(\w+)(\?)?:\s*(\w+)/); return m ? "  " + m[1] + ": z." + ({ string: "string", number: "number", boolean: "boolean" }[m[3]] ?? "unknown") + "()" + (m[2] ? ".optional()" : "") + "," : ""; }).join("\n") + "\n});\n\ntype " + name + " = z.infer<typeof " + name + "Schema>;");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'typescript-to-zod'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Base64 Encoder / Decoder · ورودی</label><textarea id="tool-input" spellcheck="false">VFarzadV Developer Hub</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="base64-encoder-decoder";
 switch(slug){
     case "base64-encoder-decoder": return /^[A-Za-z0-9+/]*={0,2}$/.test(input.trim()) && input.trim().length % 4 === 0 ? decodeURIComponent(escape(atob(input.trim()))) : btoa(unescape(encodeURIComponent(input)));
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'base64-encoder-decoder'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">URL Encoder / Decoder · ورودی</label><textarea id="tool-input" spellcheck="false">https://dev.vfarzadv.ir/tools?category=frontend developer</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="url-encoder-decoder";
 switch(slug){
     case "url-encoder-decoder": return /%[0-9A-F]{2}/i.test(input) ? decodeURIComponent(input) : encodeURIComponent(input);
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'url-encoder-decoder'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Unix Timestamp Converter · ورودی</label><textarea id="tool-input" spellcheck="false">1798790400</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="unix-timestamp-converter";
 switch(slug){
     case "unix-timestamp-converter": { const n = Number(input); const d = new Date(n < 1e12 ? n * 1000 : n); if (Number.isNaN(d.getTime())) throw new Error("Timestamp معتبر نیست."); return d.toISOString() + "\nLocal: " + d.toLocaleString(); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'unix-timestamp-converter'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JWT Decoder · ورودی</label><textarea id="tool-input" spellcheck="false">eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJmYXJ6YWQiLCJhZG1pbiI6ZmFsc2V9.</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="jwt-decoder";
 switch(slug){
     case "jwt-decoder": { const parts = input.trim().split("."); if (parts.length < 2) throw new Error("JWT معتبر نیست."); const decode = (v) => JSON.stringify(JSON.parse(decodeURIComponent(escape(atob(v.replace(/-/g, "+").replace(/_/g, "/"))))), null, 2); return "HEADER\n" + decode(parts[0]) + "\n\nPAYLOAD\n" + decode(parts[1]) + "\n\nامضا بررسی نشده است."; }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'jwt-decoder'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Date Formatter · ورودی</label><textarea id="tool-input" spellcheck="false">2027-01-01T11:48:58.481Z</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="date-formatter";
 switch(slug){
     case "date-formatter": { const d = new Date(input); if (Number.isNaN(d.getTime())) throw new Error("تاریخ معتبر نیست."); return "ISO: " + d.toISOString() + "\nLocal: " + d.toLocaleString() + "\nPersian: " + new Intl.DateTimeFormat("fa-IR", { dateStyle: "full" }).format(d); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'date-formatter'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">React Component Generator · ورودی</label><textarea id="tool-input" spellcheck="false">UserCard</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="react-component-generator";
 switch(slug){
     case "react-component-generator": { const name = input.trim().replace(/[^a-zA-Z0-9]/g, "") || "MyComponent"; return 'type ' + name + 'Props = { title?: string };\n\nexport default function ' + name + '({ title = "' + name + '" }: ' + name + 'Props) {\n  return <section className="rounded-xl p-4">\n    <h2>{title}</h2>\n  </section>;\n}'; }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'react-component-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">React Hook Generator · ورودی</label><textarea id="tool-input" spellcheck="false">useLocalStorage</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="react-hook-generator";
 switch(slug){
     case "react-hook-generator": { const name = input.trim().replace(/[^a-zA-Z0-9]/g, "") || "useExample"; return 'import { useState } from "react";\n\nexport function ' + name + '() {\n  const [value, setValue] = useState("");\n  return { value, setValue };\n}'; }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'react-hook-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">HTML to JSX · ورودی</label><textarea id="tool-input" spellcheck="false">&lt;div class=&quot;card&quot;&gt;&lt;label for=&quot;email&quot;&gt;Email&lt;/label&gt;&lt;input id=&quot;email&quot; /&gt;&lt;/div&gt;</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="html-to-jsx";
 switch(slug){
     case "html-to-jsx": return input.replace(/class=/g, "className=").replace(/for=/g, "htmlFor=").replace(/(\w+)=("[^"]*")/g, (m, k, v) => (k.startsWith("aria-") || k.startsWith("data-") ? m : m)).replace(/<input([^>]*?)(?<!\/)\s*>/g, "<input$1 />").replace(/<img([^>]*?)(?<!\/)\s*>/g, "<img$1 />");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'html-to-jsx'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">JSX to HTML · ورودی</label><textarea id="tool-input" spellcheck="false">&lt;button className=&quot;primary&quot; onClick={handleClick}&gt;Save&lt;/button&gt;</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="jsx-to-html";
 switch(slug){
     case "jsx-to-html": return input.replace(/className=/g, "class=").replace(/htmlFor=/g, "for=").replace(/\{([^{}]+)\}/g, "$1");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'jsx-to-html'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Tailwind Class Sorter · ورودی</label><textarea id="tool-input" spellcheck="false">text-white flex p-4 bg-slate-900 rounded-xl items-center gap-2</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="tailwind-class-sorter";
 switch(slug){
     case "tailwind-class-sorter": { const order = ["flex","grid","block","hidden","relative","absolute","items-","justify-","gap-","w-","h-","p-","px-","py-","m-","text-","font-","bg-","border","rounded-","shadow"]; return input.trim().split(/\s+/).sort((a,b) => { const ai=order.findIndex(x=>a.startsWith(x)); const bi=order.findIndex(x=>b.startsWith(x)); return (ai<0?99:ai)-(bi<0?99:bi) || a.localeCompare(b); }).join(" "); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'tailwind-class-sorter'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS to Tailwind · ورودی</label><textarea id="tool-input" spellcheck="false">display: flex; padding: 16px; border-radius: 12px; background-color: #0f172a;</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-to-tailwind";
 switch(slug){
     case "css-to-tailwind": return input.split(";").map((x) => x.trim()).filter(Boolean).map((x) => ({ "display: flex": "flex", "display: grid": "grid", "padding: 16px": "p-4", "border-radius: 12px": "rounded-xl", "background-color: #0f172a": "bg-slate-900" })[x] ?? "/* تبدیل دستی لازم است: " + x + " */").join(" ");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-to-tailwind'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Tailwind Config Generator · ورودی</label><textarea id="tool-input" spellcheck="false">#38bdf8</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="tailwind-config-generator";
 switch(slug){
     case "tailwind-config-generator": return "export const colors = {\n  brand: {\n    500: '" + input.trim() + "'\n  }\n};";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'tailwind-config-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">SVG to JSX · ورودی</label><textarea id="tool-input" spellcheck="false">&lt;svg viewBox=&quot;0 0 24 24&quot;&gt;&lt;path d=&quot;M5 12h14&quot; /&gt;&lt;/svg&gt;</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="svg-to-jsx";
 switch(slug){
     case "svg-to-jsx": return input.replace(/class=/g, "className=").replace(/stroke-width=/g, "strokeWidth=").replace(/fill-rule=/g, "fillRule=").replace(/clip-rule=/g, "clipRule=");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'svg-to-jsx'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Word Counter · ورودی</label><textarea id="tool-input" spellcheck="false">Build better interfaces with reusable React components.</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="word-counter";
 switch(slug){
     case "word-counter": return "Words: " + (input.trim().match(/\S+/g)?.length ?? 0) + "\nCharacters: " + input.length + "\nCharacters (no spaces): " + input.replace(/\s/g, "").length + "\nLines: " + (input ? input.split(/\r?\n/).length : 0);
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'word-counter'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Text Case Converter · ورودی</label><textarea id="tool-input" spellcheck="false">VFarzadV Developer Hub</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="text-case-converter";
 switch(slug){
     case "text-case-converter": return ["UPPERCASE: " + input.toUpperCase(), "lowercase: " + input.toLowerCase(), "Title Case: " + input.toLowerCase().replace(/\b\w/g, (x) => x.toUpperCase()), "camelCase: " + input.toLowerCase().replace(/[^\p{L}\p{N}]+(\p{L})/gu, (_, x) => x.toUpperCase()), "snake_case: " + input.trim().toLowerCase().replace(/\s+/g, "_")].join("\n");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'text-case-converter'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Slug Generator · ورودی</label><textarea id="tool-input" spellcheck="false">ابزارهای کاربردی برنامه نویسی فرزاد</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="slug-generator";
 switch(slug){
     case "slug-generator": return slugify(input);
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'slug-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Text Diff Checker · ورودی</label><textarea id="tool-input" spellcheck="false">Old text goes here
---
New text goes here</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="text-diff-checker";
 switch(slug){
     case "text-diff-checker": { const [a,b] = input.split("\n---\n"); const aa = a.split(/\s+/); const bb = (b ?? "").split(/\s+/); return "متن اول: " + aa.length + " واژه\nمتن دوم: " + bb.length + " واژه\n\n" + bb.filter((x) => !aa.includes(x)).map((x) => "+ " + x).join("\n"); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'text-diff-checker'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Duplicate Line Remover · ورودی</label><textarea id="tool-input" spellcheck="false">React
Next.js
React
TypeScript</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="duplicate-line-remover";
 switch(slug){
     case "duplicate-line-remover": return Array.from(new Set(input.split(/\r?\n/))).join("\n");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'duplicate-line-remover'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Markdown to HTML · ورودی</label><textarea id="tool-input" spellcheck="false"># Hello

This is **VFarzadV**.</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="markdown-to-html";
 switch(slug){
     case "markdown-to-html": return input.split(/\n/).map((line) => line.startsWith("### ") ? "<h3>" + escapeHtml(line.slice(4)) + "</h3>" : line.startsWith("## ") ? "<h2>" + escapeHtml(line.slice(3)) + "</h2>" : line.startsWith("# ") ? "<h1>" + escapeHtml(line.slice(2)) + "</h1>" : line.trim() ? "<p>" + escapeHtml(line).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") + "</p>" : "").join("\n");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'markdown-to-html'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Lorem Ipsum Generator · ورودی</label><textarea id="tool-input" spellcheck="false">3</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="lorem-ipsum-generator";
 switch(slug){
     case "lorem-ipsum-generator": return Array.from({ length: Math.min(20, Math.max(1, Number(input) || 3)) }, () => "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.").join("\n\n");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'lorem-ipsum-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">URL Parser · ورودی</label><textarea id="tool-input" spellcheck="false">https://dev.vfarzadv.ir/tools?category=css&amp;page=2</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="url-parser";
 switch(slug){
     case "url-parser": { const u = new URL(input); return JSON.stringify({ protocol:u.protocol, hostname:u.hostname, port:u.port, pathname:u.pathname, search:u.search, hash:u.hash, params:Object.fromEntries(u.searchParams) }, null, 2); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'url-parser'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Query String Parser · ورودی</label><textarea id="tool-input" spellcheck="false">?category=css&amp;page=2&amp;sort=latest</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="query-string-parser";
 switch(slug){
     case "query-string-parser": { const u = new URL(input.startsWith("?") ? "https://example.com/" + input : input); return JSON.stringify(Object.fromEntries(u.searchParams), null, 2); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'query-string-parser'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">cURL to Fetch · ورودی</label><textarea id="tool-input" spellcheck="false">curl -X GET &#39;https://api.example.com/users&#39; -H &#39;Accept: application/json&#39;</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="curl-to-fetch";
 switch(slug){
     case "curl-to-fetch": { const url = input.match(/https?:\/\/[^'"]+/)?.[0] ?? "https://api.example.com"; const method = input.match(/-X\s+(\w+)/)?.[1] ?? "GET"; return 'const response = await fetch("' + url + '", {\n  method: "' + method + '",\n  headers: { "Accept": "application/json" }\n});\nconst data = await response.json();'; }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'curl-to-fetch'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">cURL to Axios · ورودی</label><textarea id="tool-input" spellcheck="false">curl -X GET &#39;https://api.example.com/users&#39; -H &#39;Accept: application/json&#39;</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="curl-to-axios";
 switch(slug){
     case "curl-to-axios": { const url = input.match(/https?:\/\/[^'"]+/)?.[0] ?? "https://api.example.com"; const method = input.match(/-X\s+(\w+)/)?.[1]?.toLowerCase() ?? "get"; return 'const { data } = await axios.' + method + '("' + url + '");'; }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'curl-to-axios'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">HTTP Status Lookup · ورودی</label><textarea id="tool-input" spellcheck="false">404</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="http-status-lookup";
 switch(slug){
     case "http-status-lookup": { const codes = { "200":"OK — درخواست موفق", "201":"Created — منبع ساخته شد", "204":"No Content — بدون محتوا", "301":"Moved Permanently — انتقال دائمی", "302":"Found — انتقال موقت", "400":"Bad Request — درخواست نامعتبر", "401":"Unauthorized — احراز هویت لازم است", "403":"Forbidden — دسترسی ممنوع", "404":"Not Found — پیدا نشد", "429":"Too Many Requests — درخواست بیش از حد", "500":"Internal Server Error — خطای سرور", "502":"Bad Gateway — خطای Gateway", "503":"Service Unavailable — سرویس در دسترس نیست" }; return codes[input.trim()] ?? "کد در فهرست داخلی موجود نیست."; }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'http-status-lookup'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">HTTP Header Parser · ورودی</label><textarea id="tool-input" spellcheck="false">Content-Type: application/json
Cache-Control: no-cache</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="http-header-parser";
 switch(slug){
     case "http-header-parser": return JSON.stringify(Object.fromEntries(input.split(/\r?\n/).map((line) => line.match(/^([^:]+):\s*(.*)$/)).filter(Boolean).map((m) => [m[1].trim(), m[2].trim()])), null, 2);
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'http-header-parser'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Git Command Generator · ورودی</label><textarea id="tool-input" spellcheck="false">undo last commit</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="git-command-generator";
 switch(slug){
     case "git-command-generator": return "git status\ngit add .\ngit commit -m \"feat: update project\"\ngit push";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'git-command-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Gitignore Generator · ورودی</label><textarea id="tool-input" spellcheck="false">next</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="gitignore-generator";
 switch(slug){
     case "gitignore-generator": return ({ next: "node_modules/\n.next/\nout/\n.env*\n.DS_Store", react: "node_modules/\nbuild/\n.env*\n.DS_Store", node: "node_modules/\n.env\ncoverage/\n.DS_Store", python: "__pycache__/\n.venv/\n*.pyc\n.env" })[input.trim().toLowerCase()] ?? "node_modules/\n.env*\n.DS_Store\ncoverage/";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'gitignore-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Commit Message Generator · ورودی</label><textarea id="tool-input" spellcheck="false">Add developer tools workspace</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="commit-message-generator";
 switch(slug){
     case "commit-message-generator": return "feat: " + input.trim().toLowerCase().replace(/\s+/g, " ");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'commit-message-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Package.json Generator · ورودی</label><textarea id="tool-input" spellcheck="false">my-next-app</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="package-json-generator";
 switch(slug){
     case "package-json-generator": { const name = slugify(input) || "my-app"; return JSON.stringify({ name, version:"1.0.0", private:true, scripts:{ dev:"next dev", build:"next build", start:"next start", lint:"eslint" }, dependencies:{ next:"latest", react:"latest", "react-dom":"latest" } }, null, 2); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'package-json-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Semantic Version Calculator · ورودی</label><textarea id="tool-input" spellcheck="false">1.4.2</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="semantic-version-calculator";
 switch(slug){
     case "semantic-version-calculator": { const m=input.trim().match(/^(\d+)\.(\d+)\.(\d+)$/); if(!m) throw new Error("نسخه را با الگوی 1.2.3 وارد کن."); return "patch: " + m[1]+"."+m[2]+"."+(Number(m[3])+1)+"\nminor: "+m[1]+"."+(Number(m[2])+1)+".0\nmajor: "+(Number(m[1])+1)+".0.0"; }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'semantic-version-calculator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Box Shadow · ورودی</label><textarea id="tool-input" spellcheck="false">0 12px 30px rgba(56,189,248,.2)</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-box-shadow";
 switch(slug){
     case "css-box-shadow": return "box-shadow: " + input.trim() + ";";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-box-shadow'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Border Radius · ورودی</label><textarea id="tool-input" spellcheck="false">16</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-border-radius";
 switch(slug){
     case "css-border-radius": return "border-radius: " + (input.trim().includes("px") ? input.trim() : input.trim() + "px") + ";";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-border-radius'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Text Shadow · ورودی</label><textarea id="tool-input" spellcheck="false">0 2px 8px rgba(0,0,0,.35)</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-text-shadow";
 switch(slug){
     case "css-text-shadow": return "text-shadow: " + input.trim() + ";";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-text-shadow'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Transform · ورودی</label><textarea id="tool-input" spellcheck="false">rotate(8deg) scale(1.05)</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-transform";
 switch(slug){
     case "css-transform": return "transform: " + input.trim() + ";";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-transform'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Filter · ورودی</label><textarea id="tool-input" spellcheck="false">blur(2px) brightness(1.1)</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-filter";
 switch(slug){
     case "css-filter": return "filter: " + input.trim() + ";";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-filter'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Animation · ورودی</label><textarea id="tool-input" spellcheck="false">fadeIn</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-animation";
 switch(slug){
     case "css-animation": return "@keyframes " + (input.trim().replace(/[^a-zA-Z0-9_-]/g,"") || "fadeIn") + " { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }\n.animation { animation: " + (input.trim().replace(/[^a-zA-Z0-9_-]/g,"") || "fadeIn") + " .3s ease both; }";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-animation'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Transition · ورودی</label><textarea id="tool-input" spellcheck="false">all 250ms ease</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-transition";
 switch(slug){
     case "css-transition": return "transition: " + input.trim() + ";";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-transition'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Clip Path · ورودی</label><textarea id="tool-input" spellcheck="false">polygon(0 0, 100% 0, 85% 100%, 0 100%)</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-clip-path";
 switch(slug){
     case "css-clip-path": return "clip-path: " + input.trim() + ";";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-clip-path'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Background Pattern · ورودی</label><textarea id="tool-input" spellcheck="false">dots</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-background-pattern";
 switch(slug){
     case "css-background-pattern": return input.trim() === "lines" ? "background: repeating-linear-gradient(135deg, #0f172a 0 10px, #1e293b 10px 11px);" : "background-image: radial-gradient(#64748b 1px, transparent 1px); background-size: 16px 16px;";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-background-pattern'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Loader · ورودی</label><textarea id="tool-input" spellcheck="false">spin</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-loader-generator";
 switch(slug){
     case "css-loader-generator": return "@keyframes spin { to { transform: rotate(360deg); } }\n.loader { width: 32px; height: 32px; border: 3px solid #334155; border-top-color: #38bdf8; border-radius: 50%; animation: spin .8s linear infinite; }";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-loader-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Button · ورودی</label><textarea id="tool-input" spellcheck="false">primary</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-button-generator";
 switch(slug){
     case "css-button-generator": return ".button { padding: 10px 18px; border: 0; border-radius: 12px; background: linear-gradient(135deg,#38bdf8,#6366f1); color: #020617; font-weight: 700; cursor: pointer; }";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-button-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">CSS Neumorphism · ورودی</label><textarea id="tool-input" spellcheck="false">12</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="css-neumorphism";
 switch(slug){
     case "css-neumorphism": return "box-shadow: " + input.trim() + "px " + input.trim() + "px " + (Number(input)||12)*2 + "px #080d18, -" + input.trim() + "px -" + input.trim() + "px " + (Number(input)||12)*2 + "px #18243a;";
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'css-neumorphism'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Color Palette Generator · ورودی</label><textarea id="tool-input" spellcheck="false">#38bdf8</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="color-palette-generator";
 switch(slug){
     case "color-palette-generator": { const [r,g,b]=hexToRgb(input); return Array.from({length:5},(_,i)=>{const f=.35+i*.16;return "#" + [r,g,b].map(v=>Math.round(v*f).toString(16).padStart(2,"0")).join("");}).join("\n"); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'color-palette-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">HEX / RGB Converter · ورودی</label><textarea id="tool-input" spellcheck="false">#38bdf8</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="hex-rgb-converter";
 switch(slug){
     case "hex-rgb-converter": { const [r,g,b]=hexToRgb(input); return "rgb("+r+", "+g+", "+b+")"; }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'hex-rgb-converter'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">HEX / HSL Converter · ورودی</label><textarea id="tool-input" spellcheck="false">#38bdf8</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="hex-hsl-converter";
 switch(slug){
     case "hex-hsl-converter": { const [r0,g0,b0]=hexToRgb(input); const r=r0/255,g=g0/255,b=b0/255,max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min; let h=0; const l=(max+min)/2; let s=0; if(d){s=d/(1-Math.abs(2*l-1));switch(max){case r:h=((g-b)/d)%6;break;case g:h=(b-r)/d+2;break;default:h=(r-g)/d+4;}h*=60;if(h<0)h+=360;} return "hsl("+Math.round(h)+", "+Math.round(s*100)+"%, "+Math.round(l*100)+"%)"; }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'hex-hsl-converter'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Color Shades Generator · ورودی</label><textarea id="tool-input" spellcheck="false">#38bdf8</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="color-shades-generator";
 switch(slug){
     case "color-shades-generator": { const [r,g,b]=hexToRgb(input); return Array.from({length:9},(_,i)=>{const f=i/8;return "#" + [r,g,b].map(v=>Math.round(255-(255-v)*f).toString(16).padStart(2,"0")).join("");}).join("\n"); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'color-shades-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Random Color Generator · ورودی</label><textarea id="tool-input" spellcheck="false">5</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="random-color-generator";
 switch(slug){
     case "random-color-generator": return Array.from({length:Math.min(30,Math.max(1,Number(input)||5))},()=>"#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0")).join("\n");
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'random-color-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Complementary Color Finder · ورودی</label><textarea id="tool-input" spellcheck="false">#38bdf8</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="complementary-color-finder";
 switch(slug){
     case "complementary-color-finder": { const [r,g,b]=hexToRgb(input); return "#"+[255-r,255-g,255-b].map(v=>v.toString(16).padStart(2,"0")).join(""); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'complementary-color-finder'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Tailwind Color Generator · ورودی</label><textarea id="tool-input" spellcheck="false">#38bdf8</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="tailwind-color-generator";
 switch(slug){
     case "tailwind-color-generator": { const [r,g,b]=hexToRgb(input); return "brand: {\n  500: \"" + input.trim() + "\",\n  600: \"rgb(" + [r,g,b].map(v=>Math.round(v*.85)).join(" ") + ")\",\n}"; }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'tailwind-color-generator'
on conflict (tool_id, version) do nothing;

insert into public.tool_versions (tool_id, version, html_code, css_code, js_code, status, changelog)
select id, 1, $html$<main class="workspace"><section class="panel"><label class="label" for="tool-input">Color Blindness Simulator · ورودی</label><textarea id="tool-input" spellcheck="false">#38bdf8</textarea><button id="run-tool" type="button">اجرای ابزار</button><div id="error" role="alert"></div></section><section class="panel"><label class="label" for="tool-output">خروجی</label><pre id="tool-output">برای مشاهده نتیجه، اجرای ابزار را انتخاب کن.</pre></section></main>$html$, $css$:root{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e2e8f0;background:#0b1220}*{box-sizing:border-box}body{margin:0;padding:24px;background:#0b1220}.workspace{max-width:1100px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{min-width:0;padding:20px;border:1px solid #263449;border-radius:16px;background:#111c2e}.label{display:block;margin:0 0 10px;color:#94a3b8;font-size:13px}textarea,pre{width:100%;min-height:300px;margin:0;padding:15px;border:1px solid #29384e;border-radius:12px;background:#07101f;color:#dbeafe;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}button{margin-top:14px;padding:11px 18px;border:0;border-radius:10px;background:#38bdf8;color:#082032;font-weight:700;cursor:pointer}#error{margin-top:12px;color:#fca5a5;white-space:pre-wrap}@media(max-width:760px){body{padding:12px}.workspace{grid-template-columns:1fr}.panel{padding:14px}}$css$, $js$function hexToRgb(hex){const value=hex.replace("#","").trim();if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value))throw new Error("کد HEX معتبر وارد کن.");const full=value.length===3?value.split("").map(x=>x+x).join(""):value;return[0,2,4].map(i=>parseInt(full.slice(i,i+2),16));}
function escapeHtml(value){return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");}
function slugify(value){return value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");}
function runTool(input){
 const parsed=()=>JSON.parse(input);
 const slug="color-blindness-simulator";
 switch(slug){
     case "color-blindness-simulator": { const [r,g,b]=hexToRgb(input); return "Original RGB: "+[r,g,b].join(", ")+"\nProtanopia approximation: "+[.567*r+.433*g,.558*r+.442*g,.242*g+.758*b].map(Math.round).join(", ")+"\nDeuteranopia approximation: "+[.625*r+.375*g,.7*r+.3*g,.3*g+.7*b].map(Math.round).join(", "); }
 default: throw new Error("ابزار ناشناخته است.");
 }
}
document.getElementById("run-tool").addEventListener("click",()=>{const input=document.getElementById("tool-input").value;const output=document.getElementById("tool-output");const error=document.getElementById("error");try{output.textContent=String(runTool(input));error.textContent="";}catch(e){output.textContent="";error.textContent=e instanceof Error?e.message:"خطای ناشناخته";}});
document.getElementById("run-tool").click();$js$, 'draft', 'انتقال اولیه از ماژول اجرایی قبلی؛ نسخه نیازمند بررسی پیش از انتشار'
from public.tools where slug = 'color-blindness-simulator'
on conflict (tool_id, version) do nothing;

commit;
