"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  Check,
  Edit3,
  FileText,
  Search,
  X,
} from "lucide-react";
import {
  deleteArticle,
  deleteArticles,
} from "@/actions/articles";
import {
  deleteUiComponent,
  deleteUiComponents,
} from "@/actions/components";
import AnimatedEmptyState from "@/components/motion/AnimatedEmptyState";
import HoldToConfirmButton from "@/components/admin/HoldToConfirmButton";

export interface AdminContentItem {
  id: string;
  title: string;
  slug: string;
  status: string;
  detail: string;
}

type ContentKind = "article" | "component";

export default function AdminContentManager({
  items: initialItems,
  kind,
}: {
  items: AdminContentItem[];
  kind: ContentKind;
}) {
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [openSwipeId, setOpenSwipeId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const reduceMotion = useReducedMotion();
  const isArticle = kind === "article";
  const collectionName = isArticle ? "مقاله" : "کامپوننت";
  const createHref = isArticle ? "/admin/articles/new" : "/admin/components/new";

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return items;
    return items.filter((item) =>
      `${item.title} ${item.slug}`.toLocaleLowerCase().includes(normalized),
    );
  }, [items, query]);

  function toggleSelected(id: string) {
    setError("");
    setMessage("");
    setOpenSwipeId(null);
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((selectedId) => selectedId !== id)
        : current.length < 50
          ? [...current, id]
          : current,
    );
  }

  async function deleteOne(item: AdminContentItem) {
    const result = isArticle
      ? await deleteArticle(item.id, item.slug)
      : await deleteUiComponent(item.id, item.slug);

    if (!result.error) {
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      setSelectedIds((current) =>
        current.filter((selectedId) => selectedId !== item.id),
      );
      setMessage(`${collectionName} حذف شد.`);
    }

    return result;
  }

  async function deleteSelected() {
    const ids = [...selectedIds];
    const result = isArticle
      ? await deleteArticles(ids)
      : await deleteUiComponents(ids);

    if (!result.error) {
      const removed = new Set(ids);
      setItems((current) => current.filter((item) => !removed.has(item.id)));
      setSelectedIds([]);
      setMessage(`${ids.length} ${collectionName} حذف شد.`);
    }

    return result;
  }

  const selectedCount = selectedIds.length;
  const heading = isArticle ? "مدیریت مقالات ژورنال" : "مدیریت کامپوننت‌های UI";

  return (
    <div className="space-y-5">
      <div className="relative">
        <Search className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setError("");
            setMessage("");
          }}
          aria-label={`جستجو در ${heading}`}
          placeholder={`جستجو در عنوان یا مسیر ${collectionName}...`}
          className="admin-search-input w-full rounded-xl border border-white/10 bg-white/3 py-3 pr-11 pl-4 text-sm text-white placeholder:text-slate-500"
        />
      </div>

      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            key="error"
            role="alert"
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {error}
          </motion.p>
        )}
        {message && (
          <motion.p
            key="success"
            role="status"
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>

      <p className="text-[11px] text-slate-500">
        برای نمایش میان‌برها هر ردیف را به سمت چپ بکشید؛ برای حذف، دکمهٔ سطل زباله را
        نگه دارید. حداکثر ۵۰ مورد را می‌توانید هم‌زمان انتخاب کنید.
      </p>

      <AnimatePresence mode="popLayout" initial={false}>
        {filteredItems.length > 0 ? (
          <motion.ul
            key="content-list"
            layout
            className="space-y-3"
            aria-label={heading}
          >
            {filteredItems.map((item, index) => {
              const selected = selectedIds.includes(item.id);
              const swipeOpen = openSwipeId === item.id;
              const editHref = isArticle
                ? `/admin/articles/${item.id}`
                : `/admin/components/${item.id}`;

              return (
                <motion.li
                  key={item.id}
                  layout
                  className="relative overflow-hidden rounded-2xl"
                  onPointerDown={(event) => {
                    if (openSwipeId && !swipeOpen) setOpenSwipeId(null);
                    if ((event.target as HTMLElement).closest("button, a")) {
                      return;
                    }
                  }}
                >
                  <div
                    className="absolute inset-y-0 right-0 z-0 flex w-30 items-center justify-center gap-2 rounded-l-2xl bg-slate-800/90 px-3"
                    aria-hidden={!swipeOpen}
                    inert={!swipeOpen}
                  >
                    <Link
                      href={editHref}
                      tabIndex={swipeOpen ? 0 : -1}
                      aria-label={`ویرایش ${item.title}`}
                      onPointerDown={(event) => event.stopPropagation()}
                      className="grid h-9 w-9 place-items-center rounded-lg border border-sky-400/20 text-sky-300"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Link>
                    <HoldToConfirmButton
                      label={item.title}
                      onConfirm={() => deleteOne(item)}
                      onError={setError}
                    />
                  </div>

                  <motion.article
                    drag="x"
                    dragDirectionLock
                    dragConstraints={{ left: -120, right: 0 }}
                    dragElastic={{ left: 0.14, right: 0.08 }}
                    dragMomentum={false}
                    dragTransition={{ bounceStiffness: 420, bounceDamping: 30 }}
                    onDragEnd={(_, info) => {
                      setOpenSwipeId(info.offset.x < -48 ? item.id : null);
                    }}
                    animate={{
                      x: swipeOpen ? -120 : 0,
                      scale: selected ? 0.992 : 1,
                      rotateZ: selected ? (index % 2 === 0 ? -0.25 : 0.25) : 0,
                    }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 30 }
                    }
                    style={{ touchAction: "pan-y" }}
                    className={`relative z-10 flex min-h-20 items-center gap-3 rounded-2xl border px-4 py-3 shadow-lg ${
                      selected
                        ? "border-sky-400/45 bg-sky-400/8"
                        : "border-white/[0.07] bg-[#0d1322]"
                    }`}
                  >
                    <motion.button
                      type="button"
                      aria-label={`${selected ? "لغو انتخاب" : "انتخاب"} ${item.title}`}
                      aria-pressed={selected}
                      disabled={!selected && selectedCount >= 50}
                      onPointerDown={(event) => event.stopPropagation()}
                      onClick={() => toggleSelected(item.id)}
                      whileTap={reduceMotion ? undefined : { scale: 0.88 }}
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors ${
                        selected
                          ? "border-sky-300 bg-sky-400 text-slate-950"
                          : "border-white/10 text-slate-500 hover:border-sky-400/40"
                      }`}
                    >
                      {selected && <Check className="h-4 w-4" />}
                    </motion.button>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p
                        dir="ltr"
                        className="mt-1 truncate text-xs text-slate-500"
                      >
                        {item.detail || item.slug}
                      </p>
                    </div>

                    <span
                      className={`hidden shrink-0 rounded-full border px-2.5 py-1 text-[11px] sm:inline-flex ${
                        item.status === "published"
                          ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
                          : "border-amber-400/20 bg-amber-500/10 text-amber-300"
                      }`}
                    >
                      {item.status === "published" ? "منتشرشده" : "پیش‌نویس"}
                    </span>

                    <Link
                      href={editHref}
                      aria-label={`ویرایش ${item.title}`}
                      onPointerDown={(event) => event.stopPropagation()}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-sky-400/30 hover:text-sky-300"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Link>
                  </motion.article>
                </motion.li>
              );
            })}
          </motion.ul>
        ) : (
          <AnimatedEmptyState key="empty" className="py-12">
            <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-8 text-center">
              <FileText className="h-7 w-7 text-slate-500" />
              <p className="text-sm font-medium text-slate-300">
                {items.length === 0
                  ? `${collectionName}ی ثبت نشده است.`
                  : "نتیجه‌ای با این عبارت پیدا نشد."}
              </p>
              {items.length === 0 ? (
                <Link
                  href={createHref}
                  className="text-xs text-sky-400 transition-colors hover:text-sky-300"
                >
                  ایجاد {collectionName} جدید
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs text-sky-400 transition-colors hover:text-sky-300"
                >
                  پاک‌کردن جستجو
                </button>
              )}
            </div>
          </AnimatedEmptyState>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedCount > 0 && (
          <motion.aside
            key="bulk-toolbar"
            layout
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 360, damping: 28 }
            }
            aria-label="عملیات گروهی"
            className="fixed inset-x-3 bottom-4 z-60 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-2xl border border-sky-400/25 bg-[#0d1322]/95 px-4 py-3 shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:bottom-6 sm:left-1/2 sm:w-[min(92vw,36rem)] sm:-translate-x-1/2"
          >
            <span className="text-xs font-medium text-sky-200">
              {selectedCount} مورد انتخاب شده
            </span>
            <div className="flex items-center gap-2">
              <span className="hidden text-[10px] text-slate-500 sm:inline">
                برای حذف نگه دارید
              </span>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                aria-label="لغو همه انتخاب‌ها"
              >
                <X className="h-4 w-4" />
              </button>
              <HoldToConfirmButton
                label={`${selectedCount} ${collectionName} انتخاب‌شده`}
                onConfirm={deleteSelected}
                onError={setError}
              />
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
