"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteUiComponent } from "@/actions/components";

export default function DeleteComponentButton({
  id,
  slug,
}: {
  id: string;
  slug: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      await deleteUiComponent(id, slug);
    });
  }

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={handleDelete}
      className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 disabled:opacity-50 transition-colors cursor-pointer"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
