"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-90px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mb-10 max-w-3xl"
      >
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.34em] text-lab-cyan">{eyebrow}</p>
        <h2 className="text-3xl font-semibold tracking-normal text-lab-ink sm:text-5xl">{title}</h2>
      </motion.div>
      {children}
    </section>
  );
}
