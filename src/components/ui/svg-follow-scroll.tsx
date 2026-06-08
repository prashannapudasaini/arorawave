"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { ScrollOrbs } from "@/components/ScrollOrbs";

export function SvgFollowScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 12]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.05, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-primary text-primary-foreground grain">
      <ScrollOrbs />

      <div className="relative mx-auto max-w-7xl px-6 py-40 md:py-64">
        <motion.div style={{ y: textY }} className="relative z-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.35em] text-accent">02 · Threadwork</p>
          <p className="mt-6 font-display text-6xl leading-[0.95] md:text-[9rem]">
            The thread
            <br />
            <span className="italic text-accent">that follows</span>
            <br />
            your journey.
          </p>
          <p className="mt-10 max-w-md text-sm uppercase tracking-[0.25em] text-primary-foreground/70">
            Scroll to unravel the craft — every loop drawn by hand in our Kathmandu atelier.
          </p>
        </motion.div>

        {/* Giant flowing branch — absolutely positioned, scales massively */}
        <motion.div
          style={{ rotate, scale }}
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-end pr-4 md:pr-20"
        >
          <svg
            viewBox="0 0 600 1400"
            className="h-[140%] w-[80%] max-w-[900px]"
            fill="none"
            stroke="currentColor"
            preserveAspectRatio="xMidYMid meet"
          >
            <LinePath
              scrollYProgress={scrollYProgress}
              d="M300 0 C 480 200, 120 380, 380 560 S 100 880, 420 1080 S 180 1280, 300 1400"
              className="text-accent"
              strokeWidth={3}
            />
            <LinePath
              scrollYProgress={scrollYProgress}
              d="M260 20 C 540 240, 60 420, 340 600 S 60 920, 460 1120 S 140 1320, 260 1380"
              className="text-primary-foreground/40"
              strokeWidth={1.5}
              delay={0.05}
            />
            <LinePath
              scrollYProgress={scrollYProgress}
              d="M340 40 C 420 280, 200 460, 300 640 S 200 960, 380 1160 S 220 1340, 340 1380"
              className="text-accent/60"
              strokeWidth={1}
              delay={0.1}
            />

            {/* Floating bead dots that pulse with scroll */}
            <ScrollDot scrollYProgress={scrollYProgress} cx={380} cy={560} />
            <ScrollDot scrollYProgress={scrollYProgress} cx={100} cy={880} delay={0.2} />
            <ScrollDot scrollYProgress={scrollYProgress} cx={420} cy={1080} delay={0.4} />
            <ScrollDot scrollYProgress={scrollYProgress} cx={180} cy={1280} delay={0.6} />
          </svg>
        </motion.div>

        <div className="relative z-10 mt-32 grid gap-10 border-t border-primary-foreground/15 pt-10 text-sm uppercase tracking-[0.2em] md:grid-cols-4">
          {[
            ["Atelier", "Thamel, Kathmandu"],
            ["Fabric", "Pima · Hemp · Cashmere"],
            ["Stitch", "Hand-finished"],
            ["Shipping", "Free across Nepal"],
          ].map(([k, v]) => (
            <motion.div
              key={k}
              whileHover={{ y: -4, color: "oklch(0.78 0.15 80)" }}
              transition={{ type: "spring", stiffness: 250 }}
            >
              <p className="text-primary-foreground/50">{k}</p>
              <p className="mt-2">{v}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LinePath({
  d,
  className,
  strokeWidth,
  scrollYProgress,
  delay = 0,
}: {
  d: string;
  className: string;
  strokeWidth: number;
  scrollYProgress: MotionValue<number>;
  delay?: number;
}) {
  const pathLength = useTransform(scrollYProgress, [delay, 1], [0, 1]);
  return (
    <motion.path
      d={d}
      className={className}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      style={{ pathLength }}
    />
  );
}

function ScrollDot({
  cx,
  cy,
  scrollYProgress,
  delay = 0,
}: {
  cx: number;
  cy: number;
  scrollYProgress: MotionValue<number>;
  delay?: number;
}) {
  const opacity = useTransform(scrollYProgress, [delay, delay + 0.1, 1], [0, 1, 1]);
  const r = useTransform(scrollYProgress, [delay, delay + 0.2], [0, 8]);
  return <motion.circle cx={cx} cy={cy} fill="currentColor" className="text-accent" style={{ opacity, r }} />;
}
