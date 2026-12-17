"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteArticle } from "@/actions/articles";

export default function DeleteArticleButton({
  id,
  slug,
}: {
  id: string;
  slug: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      await deleteArticle(id, slug);
    });
  }

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={handleDelete}
      className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 disabled:opacity-50 transition-colors cursor-pointer"
      aria-label="حذف مقاله"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
