export interface DeveloperToolMeta {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export const DEVELOPER_TOOLS: DeveloperToolMeta[] = [
  {
    slug: "json-to-typescript",
    title: "JSON to TypeScript",
    subtitle: "Formatter & Interface Generator",
    description:
      "اعتبارسنجی و فرمت‌دهی JSON و تولید خودکار Interfaceهای تمیز TypeScript.",
    badge: "TypeScript",
  },
  {
    slug: "glass-shadow-generator",
    title: "Glass & Shadow Generator",
    subtitle: "Tailwind CSS Surface Builder",
    description:
      "تنظیم شفافیت، Blur و سایه چندلایه با پیش‌نمایش زنده و خروجی آماده Tailwind.",
    badge: "Tailwind UI",
  },
  {
    slug: "meta-og-preview",
    title: "Meta & Open Graph Preview",
    subtitle: "Search & Social Card Inspector",
    description:
      "پیش‌نمایش نحوه نمایش لینک در گوگل، تلگرام و X به همراه تگ‌های Meta و Open Graph.",
    badge: "Technical SEO",
  },
  {
    slug: "code-playground",
    title: "Code Playground",
    subtitle: "Live HTML, CSS & JS Runner",
    description:
      "محیط تست سریع کدهای HTML، CSS و JavaScript در مرورگر با iframe ایزوله.",
    badge: "Sandbox",
  },
];

export function getToolBySlug(slug: string): DeveloperToolMeta | undefined {
  return DEVELOPER_TOOLS.find((tool) => tool.slug === slug);
}
