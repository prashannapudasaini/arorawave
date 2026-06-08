"use client";

import { motion } from "motion/react";

const steps = [
  { n: "01", t: "Sourced", d: "Pima cotton from Banke, hemp from Ilam, dyed in small batches." },
  { n: "02", t: "Cut", d: "Each panel cut by hand from paper patterns aged over 20 years." },
  { n: "03", t: "Stitched", d: "Single-needle seams. Twin stitched hems. Reinforced collar." },
  { n: "04", t: "Numbered", d: "Each tee is numbered, signed and rested for 48 hours before shipping." },
];

export function Process() {
  return (
    <section className="relative overflow-hidden bg-cream py-28">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">04 · The Process</p>
        <h2 className="mt-3 max-w-3xl font-display text-5xl md:text-6xl text-balance">
          Four hands. <span className="italic text-primary">Forty-two days.</span> One tee.
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl border bg-card p-8"
            >
              <motion.div
                className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden
              />
              <p className="font-display text-6xl text-primary/20 transition-colors group-hover:text-primary/60">
                {s.n}
              </p>
              <h3 className="mt-6 font-display text-2xl text-foreground">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              <motion.div className="mt-6 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
