"use client";

import { motion } from "motion/react";
import tshirtBlack from "@/assets/tshirt-black.png";
import tshirtCream from "@/assets/tshirt-cream.png";
import tshirtGreen from "@/assets/tshirt-green.png";
import tshirtMaroon from "@/assets/tshirt-maroon.png";

const shirts = [
  { src: tshirtMaroon, x: "8%", y: "12%", size: 130, dur: 18, delay: 0 },
  { src: tshirtBlack, x: "82%", y: "18%", size: 110, dur: 22, delay: 2 },
  { src: tshirtCream, x: "12%", y: "70%", size: 150, dur: 26, delay: 1 },
  { src: tshirtGreen, x: "78%", y: "65%", size: 120, dur: 20, delay: 3 },
  { src: tshirtMaroon, x: "45%", y: "85%", size: 90, dur: 24, delay: 4 },
];

export function FloatingShirts() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-70">
      {shirts.map((s, i) => (
        <motion.img
          key={i}
          src={s.src}
          alt=""
          aria-hidden
          loading="lazy"
          width={s.size}
          height={s.size}
          style={{ left: s.x, top: s.y, width: s.size, height: s.size }}
          className="absolute object-contain drop-shadow-[0_20px_30px_rgba(60,10,12,0.35)]"
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 20, 0],
            rotate: [0, 8, -6, 0],
          }}
          transition={{
            duration: s.dur,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
