"use client";
import { motion } from "framer-motion";
import { Trophy, Medal, Star } from "lucide-react";
import type { Achievement } from "@/types";

interface Props {
  achievement: Achievement;
}

const POSITION_CONFIG = {
  "1": {
    icon: Trophy,
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-300 dark:border-amber-700",
    badge: "bg-amber-400 text-white",
    label: "🥇",
  },
  "2": {
    icon: Medal,
    bg: "bg-slate-50 dark:bg-slate-900",
    border: "border-slate-300 dark:border-slate-600",
    badge: "bg-slate-400 text-white",
    label: "🥈",
  },
  "3": {
    icon: Medal,
    bg: "bg-orange-50 dark:bg-orange-950/30",
    border: "border-orange-300 dark:border-orange-700",
    badge: "bg-orange-500 text-white",
    label: "🥉",
  },
  harapan: {
    icon: Star,
    bg: "bg-sky-50 dark:bg-sky-950/30",
    border: "border-sky-300 dark:border-sky-700",
    badge: "bg-sky-500 text-white",
    label: "⭐",
  },
};

export default function AchievementCard({ achievement }: Props) {
  const cfg = POSITION_CONFIG[achievement.position];
  const Icon = cfg.icon;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`rounded-2xl p-5 border ${cfg.bg} ${cfg.border} flex gap-4`}
    >
      <div className="shrink-0 mt-0.5">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${cfg.badge}`}>
          <Icon size={18} />
        </div>
      </div>
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-base">{cfg.label}</span>
          <h4 className="font-bold text-slate-900 dark:text-white">{achievement.title}</h4>
          <span className="text-xs text-slate-500 dark:text-slate-400">{achievement.year}</span>
        </div>
        <p className="text-sm font-medium text-primary mt-0.5">{achievement.event}</p>
        {achievement.description && (
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{achievement.description}</p>
        )}
      </div>
    </motion.div>
  );
}
