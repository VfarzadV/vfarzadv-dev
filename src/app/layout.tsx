import type { Metadata } from "next";
import { Vazirmatn, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dev.vfarzadv.ir";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  title: {
    default: "VfarzadV Dev | پلتفرم فنی و آزمایشگاه فرانت‌اند فرزاد وطن‌دوست",
    template: "%s | VfarzadV Dev",
  },
  description:
    "ژورنال تخصصی، ابزارهای کاربردی برنامه‌نویسی، کتابخانه کامپوننت‌های React و Tailwind CSS و پروژه‌های فرزاد وطن‌دوست (Farzad Vatandoust).",
  authors: [{ name: "Farzad Vatandoust", url: "https://vfarzadv.ir" }],
  creator: "Farzad Vatandoust",
  publisher: "VfarzadV",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}