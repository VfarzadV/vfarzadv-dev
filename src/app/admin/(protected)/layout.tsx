import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  Component,
  FolderKanban,
  History,
  Tags,
  ImageIcon,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { requireAdminUser } from "@/lib/auth-guard";
import { logoutAdmin } from "@/actions/auth";

const navItems = [
  { href: "/admin/dashboard", label: "داشبورد", icon: LayoutDashboard },
  { href: "/admin/articles", label: "مقالات ژورنال", icon: FileText },
  { href: "/admin/components", label: "کامپوننت‌ها", icon: Component },
  { href: "/admin/projects", label: "پروژه‌ها", icon: FolderKanban },
  { href: "/admin/changelog", label: "تغییرات (Changelog)", icon: History },
  { href: "/admin/tags", label: "دسته‌ها و تگ‌ها", icon: Tags },
  { href: "/admin/media", label: "رسانه‌ها", icon: ImageIcon },
];

export const instant = false;

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdminUser();

  return (
    <div dir="rtl" className="min-h-screen bg-slate-950 text-slate-100 flex">
      <aside className="w-64 bg-slate-900 border-l border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-slate-800">
            <Link href="/admin/dashboard" className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span className="font-bold text-base tracking-tight text-white">
                VfarzadV Admin
              </span>
            </Link>
            <p className="text-xs text-slate-400 mt-1.5 truncate" dir="ltr">
              {user.email}
            </p>
          </div>

          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
                >
                  <Icon className="w-4 h-4 text-sky-400" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs text-slate-400 hover:text-sky-400 hover:bg-slate-800/50 transition-colors"
          >
            <span>مشاهده سایت عمومی</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <form action={logoutAdmin}>
            <button
              type="submit"
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج از حساب</span>
            </button>
          </form>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}