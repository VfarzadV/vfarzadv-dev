import { codeToHtml } from "shiki";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split("\n");
  const headings: TocHeading[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("### ")) {
      const text = trimmed.slice(4).trim();
      const id = createHeadingId(text);
      if (text) headings.push({ id, text, level: 3 });
    } else if (trimmed.startsWith("## ")) {
      const text = trimmed.slice(3).trim();
      const id = createHeadingId(text);
      if (text) headings.push({ id, text, level: 2 });
    }
  }

  return headings;
}

export function createHeadingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u0600-\u06FF\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export interface RenderedBlock {
  type: "heading2" | "heading3" | "paragraph" | "code";
  id?: string;
  text?: string;
  html?: string;
  lang?: string;
  rawCode?: string;
}

export async function parseMarkdownBlocks(
  markdown: string
): Promise<RenderedBlock[]> {
  const lines = markdown.split("\n");
  const blocks: RenderedBlock[] = [];
  let inCodeBlock = false;
  let codeLang = "ts";
  let codeLines: string[] = [];
  let paragraphLines: string[] = [];

  function flushParagraph() {
    if (paragraphLines.length > 0) {
      const text = paragraphLines.join("\n").trim();
      if (text) {
        blocks.push({ type: "paragraph", text });
      }
      paragraphLines = [];
    }
  }

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      flushParagraph();
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLang = trimmed.slice(3).trim() || "ts";
        codeLines = [];
      } else {
        inCodeBlock = false;
        const rawCode = codeLines.join("\n");
        let highlighted = "";
        try {
          highlighted = await codeToHtml(rawCode, {
            lang: codeLang,
            theme: "tokyo-night",
          });
        } catch {
          highlighted = `<pre><code>${escapeHtml(rawCode)}</code></pre>`;
        }
        blocks.push({
          type: "code",
          html: highlighted,
          lang: codeLang,
          rawCode,
        });
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    if (trimmed.startsWith("## ")) {
      flushParagraph();
      const text = trimmed.slice(3).trim();
      blocks.push({
        type: "heading2",
        id: createHeadingId(text),
        text,
      });
      continue;
    }

    if (trimmed.startsWith("### ")) {
      flushParagraph();
      const text = trimmed.slice(4).trim();
      blocks.push({
        type: "heading3",
        id: createHeadingId(text),
        text,
      });
      continue;
    }

    if (trimmed === "") {
      flushParagraph();
    } else {
      paragraphLines.push(line);
    }
  }

  flushParagraph();
  return blocks;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}