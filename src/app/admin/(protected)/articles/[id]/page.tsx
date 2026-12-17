import { notFound } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import ArticleForm from "@/components/admin/ArticleForm";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();

  const [articleRes, categoriesRes, tagsRes, articleTagsRes] =
    await Promise.all([
      supabase.from("articles").select("*").eq("id", id).single(),
      supabase.from("categories").select("*").order("name"),
      supabase.from("tags").select("*").order("name"),
      supabase.from("article_tags").select("tag_id").eq("article_id", id),
    ]);

  if (!articleRes.data) {
    notFound();
  }

  const assignedTagIds = new Set(
    (articleTagsRes.data ?? []).map((item) => item.tag_id),
  );
  const selectedTags = (tagsRes.data ?? []).filter((tag) =>
    assignedTagIds.has(tag.id),
  );

  return (
    <ArticleForm
      categories={categoriesRes.data ?? []}
      tags={tagsRes.data ?? []}
      initialData={{
        ...articleRes.data,
        tags: selectedTags,
      }}
    />
  );
}
