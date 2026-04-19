"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Medal, Star, Award, FileText, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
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
  partisipan: {
    icon: Award,
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-300 dark:border-emerald-700",
    badge: "bg-emerald-500 text-white",
    label: "📜",
  },
};

export default function AchievementCard({ achievement }: Props) {
  const cfg = POSITION_CONFIG[achievement.position];
  const Icon = cfg.icon;
  const [showCert, setShowCert] = useState(false);

  return (
    <>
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
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-base">{cfg.label}</span>
            <h4 className="font-bold text-slate-900 dark:text-white">{achievement.title}</h4>
            <span className="text-xs text-slate-500 dark:text-slate-400">{achievement.year}</span>
          </div>
          <p className="text-sm font-medium text-primary mt-0.5">{achievement.event}</p>
          {achievement.description && (
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{achievement.description}</p>
          )}
          {achievement.certificate && (
            <button
              onClick={() => setShowCert(true)}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary-dark transition-colors"
            >
              <FileText size={14} />
              Lihat Sertifikat
            </button>
          )}
        </div>
      </motion.div>

      {/* Certificate lightbox */}
      <AnimatePresence>
        {showCert && achievement.certificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setShowCert(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowCert(false)}
                className="absolute -top-3 -right-3 z-10 w-8 h-8 rounded-full bg-white dark:bg-slate-800 shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-red-500 transition-colors"
              >
                <X size={16} />
              </button>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src={achievement.certificate}
                  alt={`Sertifikat ${achievement.title} — ${achievement.event}`}
                  fill
                  className="object-contain bg-white"
                />
              </div>
              <p className="text-center text-sm text-white/80 mt-3">
                {achievement.title} — {achievement.event}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
