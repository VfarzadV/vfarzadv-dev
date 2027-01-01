export type ToolPublishStatus = "draft" | "published";

export interface DeveloperTool {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  tool_key: string;
  status: ToolPublishStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ToolVersion {
  id: string;
  tool_id: string;
  version: number;
  html_code: string;
  css_code: string;
  js_code: string;
  status: ToolPublishStatus;
  changelog: string;
  created_at: string;
}
