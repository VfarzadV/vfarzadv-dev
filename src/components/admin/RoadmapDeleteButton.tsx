"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteRoadmap } from "@/actions/roadmaps";

export default function RoadmapDeleteButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  function remove() {
    if (!window.confirm("این نقشه راه حذف شود؟")) return;
    startTransition(async () => {
      const result = await deleteRoadmap(id);
      setError(result.error);
    });
  }
  return <span className="inline-flex items-center gap-1"><button type="button" disabled={pending} onClick={remove} className="inline-flex items-center gap-1 text-red-400 disabled:opacity-50"><Trash2 className="h-3.5 w-3.5" /> حذف</button>{error && <span className="text-[10px] text-red-300">{error}</span>}</span>;
}
