import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Mountain, ShieldCheck, Sparkles, Truck } from "lucide-react";
import HeroCanvas from "@/components/HeroCanvas";
import { SvgFollowScroll } from "@/components/ui/svg-follow-scroll";
import { ProductCard } from "@/components/ProductCard";
import { CursorGlow } from "@/components/CursorGlow";
import { Testimonials } from "@/components/Testimonials";
import { Process } from "@/components/Process";
import { Newsletter } from "@/components/Newsletter";
import { ScrollOrbs } from "@/components/ScrollOrbs";
import teeMaroonMask from "@/assets/tee-maroon-mask.png";
import teeGreenLeaf from "@/assets/tee-green-leaf.png";
import teeOrangeGraffiti from "@/assets/tee-orange-graffiti.png";
import teeBrownSplit from "@/assets/tee-brown-split.png";
import teeNavyGeo from "@/assets/tee-navy-geo.png";
import teeCreamTribal from "@/assets/tee-cream-tribal.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Raktim — Premium Tees Crafted in Nepal" },
      {
        name: "description",
        content:
          "Raktim is a Kathmandu atelier crafting premium oversized t-shirts. Hand-finished, limited drops, free shipping across Nepal. Prices in NRs.",
      },
      { property: "og:title", content: "Raktim — Premium Tees" },
      {
        property: "og:description",
        content: "Hand-finished t-shirts from the heart of Nepal.",
      },
    ],
  }),
  component: Index,
});

type Tee = {
  name: string;
  price: number;
  tag: string;
  image: string;
  bg: string; // bg tint colour (hex) for hero
  accent: string; // accent text colour
};

const tees: Tee[] = [
  { name: "Rakta Mask",     price: 2890, tag: "Bestseller", image: teeMaroonMask,    bg: "#5c1216", accent: "#f3d6a8" },
  { name: "Patan Orange",   price: 2490, tag: "New",        image: teeOrangeGraffiti, bg: "#8a3d12", accent: "#fce8c8" },
  { name: "Himal Forest",   price: 2790, tag: "Limited",    image: teeGreenLeaf,      bg: "#2f4d2a", accent: "#e6f3c4" },
  { name: "Kaski Cocoa",    price: 2690, tag: "Soft Pima",  image: teeBrownSplit,     bg: "#4b2a1d", accent: "#f0e2cf" },
  { name: "Nilgiri Night",  price: 2990, tag: "New",        image: teeNavyGeo,        bg: "#0f1d3a", accent: "#e8c46a" },
  { name: "Annapurna Sand", price: 2390, tag: "Drop 02",    image: teeCreamTribal,    bg: "#7a6645", accent: "#1a1410" },
];

function Index() {
  const [active, setActive] = useState(0);
  const tee = tees[active];
  const next = () => setActive((i) => (i + 1) % tees.length);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <CursorGlow />

      <HeroCanvas />

      <Marquee />
      <Collection tees={tees} setActive={setActive} />
      <SvgFollowScroll />
      <Testimonials />
      <Process />
      <Story />
      <Newsletter />
      <Footer />
    </main>
  );
}

function Marquee() {
  const words = ["Hand stitched", "Pima cotton", "Made in Nepal", "Six shades", "Free shipping", "Limited drops"];
  return (
    <div className="overflow-hidden border-y bg-cream py-5">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex w-max gap-12 whitespace-nowrap font-display text-3xl text-primary"
      >
        {[...words, ...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-12">
            {w} <span className="text-accent">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Collection({ tees, setActive }: { tees: Tee[]; setActive: (i: number) => void }) {
  return (
    <section id="shop" className="relative mx-auto max-w-7xl px-6 py-28">
      <ScrollOrbs />
      <div className="relative mb-14 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">01 · The Drop</p>
          <h2 className="mt-3 font-display text-5xl md:text-6xl">A quiet collection.</h2>
        </div>
        <a href="#" className="hidden text-xs uppercase tracking-[0.25em] text-primary hover:text-accent md:inline-flex">
          View all →
        </a>
      </div>

      <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tees.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            onClick={() => {
              setActive(i);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <ProductCard name={p.name} price={p.price} tag={p.tag} image={p.image} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Story() {
  const features = [
    { icon: ShieldCheck, title: "Lifetime stitching", body: "Every seam re-stitched in our Thamel atelier, free, forever." },
    { icon: Truck, title: "Free Nepal shipping", body: "From Mechi to Mahakali — at our cost. International from NRs 1,400." },
    { icon: Sparkles, title: "Numbered drops", body: "Each tee is numbered. Once a drop sells out, it never returns." },
  ];
  return (
    <section id="story" className="bg-cream py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">06 · The Promise</p>
        <h2 className="mt-3 max-w-3xl font-display text-5xl md:text-6xl text-balance">
          Slow fashion, the way our <span className="italic text-primary">hajurAama</span> made it.
        </h2>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {features.map((f) => (
            <motion.div
              key={f.title}
              whileHover={{ y: -10, rotate: -1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="group rounded-2xl border bg-card p-8 shadow-soft transition-shadow hover:shadow-luxe"
            >
              <motion.span whileHover={{ rotate: 20, scale: 1.1 }} className="inline-block">
                <f.icon className="h-7 w-7 text-primary" />
              </motion.span>
              <h3 className="mt-5 font-display text-2xl">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary-deep text-primary-foreground" style={{ backgroundColor: "var(--primary-deep)" }}>
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <Mountain className="h-5 w-5 text-accent" />
            <span className="font-display text-3xl">Raktim</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/70">
            Premium oversized tees, hand-finished in Kathmandu. Built for the long walk.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Shop</p>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li><a href="#">All tees</a></li><li><a href="#">Limited drops</a></li><li><a href="#">Gift cards</a></li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Visit</p>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li>Thamel Marg, Kathmandu</li><li>+977 1 4000000</li><li>hello@raktim.np</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs uppercase tracking-[0.25em] text-primary-foreground/60">
          <p>© 2082 BS · Raktim Threads Pvt. Ltd.</p>
          <p>Made with ♥ in Nepal</p>
        </div>
      </div>
    </footer>
  );
}
