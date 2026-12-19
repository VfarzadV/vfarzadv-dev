import type { Metadata } from "next";
import { Vazirmatn, JetBrains_Mono } from "next/font/google";
import JsonLd from "@/components/seo/JsonLd";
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
  applicationName: "VfarzadV Dev",
  authors: [{ name: "Farzad Vatandoust", url: "https://vfarzadv.ir" }],
  creator: "Farzad Vatandoust",
  publisher: "VfarzadV",
  category: "technology",
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: siteUrl,
    siteName: "VfarzadV Dev",
    title: "VfarzadV Dev | آموزش و آزمایشگاه مهندسی فرانت‌اند",
    description:
      "ژورنال تخصصی، ابزارهای توسعه، کامپوننت‌های React و Next.js و پروژه‌های فرزاد وطن‌دوست.",
    images: [{ url: "/mypic.jpg", width: 1200, height: 630, alt: "فرزاد وطن‌دوست" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VfarzadV Dev",
    description: "ژورنال، ابزارها و آزمایشگاه مهندسی فرانت‌اند",
    images: ["/mypic.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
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
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": `${siteUrl}/#person`,
                name: "Farzad Vatandoust",
                alternateName: "فرزاد وطن‌دوست",
                url: "https://vfarzadv.ir",
                image: `${siteUrl}/mypic.jpg`,
                jobTitle: "Frontend Developer",
                knowsAbout: [
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "Frontend Architecture",
                  "Technical SEO",
                ],
                sameAs: [
                  "https://github.com/VfarzadV",
                  "https://medium.com/@vfarzadv",
                  "https://www.linkedin.com/in/vfarzadv",
                  "https://stackoverflow.com/users/33365399/vfarzadv",
                ],
              },
              {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                url: siteUrl,
                name: "VfarzadV Dev",
                inLanguage: "fa-IR",
                publisher: { "@id": `${siteUrl}/#person` },
              },
            ],
          }}
        />
        {children}
      </body>
    </html>
  );
}