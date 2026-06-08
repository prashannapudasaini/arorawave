"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * Parallax glowing orbs that drift behind a section as the user scrolls.
 */
export function ScrollOrbs() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const y1 = useTransform(scrollYProgress, [0, 1], ["-10%", "30%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["20%", "-25%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const rot = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        style={{ y: y1 }}
        className="absolute -left-32 top-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,oklch(0.48_0.18_22/0.35),transparent_70%)] blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute -right-40 top-1/3 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,oklch(0.78_0.14_82/0.25),transparent_70%)] blur-3xl"
      />
      <motion.div
        style={{ y: y3, rotate: rot }}
        className="absolute left-1/3 bottom-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(closest-side,oklch(0.22_0.10_22/0.45),transparent_70%)] blur-3xl"
      />
    </div>
  );
}
