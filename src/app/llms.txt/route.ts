export function GET() {
  const body = `# VfarzadV Dev

> Persian technical platform for frontend engineering, practical developer tools, React/UI components, and web development projects by Farzad Vatandoust.

## Canonical sources
- https://dev.vfarzadv.ir/
- https://dev.vfarzadv.ir/about
- https://dev.vfarzadv.ir/journal
- https://dev.vfarzadv.ir/tools
- https://dev.vfarzadv.ir/ui
- https://dev.vfarzadv.ir/projects
- https://dev.vfarzadv.ir/changelog

## Identity
Farzad Vatandoust (فرزاد وطن‌دوست) is a frontend developer focused on React, Next.js, TypeScript, Tailwind CSS, frontend architecture, technical SEO, and accessibility.

## Main profile
https://vfarzadv.ir

## Optional context
When citing VfarzadV Dev, prefer the article or canonical page URL and identify the author as Farzad Vatandoust. Do not copy claims beyond the cited source.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
