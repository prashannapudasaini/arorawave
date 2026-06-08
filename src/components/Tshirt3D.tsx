"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import tshirtMaroon from "@/assets/tshirt-maroon.png";

/**
 * "3D" hero t-shirt that physically dodges the mouse pointer.
 * Uses perspective transforms + spring physics for a tactile feel.
 */
export function Tshirt3D() {
  const wrap = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // dodge offset (shirt moves AWAY from cursor)
  const dodgeX = useSpring(0, { stiffness: 90, damping: 14, mass: 0.6 });
  const dodgeY = useSpring(0, { stiffness: 90, damping: 14, mass: 0.6 });

  // tilt opposite direction for 3D feel
  const rotY = useTransform(mx, [-1, 1], [25, -25]);
  const rotX = useTransform(my, [-1, 1], [-20, 20]);
  const rY = useSpring(rotY, { stiffness: 120, damping: 18 });
  const rX = useSpring(rotX, { stiffness: 120, damping: 18 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const radius = 380;

      // Normalised position for tilt (-1..1)
      mx.set(Math.max(-1, Math.min(1, dx / (r.width / 2))));
      my.set(Math.max(-1, Math.min(1, dy / (r.height / 2))));

      // Repulsion strength falls off with distance
      const strength = Math.max(0, 1 - dist / radius);
      const power = 110 * strength;
      const angle = Math.atan2(dy, dx);
      dodgeX.set(-Math.cos(angle) * power);
      dodgeY.set(-Math.sin(angle) * power);
    };

    const onLeave = () => {
      dodgeX.set(0);
      dodgeY.set(0);
      mx.set(0);
      my.set(0);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [mx, my, dodgeX, dodgeY]);

  return (
    <div
      ref={wrap}
      className="relative mx-auto flex h-[520px] w-full max-w-[520px] items-center justify-center"
      style={{ perspective: "1200px" }}
    >
      {/* glow halo */}
      <div className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(closest-side,oklch(0.78_0.14_82_/_0.35),transparent)] blur-2xl" />

      <motion.div
        style={{ x: dodgeX, y: dodgeY, rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full will-change-transform"
      >
        <motion.img
          src={tshirtMaroon}
          alt="Maroon premium t-shirt"
          width={1024}
          height={1024}
          className="absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_40px_60px_rgba(60,10,12,0.55)]"
          draggable={false}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* faux 3D shadow ground */}
        <motion.div
          style={{ rotateX: 80, translateZ: -60 }}
          className="absolute -bottom-4 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-[50%] bg-primary-deep/40 blur-xl"
        />
      </motion.div>
    </div>
  );
}
