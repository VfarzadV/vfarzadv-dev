import Image from "next/image";
import Link from "next/link";
import { UserRound } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AccountFloatingButton() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile: {
    username: string;
    display_name: string;
    avatar_url: string | null;
  } | null = null;

  if (user) {
    const { data } = await supabase
      .from("profiles")
      .select("username, display_name, avatar_url")
      .eq("id", user.id)
      .maybeSingle();

    profile = data;
  }

  const href = user ? "/profile" : "/login";
  const label = user
    ? profile?.display_name || profile?.username || "پروفایل من"
    : "ورود به حساب کاربری";

  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/30 bg-slate-950/90 p-1.5 shadow-[0_8px_30px_rgba(2,132,199,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/60 hover:shadow-[0_12px_35px_rgba(2,132,199,0.3)] sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
    >
      <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-sky-400/20 to-indigo-500/20 text-sky-300">
        {user && profile?.avatar_url ? (
          <Image
            src={profile.avatar_url}
            alt={label}
            fill
            sizes="64px"
            unoptimized
            className="object-cover"
          />
        ) : (
          <UserRound className="h-6 w-6 transition-transform duration-300 group-hover:scale-110 sm:h-7 sm:w-7" />
        )}
      </span>

      <span className="pointer-events-none absolute -left-2 top-1/2 -translate-x-full -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-slate-950/95 px-3 py-2 text-xs font-medium text-slate-200 opacity-0 shadow-xl transition-all duration-200 group-hover:-translate-x-[calc(100%+4px)] group-hover:opacity-100">
        {user ? "پروفایل من" : "ورود به حساب"}
      </span>

      {user && (
        <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-slate-950 bg-emerald-400" />
      )}
    </Link>
  );
}