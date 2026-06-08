"use client";

import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Aanya Shrestha",
    place: "Patan",
    body: "The maroon is unreal — deeper in person. Three washes in and it still feels brand new.",
    rating: 5,
  },
  {
    name: "Bibek Tamang",
    place: "Pokhara",
    body: "Stitching is on another level. You can feel the hours someone put into this.",
    rating: 5,
  },
  {
    name: "Priya Joshi",
    place: "Kathmandu",
    body: "I gifted one to my dai. He wore it to his wedding reception. Enough said.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-background py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">03 · The Wearers</p>
            <h2 className="mt-3 font-display text-5xl md:text-6xl">Worn from Mechi to Mahakali.</h2>
          </div>
          <div className="hidden items-center gap-2 text-sm uppercase tracking-[0.25em] text-primary md:flex">
            <Star className="h-4 w-4 fill-current" /> 4.9 / 2,317 reviews
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8, rotate: i % 2 === 0 ? -1 : 1 }}
              className="relative rounded-2xl border bg-card p-8 shadow-soft transition-shadow hover:shadow-luxe"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-primary/10" />
              <div className="mb-4 flex gap-1 text-accent">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="font-display text-2xl leading-snug text-foreground">
                "{r.body}"
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-muted-foreground">
                <span className="text-foreground">{r.name}</span>
                <span>{r.place}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
