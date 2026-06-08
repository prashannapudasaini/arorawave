"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

export function SvgFollowScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={ref} className="relative bg-primary text-primary-foreground grain">
      <div className="mx-auto max-w-6xl px-6 py-32 md:py-48">
        <div className="grid gap-16 md:grid-cols-2 md:gap-24">
          <div>
            <p className="font-display text-5xl leading-[1.05] md:text-7xl">
              The Thread
              <br />
              <span className="italic text-accent">that follows</span>
              <br />
              your journey
            </p>
            <p className="mt-8 max-w-md text-sm uppercase tracking-[0.25em] text-primary-foreground/70">
              Scroll to unravel the craft
            </p>
          </div>

          <div className="relative h-[420px]">
            <svg
              viewBox="0 0 300 500"
              className="absolute inset-0 h-full w-full"
              fill="none"
              stroke="currentColor"
            >
              <LinePath
                scrollYProgress={scrollYProgress}
                d="M30 20 C 180 60, 60 180, 200 240 S 40 380, 270 480"
                className="text-accent"
                strokeWidth={2}
              />
              <LinePath
                scrollYProgress={scrollYProgress}
                d="M50 0 C 100 120, 220 200, 120 320 S 280 440, 90 500"
                className="text-primary-foreground/40"
                strokeWidth={1}
              />
            </svg>
          </div>
        </div>

        <div className="mt-32 grid gap-10 border-t border-primary-foreground/15 pt-10 text-sm uppercase tracking-[0.2em] md:grid-cols-4">
          <div>
            <p className="text-primary-foreground/50">Atelier</p>
            <p className="mt-2">Thamel, Kathmandu</p>
          </div>
          <div>
            <p className="text-primary-foreground/50">Fabric</p>
            <p className="mt-2">Pima · Hemp · Cashmere</p>
          </div>
          <div>
            <p className="text-primary-foreground/50">Stitch</p>
            <p className="mt-2">Hand-finished</p>
          </div>
          <div>
            <p className="text-primary-foreground/50">Shipping</p>
            <p className="mt-2">Free across Nepal</p>
          </div>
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
}: {
  d: string;
  className: string;
  strokeWidth: number;
  scrollYProgress: MotionValue<number>;
}) {
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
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
