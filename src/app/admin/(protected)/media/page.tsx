"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { Upload, Copy, Check, Trash2, ImageIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface StorageFile {
  name: string;
  id: string | null;
}

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const IMAGE_EXTENSIONS = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
  ["image/avif", "avif"],
]);

export default function AdminMediaPage() {
  const [files, setFiles] = useState<StorageFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

  function getPublicUrl(fileName: string) {
    return `${supabaseUrl}/storage/v1/object/public/media/${fileName}`;
  }

  async function loadFiles() {
    const supabase = createClient();
    const { data, error: listError } = await supabase.storage
      .from("media")
      .list("", { limit: 60, sortBy: { column: "created_at", order: "desc" } });

    if (listError) {
      setError("خطا در دریافت لیست فایل‌ها از Storage.");
      return;
    }

    const filtered = (data ?? []).filter((item) => item.name !== ".emptyFolderPlaceholder");
    setFiles(filtered);
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialFiles() {
      const supabase = createClient();
      const { data, error: listError } = await supabase.storage
        .from("media")
        .list("", { limit: 60, sortBy: { column: "created_at", order: "desc" } });

      if (cancelled) return;
      if (listError) {
        setError("خطا در دریافت لیست فایل‌ها از Storage.");
        return;
      }

      const filtered = (data ?? []).filter(
        (item) => item.name !== ".emptyFolderPlaceholder",
      );
      setFiles(filtered);
    }

    void loadInitialFiles();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setMessage(null);
    setError(null);

    const extension = IMAGE_EXTENSIONS.get(file.type);
    if (!extension) {
      setError(
        "فقط تصاویر JPEG، PNG، WebP، GIF و AVIF مجاز هستند؛ SVG پشتیبانی نمی‌شود.",
      );
      e.target.value = "";
      return;
    }

    if (file.size === 0) {
      setError("فایل تصویر خالی است.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setError("حداکثر حجم مجاز برای هر تصویر ۵ مگابایت است.");
      e.target.value = "";
      return;
    }

    setUploading(true);

    const safeName = `${crypto.randomUUID()}.${extension}`;

    try {
      const supabase = createClient();
      const { error: uploadError } = await supabase.storage
        .from("media")
        .upload(safeName, file, {
          cacheControl: "3600",
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        console.error("Supabase media upload failed", uploadError);
        const statusCode =
          uploadError.statusCode ?? String(uploadError.status ?? "");
        const details = `${statusCode ? ` (${statusCode})` : ""}: ${uploadError.message}`;

        if (
          uploadError.status === 403 ||
          /row-level security|unauthorized/i.test(uploadError.message)
        ) {
          setError(
            "مجوز آپلود رد شد. migration مربوط به RLS در Supabase را اجرا و ورود ادمین را بررسی کنید.",
          );
        } else if (
          uploadError.status === 413 ||
          /too large|payload too large|file size/i.test(uploadError.message)
        ) {
          setError(`حجم فایل از حد مجاز ۵ مگابایت بیشتر است${details}`);
        } else if (/mime|content.?type|unsupported media/i.test(uploadError.message)) {
          setError(`نوع فایل در تنظیمات Bucket مجاز نیست${details}`);
        } else {
          setError(`آپلود فایل ناموفق بود${details}`);
        }

        return;
      }
    } catch (cause) {
      console.error("Media upload request failed", cause);
      setError(
        cause instanceof Error
          ? `درخواست آپلود ناموفق بود: ${cause.message}`
          : "درخواست آپلود ناموفق بود؛ جزئیات بیشتر در لاگ مرورگر موجود است.",
      );
      return;
    } finally {
      setUploading(false);
      e.target.value = "";
    }

    setMessage("تصویر با موفقیت آپلود شد.");
    await loadFiles();
  }

  function handleDelete(fileName: string) {
    setMessage(null);
    setError(null);

    startTransition(async () => {
      const supabase = createClient();
      const { error: delError } = await supabase.storage
        .from("media")
        .remove([fileName]);

      if (delError) {
        setError("خطا در حذف فایل.");
        return;
      }

      setMessage("فایل حذف شد.");
      await loadFiles();
    });
  }

  function handleCopy(fileName: string) {
    const url = getPublicUrl(fileName);
    navigator.clipboard.writeText(url);
    setCopiedName(fileName);
    setTimeout(() => setCopiedName(null), 2000);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">مدیریت رسانه‌ها</h1>
          <p className="text-sm text-slate-400 mt-1">
            آپلود و مدیریت تصاویر در Bucket عمومی media
          </p>
        </div>

        <label className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-4 py-2.5 text-sm hover:opacity-95 cursor-pointer">
          <Upload className="w-4 h-4" />
          <span>{uploading ? "در حال آپلود..." : "آپلود تصویر"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            disabled={uploading}
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      {message && (
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-sm text-emerald-400">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {files.map((file) => {
          const url = getPublicUrl(file.name);
          const isCopied = copiedName === file.name;

          return (
            <div
              key={file.name}
              className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-video bg-slate-950 flex items-center justify-center overflow-hidden border-b border-slate-800">
                {supabaseUrl ? (
                  <Image
                    src={url}
                    alt={file.name}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-slate-700" />
                )}
              </div>

              <div className="p-4 space-y-3">
                <p className="text-xs font-mono text-slate-300 truncate" dir="ltr">
                  {file.name}
                </p>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(file.name)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 py-2 px-3 text-xs text-slate-200 transition-colors cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>لینک کپی شد</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-sky-400" />
                        <span>کپی لینک</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleDelete(file.name)}
                    className="p-2 rounded-xl bg-slate-950 hover:bg-red-500/10 border border-slate-800 text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}