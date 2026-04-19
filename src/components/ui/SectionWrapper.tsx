"use client";
import { motion, type Easing } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { clsx } from "clsx";

interface Props {
  id: string;
  className?: string;
  children: React.ReactNode;
}

const ease: Easing = [0.25, 0.1, 0.25, 1];

export default function SectionWrapper({ id, className, children }: Props) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id={id} ref={ref}>
      <motion.div
        className={clsx("max-w-6xl mx-auto px-6 sm:px-8 py-24 sm:py-32", className)}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease }}
      >
        {children}
      </motion.div>
    </section>
  );
}
