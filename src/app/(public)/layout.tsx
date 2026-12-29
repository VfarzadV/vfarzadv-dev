import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/search/CommandPalette";
import CookieConsent from "@/components/layout/CookieConsent";
import ScrollProgress from "@/components/motion/ScrollProgress";
import AccountFloatingButton from "@/components/layout/AccountFloatingButton";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="public-3d flex min-h-screen flex-col text-slate-100">
      <ScrollProgress />
      <a
        href="#main-content"
        className="fixed right-4 top-3 z-100 -translate-y-20 rounded-lg bg-sky-400 px-4 py-2 text-sm font-bold text-slate-950 transition focus:translate-y-0"
      >
        رفتن به محتوای اصلی
      </a>
      <Navbar />
      <CommandPalette />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer />
      <CookieConsent />
      <AccountFloatingButton />
    </div>
  );
}
