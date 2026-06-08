"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="relative overflow-hidden bg-primary-deep py-28 text-primary-foreground" style={{ backgroundColor: "var(--primary-deep)" }}>
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full bg-[conic-gradient(from_0deg,oklch(0.78_0.14_82/0.3),transparent,oklch(0.78_0.14_82/0.3))] blur-2xl"
      />
      <motion.div
        aria-hidden
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full bg-[conic-gradient(from_180deg,oklch(0.48_0.18_22/0.4),transparent,oklch(0.48_0.18_22/0.4))] blur-2xl"
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">05 · The List</p>
        <h2 className="mt-4 font-display text-5xl md:text-7xl">
          Be first to the <span className="italic text-accent">next drop</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-sm uppercase tracking-[0.25em] text-primary-foreground/70">
          Drops sell out in hours. Our list gets 24-hour early access.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email) setSent(true);
          }}
          className="mx-auto mt-12 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.np"
            className="flex-1 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-4 text-sm tracking-wide text-primary-foreground placeholder:text-primary-foreground/40 outline-none transition-all focus:border-accent focus:bg-primary-foreground/10"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-medium uppercase tracking-[0.2em] text-primary-deep shadow-luxe"
          >
            {sent ? "On the list ✓" : "Join"}
            {!sent && <ArrowRight className="h-4 w-4" />}
          </motion.button>
        </form>
      </div>
    </section>
  );
}
