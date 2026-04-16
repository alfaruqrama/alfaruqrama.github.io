"use client";
import { motion } from "framer-motion";
import Badge from "./Badge";
import type { Project } from "@/types";

interface Props {
  project: Project;
}

const STATUS_COLOR: Record<string, string> = {
  "Produksi": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  "Siap Deploy": "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
};

export default function ProjectCard({ project }: Props) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`rounded-2xl p-6 h-full flex flex-col gap-4 border ${
        project.featured
          ? "border-primary/40 bg-gradient-to-br from-teal-50 to-sky-50 dark:from-teal-950/30 dark:to-sky-950/30"
          : "border-slate-200 bg-white dark:border-slate-700 dark:bg-navy-card"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">{project.title}</h3>
            {project.featured && (
              <span className="text-xs font-semibold bg-primary text-white px-2 py-0.5 rounded-full">
                Unggulan
              </span>
            )}
          </div>
          <p className="text-sm text-primary font-medium mt-0.5">{project.subtitle}</p>
        </div>
        {project.status && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${STATUS_COLOR[project.status] ?? ""}`}>
            {project.status}
          </span>
        )}
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300 flex-1">{project.description}</p>

      {project.metrics && project.metrics.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-slate-100 dark:bg-slate-800 rounded-lg px-3 py-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">{m.label}</p>
              <p className="text-sm font-bold text-primary">{m.value}</p>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2 pt-1">
        {project.tags.map((tag) => (
          <Badge key={tag} label={tag} />
        ))}
      </div>
    </motion.div>
  );
}
