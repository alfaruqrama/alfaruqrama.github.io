export interface TimelineEntry {
  year: string;
  title: string;
  subtitle: string;
  description?: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  metrics?: Metric[];
  featured?: boolean;
  status?: string;
  images?: string[];
  videoUrl?: string;
}

export interface Achievement {
  title: string;
  event: string;
  year: string;
  position: "1" | "2" | "3" | "harapan" | "partisipan";
  description?: string;
  certificate?: string;
}

export interface SkillGroup {
  label: string;
  skills: string[];
}
