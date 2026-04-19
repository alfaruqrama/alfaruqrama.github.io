"use client";
import { motion, type Easing } from "framer-motion";
import Image from "next/image";
import { Mail, Phone, ChevronDown } from "lucide-react";
import { HERO_DATA } from "@/lib/data";

const ease: Easing = [0.25, 0.1, 0.25, 1];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 sm:px-8 overflow-hidden"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-primary/5 via-transparent to-transparent blur-3xl" />
      </div>

      <motion.div
        className="flex flex-col lg:flex-row lg:items-start lg:justify-between lg:gap-12 max-w-5xl w-full"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Left content */}
        <div className="flex flex-col items-start flex-1">
          {/* Workplace badge */}
          <motion.div variants={item} className="mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              {HERO_DATA.workplace}
            </span>
          </motion.div>

          {/* Name - Extra large and bold */}
          <motion.h1
            variants={item}
            className="text-6xl sm:text-7xl lg:text-8xl font-bold text-slate-900 dark:text-white tracking-tight leading-none mb-6"
          >
            {HERO_DATA.name}
            <span className="text-primary">.</span>
          </motion.h1>

          {/* Title */}
          <motion.p
            variants={item}
            className="text-lg sm:text-xl lg:text-2xl text-slate-700 dark:text-slate-300 font-medium mb-6 max-w-3xl"
          >
            {HERO_DATA.title}
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed mb-12"
          >
            {HERO_DATA.tagline}
          </motion.p>

          {/* CTA and Links */}
          <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
            <a
              href="#innovations"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
            >
              Lihat Inovasi Saya
              <ChevronDown size={18} />
            </a>
          </motion.div>

          {/* Contact info */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
            <a
              href={`mailto:${HERO_DATA.links.email}`}
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail size={16} />
              {HERO_DATA.links.email}
            </a>
            <a
              href={`tel:${HERO_DATA.links.phone}`}
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone size={16} />
              {HERO_DATA.links.phone}
            </a>
          </motion.div>
        </div>

        {/* Profile photo - larger and aligned with text */}
        <motion.div 
          variants={item} 
          className="mt-12 lg:mt-0 flex-shrink-0"
        >
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-2xl overflow-hidden ring-2 ring-primary/20 shadow-xl">
            <Image
              src="/images/profile.jpg"
              alt={HERO_DATA.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ChevronDown size={20} className="text-slate-400 dark:text-slate-500" />
      </motion.div>
    </section>
  );
}
