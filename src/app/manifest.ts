import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VfarzadV Dev",
    short_name: "VF Dev",
    description: "ژورنال، ابزارها و کامپوننت‌های توسعه فرانت‌اند",
    start_url: "/",
    display: "standalone",
    background_color: "#080d1a",
    theme_color: "#38bdf8",
    lang: "fa",
    dir: "rtl",
    icons: [
      { src: "/pwa-192.png", sizes: "192x192", type: "image/png" },
      { src: "/pwa-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
