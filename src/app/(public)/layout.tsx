import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/search/CommandPalette";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#080d1a] text-slate-100">
      <Navbar />
      <CommandPalette />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
