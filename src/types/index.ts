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
}

export interface Achievement {
  title: string;
  event: string;
  year: string;
  position: "1" | "2" | "3" | "harapan";
  description?: string;
}

export interface SkillGroup {
  label: string;
  skills: string[];
}
