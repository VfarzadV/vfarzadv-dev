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
