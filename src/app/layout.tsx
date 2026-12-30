import type { Metadata } from "next";
import { Vazirmatn, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import JsonLd from "@/components/seo/JsonLd";
import FloatingToolbar from "@/components/layout/FloatingToolbar";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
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
    images: [
      { url: "/mypic.jpg", width: 1200, height: 630, alt: "فرزاد وطن‌دوست" },
    ],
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
    icon: [
      {
        url: "/favicon/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "/favicon/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
    apple: [
      {
        url: "/favicon/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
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
      data-scroll-behavior="smooth"
      data-theme="dark"
      className={`${vazirmatn.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen text-slate-100 font-sans antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": `${siteUrl}/#person`,
                name: "فرزاد وطن‌دوست, Farzad Vatandoust",
                alternateName: ["Farzad Vatandoust", "VfarzadV", "vfarzadv"],
                url: "https://vfarzadv.ir",
                image: `${siteUrl}/mypic.jpg`,
                jobTitle:
                  "توسعه‌دهنده فرانت‌اند, frontend developer, Technical Content Creator",
                description:
                  "توسعه‌دهنده فرانت‌اند و تولیدکننده محتوای فنی, متخصص React، Next.js و Tailwind CSS",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Tehran",
                  addressCountry: "IR",
                },
                knowsAbout: [
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "Frontend Architecture",
                  "Technical SEO",
                ],
                sameAs: [
                  "https://vfarzadv.github.io/",
                  "https://github.com/vfarzadv",
                  "https://codepen.io/vfarzadv",
                  "https://dev.to/vfarzadv",
                  "https://hashnode.com/@vfarzadv",
                  "https://virgool.io/@vfarzadv",
                  "https://medium.com/@vfarzadv",
                  "https://medium.com/vfarzadv",
                  "https://www.linkedin.com/in/vfarzadv",
                  "https://stackoverflow.com/users/33365399/vfarzadv",
                  "https://app.daily.dev/vfarzadv",
                  "https://x.com/vfarzadv",
                  "https://www.threads.net/@vfarzadv",
                  "https://www.youtube.com/@vfarzadv",
                  "https://www.instagram.com/vfarzadv",
                  "https://www.facebook.com/vfarzadv",
                  "https://t.me/vfarzadv",
                  "https://t.me/vfarzadv_ir",
                  "https://www.aparat.com/VfarzadV",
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
        <FloatingToolbar />
        <Script id="vfarzadv-theme-preference" strategy="beforeInteractive">
          {`try {
            const savedTheme = localStorage.getItem("vfarzadv-theme");
            if (savedTheme === "light" || savedTheme === "dark") {
              document.documentElement.dataset.theme = savedTheme;
              document.documentElement.classList.toggle("dark", savedTheme === "dark");
            }
          } catch {
            document.documentElement.dataset.theme = "dark";
          }`}
        </Script>
      </body>
    </html>
  );
}
