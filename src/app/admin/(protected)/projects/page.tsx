"use client";

import { useEffect, useState, useTransition } from "react";
import { Plus, Trash2, ExternalLink, FolderKanban } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { createProject, deleteProject } from "@/actions/projects";
import type { ProjectItem, PublishStatus } from "@/types/database";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [techInput, setTechInput] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState<PublishStatus>("published");
  const [sortOrder, setSortOrder] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function loadProjects() {
    const supabase = createClient();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (data) setProjects(data);
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialProjects() {
      const supabase = createClient();
      const { data } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (!cancelled && data) setProjects(data);
    }

    void loadInitialProjects();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);

    const techStack = techInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    startTransition(async () => {
      const res = await createProject({
        title,
        slug,
        description,
        cover_image: coverImage || null,
        tech_stack: techStack,
        github_url: githubUrl || null,
        demo_url: demoUrl || null,
        featured,
        status,
        sort_order: sortOrder,
      });

      if (res.error) {
        setError(res.error);
      } else {
        setMessage("پروژه با موفقیت ثبت شد.");
        setTitle("");
        setSlug("");
        setDescription("");
        setCoverImage("");
        setTechInput("");
        setGithubUrl("");
        setDemoUrl("");
        setFeatured(false);
        setSortOrder(0);
        await loadProjects();
      }
    });
  }

  function handleDelete(id: string) {
    setMessage(null);
    setError(null);

    startTransition(async () => {
      const res = await deleteProject(id);
      if (res.error) {
        setError(res.error);
      } else {
        setMessage("پروژه حذف شد.");
        await loadProjects();
      }
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">مدیریت پروژه‌ها</h1>
        <p className="text-sm text-slate-400 mt-1">
          ثبت نمونه‌کارها و پروژه‌های مستقل برای نمایش در /projects
        </p>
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

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <FolderKanban className="w-5 h-5 text-sky-400" />
          <h2 className="text-base font-semibold text-white">
            افزودن پروژه جدید
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="نام پروژه"
            className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
          />
          <input
            type="text"
            dir="ltr"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="slug (e.g. sorooshan-ai)"
            className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
          />
          <input
            type="text"
            dir="ltr"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            placeholder="Next.js, TypeScript, Tailwind"
            className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <textarea
          rows={3}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="توضیحات فنی پروژه..."
          className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            dir="ltr"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            placeholder="لینک تصویر کاور"
            className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-xs text-white"
          />
          <input
            type="text"
            dir="ltr"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="لینک GitHub"
            className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-xs text-white"
          />
          <input
            type="text"
            dir="ltr"
            value={demoUrl}
            onChange={(e) => setDemoUrl(e.target.value)}
            placeholder="لینک Demo"
            className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-xs text-white"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-4">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as PublishStatus)}
              className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2 text-xs text-white"
            >
              <option value="published">منتشرشده</option>
              <option value="draft">پیش‌نویس</option>
            </select>

            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              placeholder="ترتیب نمایش"
              className="w-28 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3 py-2 text-xs text-white"
            />

            <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="rounded border-slate-700 bg-slate-950 text-sky-400"
              />
              <span>پروژه ویژه</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-5 py-2.5 text-sm hover:opacity-95 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>ثبت پروژه</span>
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-white">{project.title}</h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-400">
                  {project.status === "published" ? "منتشرشده" : "پیش‌نویس"}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-6">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-sky-400/10 text-sky-300 border border-sky-400/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <div className="flex items-center gap-3 text-xs">
                {project.demo_url && (
                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sky-400 hover:underline"
                  >
                    <span>Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <button
                type="button"
                disabled={isPending}
                onClick={() => handleDelete(project.id)}
                className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
