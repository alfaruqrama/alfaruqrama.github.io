"use client";
import { motion, type Easing } from "framer-motion";
import Image from "next/image";
import { Mail, Phone, ChevronDown } from "lucide-react";
import GithubIcon from "@/components/ui/GithubIcon";
import { HERO_DATA } from "@/lib/data";

const ease: Easing = [0.25, 0.1, 0.25, 1];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-xl" />
      </div>

      <motion.div
        className="flex flex-col items-center gap-4 max-w-3xl"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Profile photo */}
        <motion.div variants={item} className="mb-2">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden ring-4 ring-primary/20 shadow-xl shadow-primary/10">
            <Image
              src="/images/profile.jpg"
              alt={HERO_DATA.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        {/* Subtitle chip */}
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            {HERO_DATA.workplace}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white tracking-tight"
        >
          {HERO_DATA.name}
          <span className="text-primary">.</span>
        </motion.h1>

        {/* Credentials */}
        <motion.p
          variants={item}
          className="text-lg sm:text-xl font-semibold text-primary"
        >
          {HERO_DATA.credentials} — {HERO_DATA.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed"
        >
          {HERO_DATA.tagline}
        </motion.p>

        {/* Links */}
        <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <a
            href={HERO_DATA.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-medium hover:opacity-80 transition-opacity"
          >
            <GithubIcon size={16} />
            GitHub
          </a>
          <a
            href={`mailto:${HERO_DATA.links.email}`}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
          >
            <Mail size={16} />
            {HERO_DATA.links.email}
          </a>
          <a
            href={`tel:${HERO_DATA.links.phone}`}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
          >
            <Phone size={16} />
            {HERO_DATA.links.phone}
          </a>
        </motion.div>

        {/* CTA */}
        <motion.div variants={item} className="mt-4">
          <a
            href="#innovations"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
          >
            Lihat Inovasi Saya
            <ChevronDown size={16} />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ChevronDown size={20} className="text-slate-400" />
      </motion.div>
    </section>
  );
}
