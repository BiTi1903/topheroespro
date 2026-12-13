"use client";

import { useEffects } from "@/context/EffectsContext";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Hiện dần khi cuộn tới (chỉ chạy 1 lần, tôn trọng "giảm chuyển động").
export default function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const { reduced: reduce } = useEffects();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduce ? {} : { opacity: [0.82, 1], y: [12, 0] }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
