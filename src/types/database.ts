export type PublishStatus = "draft" | "published";
export type ChangeType = "feature" | "improvement" | "fix" | "content";
export type AnalyticsEventType = "page_view" | "tool_use" | "code_copy";
export type AnalyticsTargetType = "article" | "tool" | "component" | "page";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  category_id: string | null;
  status: PublishStatus;
  reading_time: number;
  seo_title: string | null;
  seo_description: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ArticleWithRelations extends Article {
  category?: Category | null;
  tags?: Tag[];
}

export interface UiComponentItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  code: string;
  preview_key: string;
  category_id: string | null;
  status: PublishStatus;
  version: string;
  created_at: string;
  updated_at: string;
}

export interface UiComponentWithRelations extends UiComponentItem {
  category?: Category | null;
  tags?: Tag[];
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  cover_image: string | null;
  tech_stack: string[];
  github_url: string | null;
  demo_url: string | null;
  featured: boolean;
  status: PublishStatus;
  sort_order: number;
  created_at: string;
}

export interface ChangelogItem {
  id: string;
  version: string;
  title: string;
  description: string;
  change_type: ChangeType;
  released_at: string;
  created_at: string;
}

export interface AnalyticsEvent {
  id: string;
  event_type: AnalyticsEventType;
  target_slug: string;
  target_type: AnalyticsTargetType;
  created_at: string;
}

export interface Profile {
  id: string;
  username: string;
  display_name: string;
  bio: string;
  avatar_url: string | null;
  skills: string[];
  website_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  instagram_url: string | null;
  x_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  item_type: "article" | "project" | "component" | "tool";
  item_slug: string;
  created_at: string;
}