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
  {
    slug: "css-layout-builder",
    title: "CSS Grid & Flexbox Builder",
    subtitle: "Visual CSS Layout Generator",
    description:
      "چیدمان Grid یا Flexbox را تنظیم کنید، پیش‌نمایش بگیرید و CSS آماده کپی کنید.",
    badge: "CSS Layout",
  },
  {
    slug: "css-gradient-generator",
    title: "CSS Gradient Generator",
    subtitle: "Live Gradient Preview",
    description:
      "رنگ‌ها و زاویهٔ گرادیان را تنظیم کنید و کد CSS آن را دریافت کنید.",
    badge: "CSS",
  },
  {
    slug: "color-contrast-checker",
    title: "Color Contrast Checker",
    subtitle: "WCAG Contrast Checker",
    description:
      "کنتراست متن و پس‌زمینه را بررسی کنید و نتیجهٔ استانداردهای WCAG را ببینید.",
    badge: "Accessibility",
  },
  {
    slug: "css-clamp-generator",
    title: "CSS Clamp Generator",
    subtitle: "Fluid Typography & Spacing",
    description:
      "برای تایپوگرافی و فاصله‌گذاری واکنش‌گرا، مقدارهای CSS clamp() بسازید.",
    badge: "Responsive CSS",
  },
];

export function getToolBySlug(slug: string): DeveloperToolMeta | undefined {
  return DEVELOPER_TOOLS.find((tool) => tool.slug === slug);
}
