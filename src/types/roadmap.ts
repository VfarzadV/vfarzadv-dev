export type PublishStatus = "draft" | "published";

export interface RoadmapStage {
  title: string;
  goal: string;
  topics: string[];
  practice: string;
  project: string;
}

export interface Roadmap {
  id: string;
  slug: string;
  title: string;
  english_title: string;
  description: string;
  intro: string;
  duration: string;
  level: string;
  foundations: string[];
  next_step: string;
  stages: RoadmapStage[];
  featured: boolean;
  status: PublishStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
}
