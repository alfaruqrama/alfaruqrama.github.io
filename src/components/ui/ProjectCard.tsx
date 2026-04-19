"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Project } from "@/types";

interface Props {
  project: Project;
}

const STATUS_COLOR: Record<string, string> = {
  "Produksi": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  "Siap Deploy": "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
};

export default function ProjectCard({ project }: Props) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`rounded-3xl p-8 h-full flex flex-col gap-5 border shadow-sm hover:shadow-lg transition-shadow ${
        project.featured
          ? "border-primary/40 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30"
          : "border-slate-200 bg-white dark:border-slate-700 dark:bg-navy-card"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-xl text-slate-900 dark:text-white">{project.title}</h3>
            {project.featured && (
              <span className="text-xs font-semibold bg-primary text-white px-2.5 py-1 rounded-full">
                Unggulan
              </span>
            )}
          </div>
          <p className="text-sm text-primary font-medium mt-1">{project.subtitle}</p>
        </div>
        {project.status && (
          <span className={`text-xs font-medium px-3 py-1.5 rounded-full shrink-0 ${STATUS_COLOR[project.status] ?? ""}`}>
            {project.status}
          </span>
        )}
      </div>

      <p className="text-slate-600 dark:text-slate-300 flex-1 leading-relaxed">{project.description}</p>

      {/* Media section: images and video side by side */}
      {(project.images || project.videoUrl) && (
        <div className="grid grid-cols-2 gap-3">
          {/* Images */}
          {project.images && project.images.length > 0 && (
            <div className="space-y-2">
              <div className="relative aspect-[2/1] rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 max-h-40">
                <Image
                  src={project.images[selectedImage]}
                  alt={`${project.title} screenshot ${selectedImage + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
              {project.images.length > 1 && (
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {project.images.map((img, idx) => (
                    <button
                      key={img}
                      onClick={() => setSelectedImage(idx)}
                      className={`relative w-16 h-10 rounded-md overflow-hidden shrink-0 border-2 transition-all ${
                        selectedImage === idx
                          ? "border-primary scale-105"
                          : "border-slate-200 dark:border-slate-700 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${project.title} thumbnail ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Video */}
          {project.videoUrl && (() => {
            const videoId = project.videoUrl.includes("youtu.be/")
              ? project.videoUrl.split("youtu.be/")[1]?.split("?")[0]
              : project.videoUrl.split("v=")[1]?.split("&")[0];
            return (
              <div className="space-y-2">
                {videoId && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[2/1] max-h-40 rounded-lg overflow-hidden group"
                  >
                    <Image
                      src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                      alt={`${project.title} video preview`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="w-11 h-11 rounded-full bg-primary/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play size={18} fill="white" className="text-white ml-0.5" />
                      </div>
                    </div>
                  </a>
                )}
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-all shadow-sm hover:shadow-md w-fit"
                >
                  <Play size={14} fill="currentColor" />
                  Lihat Penampilan
                </a>
              </div>
            );
          })()}
        </div>
      )}

      {project.metrics && project.metrics.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-3">
              <p className="text-xs text-slate-500 dark:text-slate-400">{m.label}</p>
              <p className="text-base font-bold text-primary mt-1">{m.value}</p>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
