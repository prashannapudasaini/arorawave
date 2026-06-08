"use client";

import { motion } from "motion/react";
import { ShoppingBag } from "lucide-react";

interface Props {
  name: string;
  price: number;
  tag: string;
  image: string;
}

export function ProductCard({ name, price, tag, image }: Props) {
  return (
    <motion.article
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-soft"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <motion.img
          src={image}
          alt={name}
          width={1024}
          height={1280}
          loading="lazy"
          className="h-full w-full object-contain p-6"
          variants={{
            rest: { scale: 1, rotate: 0, y: 0 },
            hover: { scale: 1.08, rotate: -4, y: -10 },
          }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        />
        <motion.span
          variants={{
            rest: { opacity: 0, y: 10 },
            hover: { opacity: 1, y: 0 },
          }}
          className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-primary-foreground"
        >
          {tag}
        </motion.span>
        <motion.div
          variants={{
            rest: { y: "100%" },
            hover: { y: "0%" },
          }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
          className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-primary py-3 text-sm font-medium tracking-wide text-primary-foreground"
        >
          <ShoppingBag className="h-4 w-4" />
          Add to bag
        </motion.div>
      </div>
      <div className="flex items-baseline justify-between gap-4 p-5">
        <div>
          <h3 className="font-display text-xl text-foreground">{name}</h3>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Limited drop</p>
        </div>
        <p className="font-display text-lg text-primary">NRs {price.toLocaleString("en-IN")}</p>
      </div>
    </motion.article>
  );
}
