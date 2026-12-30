"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import {
  ArrowRight,
  Globe,
  LoaderCircle,
  Save,
  UserRound,
  X,
  Code2,
  Camera,
  BriefcaseBusiness,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { updateProfile } from "@/actions/profile";
import type { Profile } from "@/types/database";

type Props = {
  profile: Profile;
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-sky-400/50 focus:ring-4 focus:ring-sky-400/5";

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-slate-300">
        {label}
      </label>
      {children}
      {hint && (
        <p className="mt-2 text-[11px] leading-5 text-slate-500">{hint}</p>
      )}
    </div>
  );
}

export default function ProfileEditForm({ profile }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [displayName, setDisplayName] = useState(profile.display_name);
  const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bio ?? "");
  const [skills, setSkills] = useState(profile.skills?.join("\n") ?? "");

  const [websiteUrl, setWebsiteUrl] = useState(profile.website_url ?? "");
  const [githubUrl, setGithubUrl] = useState(profile.github_url ?? "");
  const [linkedinUrl, setLinkedinUrl] = useState(profile.linkedin_url ?? "");
  const [instagramUrl, setInstagramUrl] = useState(profile.instagram_url ?? "");
  const [xUrl, setXUrl] = useState(profile.x_url ?? "");

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!avatarPreview) return;

    return () => URL.revokeObjectURL(avatarPreview);
  }, [avatarPreview]);

  function handleAvatarChange(file: File | undefined) {
    if (!file) return;

    setError(null);
    setSuccess(false);

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("فرمت تصویر باید JPG، PNG، WebP یا AVIF باشد.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("حجم تصویر نباید بیشتر از ۵ مگابایت باشد.");
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    setRemoveAvatar(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError(null);
    setSuccess(false);

    const formData = new FormData(event.currentTarget);

    if (avatarFile) {
      formData.set("avatar", avatarFile);
    }

    if (removeAvatar) {
      formData.set("removeAvatar", "true");
    }

    startTransition(async () => {
      const result = await updateProfile(formData);

      if (result.error) {
        setError(result.error);
        return;
      }

      setSuccess(true);
      setAvatarFile(null);
      setAvatarPreview(null);
      setRemoveAvatar(false);

      router.refresh();
    });
  }

  const currentAvatar = removeAvatar
    ? null
    : avatarPreview || profile.avatar_url;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Avatar */}
      <section className="iso-surface rounded-3xl p-5 sm:p-7">
        <div className="mb-6">
          <h2 className="text-base font-bold text-white">تصویر پروفایل</h2>
          <p className="mt-2 text-xs leading-6 text-slate-400">
            تصویر حساب خود را انتخاب کنید. فرمت‌های JPG، PNG، WebP و AVIF
            پشتیبانی می‌شوند.
          </p>
        </div>

        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <div className="relative grid h-28 w-28 shrink-0 place-items-center overflow-hidden rounded-[26px] border border-sky-400/20 bg-slate-950">
            {currentAvatar ? (
              <Image
                src={currentAvatar}
                alt="پیش‌نمایش تصویر پروفایل"
                fill
                sizes="112px"
                unoptimized
                className="object-cover"
              />
            ) : (
              <UserRound className="h-10 w-10 text-sky-300" />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <label className="iso-button inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-sky-400 px-4 text-xs font-bold text-slate-950">
              <Camera className="h-4 w-4" />
              انتخاب تصویر
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                className="sr-only"
                onChange={(event) =>
                  handleAvatarChange(event.target.files?.[0])
                }
              />
            </label>

            {(profile.avatar_url || avatarFile) && (
              <button
                type="button"
                onClick={() => {
                  setAvatarFile(null);
                  setAvatarPreview(null);
                  setRemoveAvatar(true);
                }}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-red-400/20 px-4 text-xs font-semibold text-red-300 transition hover:bg-red-500/10"
              >
                <X className="h-4 w-4" />
                حذف تصویر
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Basic information */}
      <section className="iso-surface rounded-3xl p-5 sm:p-7">
        <div className="mb-6">
          <h2 className="text-base font-bold text-white">اطلاعات اصلی</h2>
          <p className="mt-2 text-xs leading-6 text-slate-400">
            اطلاعات هویتی و توضیحات کوتاه پروفایل.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="نام نمایشی">
            <input
              name="displayName"
              required
              minLength={2}
              maxLength={40}
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
              className={inputClass}
              placeholder="نام شما"
            />
          </Field>

          <Field
            label="Username"
            hint="فقط حروف انگلیسی کوچک، عدد و زیرخط؛ بین ۳ تا ۲۴ کاراکتر."
          >
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-sky-400">
                @
              </span>
              <input
                name="username"
                required
                minLength={3}
                maxLength={24}
                pattern="[a-zA-Z0-9_]{3,24}"
                dir="ltr"
                value={username}
                onChange={(event) =>
                  setUsername(event.target.value.toLowerCase())
                }
                className={`${inputClass} pl-9`}
                placeholder="username"
              />
            </div>
          </Field>

          <div className="sm:col-span-2">
            <Field label="Bio" hint="حداکثر ۱۶۰ کاراکتر.">
              <textarea
                name="bio"
                rows={4}
                maxLength={160}
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                className={`${inputClass} resize-y`}
                placeholder="کمی درباره خودتان و علایقتان بنویسید..."
              />
              <p className="mt-2 text-left text-[11px] text-slate-500">
                {bio.length}/160
              </p>
            </Field>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="iso-surface rounded-3xl p-5 sm:p-7">
        <h2 className="text-base font-bold text-white">
          مهارت‌ها و تکنولوژی‌ها
        </h2>
        <p className="mt-2 text-xs leading-6 text-slate-400">
          هر مهارت را در یک خط وارد کنید. حداکثر ۲۰ مهارت.
        </p>

        <textarea
          name="skills"
          rows={5}
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
          className={`${inputClass} mt-5 resize-y`}
          placeholder={"React.js\nNext.js\nTypeScript\nTailwind CSS"}
        />
      </section>

      {/* Links */}
      <section className="iso-surface rounded-3xl p-5 sm:p-7">
        <div className="mb-6">
          <h2 className="text-base font-bold text-white">لینک‌های حرفه‌ای</h2>
          <p className="mt-2 text-xs leading-6 text-slate-400">
            آدرس وب‌سایت و حساب‌های حرفه‌ای خود را اضافه کنید.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="وب‌سایت شخصی">
            <div className="relative">
              <Globe className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                name="websiteUrl"
                type="url"
                dir="ltr"
                value={websiteUrl}
                onChange={(event) => setWebsiteUrl(event.target.value)}
                className={`${inputClass} pr-11`}
                placeholder="https://example.com"
              />
            </div>
          </Field>

          <Field label="GitHub">
            <div className="relative">
              <Code2 className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                name="githubUrl"
                type="url"
                dir="ltr"
                value={githubUrl}
                onChange={(event) => setGithubUrl(event.target.value)}
                className={`${inputClass} pr-11`}
                placeholder="https://github.com/username"
              />
            </div>
          </Field>

          <Field label="LinkedIn">
            <div className="relative">
              <BriefcaseBusiness className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                name="linkedinUrl"
                type="url"
                dir="ltr"
                value={linkedinUrl}
                onChange={(event) => setLinkedinUrl(event.target.value)}
                className={`${inputClass} pr-11`}
                placeholder="https://linkedin.com/in/username"
              />
            </div>
          </Field>

          <Field label="Instagram">
            <div className="relative">
              <Camera className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                name="instagramUrl"
                type="url"
                dir="ltr"
                value={instagramUrl}
                onChange={(event) => setInstagramUrl(event.target.value)}
                className={`${inputClass} pr-11`}
                placeholder="https://instagram.com/username"
              />
            </div>
          </Field>

          <Field label="X (Twitter)">
            <input
              name="xUrl"
              type="url"
              dir="ltr"
              value={xUrl}
              onChange={(event) => setXUrl(event.target.value)}
              className={inputClass}
              placeholder="https://x.com/username"
            />
          </Field>
        </div>
      </section>

      {/* Feedback */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm leading-7 text-red-300"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
        >
          اطلاعات پروفایل با موفقیت ذخیره شد.
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:justify-end">
        <Link
          href="/profile"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/10 px-6 text-sm font-semibold text-slate-300 transition hover:bg-white/5"
        >
          <ArrowRight className="h-4 w-4" />
          بازگشت
        </Link>

        <button
          type="submit"
          disabled={isPending}
          className="iso-button inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-sky-400 px-7 text-sm font-bold text-slate-950 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {isPending ? "در حال ذخیره..." : "ذخیره تغییرات"}
        </button>
      </div>
    </form>
  );
}
