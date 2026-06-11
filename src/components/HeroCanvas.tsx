import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMagneticButton } from "@/hooks/useMagneticButton";
import logo from "@/assets/logo.png";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 151;
const FRAME_PATH = (i: number) => `/frames/frame-${String(i).padStart(3, "0")}.jpg`;

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const shopBtn = useMagneticButton<HTMLButtonElement>();
  const exploreBtn = useMagneticButton<HTMLButtonElement>();

  useEffect(() => {
    const images: HTMLImageElement[] = [];
    let loaded = 0;
    const onLoad = () => {
      loaded++;
      setProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
      if (loaded === TOTAL_FRAMES) setIsLoaded(true);
    };
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);
      img.onload = onLoad;
      img.onerror = onLoad;
      images.push(img);
    }
    imagesRef.current = images;
    return () => {
      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const images = imagesRef.current;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      drawFrame(frameIndexRef.current);
    };

    const drawFrame = (index: number) => {
      const img = images[index];
      if (!img || !img.complete) return;
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      ctx.clearRect(0, 0, cw, ch);
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = cw / ch;
      let w: number, h: number, x: number, y: number;
      if (canvasRatio > imgRatio) {
        w = cw;
        h = cw / imgRatio;
        x = 0;
        y = (ch - h) / 2;
      } else {
        h = ch;
        w = ch * imgRatio;
        x = (cw - w) / 2;
        y = 0;
      }
      ctx.drawImage(img, x, y, w, h);
    };

    drawFrame(0);
    resizeCanvas();

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        const i = Math.min(TOTAL_FRAMES - 1, Math.floor(self.progress * TOTAL_FRAMES));
        if (i !== frameIndexRef.current) {
          frameIndexRef.current = i;
          drawFrame(i);
        }
      },
    });

    const overlay = overlayRef.current;
    const cta = ctaRef.current;

    const tweens: gsap.core.Tween[] = [];
    if (overlay) {
      tweens.push(
        gsap.fromTo(overlay, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0,
          scrollTrigger: { trigger: container, start: "top top", end: "15% top", scrub: true },
        }),
        gsap.fromTo(overlay, { opacity: 1 }, {
          opacity: 0,
          scrollTrigger: { trigger: container, start: "40% top", end: "55% top", scrub: true },
        }),
      );
    }
    if (cta) {
      tweens.push(
        gsap.fromTo(cta, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0,
          scrollTrigger: { trigger: container, start: "70% top", end: "90% top", scrub: true },
        }),
      );
    }

    let t: number;
    const onResize = () => {
      clearTimeout(t);
      t = window.setTimeout(resizeCanvas, 120);
    };
    window.addEventListener("resize", onResize);

    return () => {
      st.kill();
      tweens.forEach((tw) => tw.kill());
      window.removeEventListener("resize", onResize);
      clearTimeout(t);
    };
  }, [isLoaded]);

  return (
    <section id="home" className="relative bg-[#1a0608] text-cream">
      {!isLoaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1a0608]">
          <img src={logo} alt="Arorawave" className="mb-8 h-24 w-auto opacity-90" />
          <div className="h-[2px] w-64 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-accent via-white to-accent transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/40">
            Loading experience — {progress}%
          </p>
        </div>
      )}

      <div ref={containerRef} className="relative" style={{ height: "500vh" }}>
        <div className="sticky top-0 left-0 h-screen w-full overflow-hidden">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
            style={{ display: isLoaded ? "block" : "none" }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1a0608]/40 via-transparent to-[#1a0608]/80" />

          {/* Top brand bar */}
          <header className="absolute top-0 left-0 z-20 flex w-full items-center justify-between px-6 py-6 md:px-10">
            <a href="#home" className="flex items-center gap-3">
              <img src={logo} alt="Arorawave logo" className="h-9 w-auto" />
              <span className="font-display text-xl tracking-[0.35em] text-white/90">
                ARORAWAVE
              </span>
            </a>
            <nav className="hidden gap-10 text-[10px] uppercase tracking-[0.35em] text-white/70 md:flex">
              {["Shop", "Atelier", "Journal", "Visit"].map((i) => (
                <a key={i} href="#" className="transition-colors hover:text-accent">
                  {i}
                </a>
              ))}
            </nav>
            <button className="rounded-full border border-white/25 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-white/80 backdrop-blur transition-colors hover:border-accent hover:text-accent">
              Bag · 0
            </button>
          </header>

          {/* Intro overlay */}
          <div
            ref={overlayRef}
            className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center"
            style={{ opacity: 0 }}
          >
            <p className="mb-5 text-[11px] uppercase tracking-[0.45em] text-white/60">
              Premium Streetwear · Crafted in Nepal
            </p>
            <img src={logo} alt="" className="mb-6 h-20 w-auto md:h-28" />
            <h1
              className="font-display text-5xl uppercase tracking-[0.25em] text-white sm:text-6xl md:text-7xl lg:text-8xl"
              style={{ textShadow: "0 0 80px rgba(168,50,58,0.55)" }}
            >
              Arorawave
            </h1>
            <p className="mt-6 max-w-xl text-base font-light tracking-wide text-white/70 md:text-xl">
              Premium streetwear crafted for the bold.
            </p>
          </div>

          {/* CTA overlay */}
          <div
            ref={ctaRef}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center"
            style={{ opacity: 0 }}
          >
            <p className="mb-10 text-lg font-light tracking-wide text-white/70 md:text-xl">
              Discover the collection
            </p>
            <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
              <button
                ref={shopBtn.ref}
                onMouseMove={shopBtn.onMouseMove}
                onMouseLeave={shopBtn.onMouseLeave}
                onClick={() =>
                  document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })
                }
                className="min-w-[220px] rounded-xl bg-accent px-10 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#1a0608] transition-colors duration-500 hover:bg-white"
                style={{ transition: "transform 0.3s ease, background-color 0.5s" }}
              >
                Shop Collection
              </button>
              <button
                ref={exploreBtn.ref}
                onMouseMove={exploreBtn.onMouseMove}
                onMouseLeave={exploreBtn.onMouseLeave}
                onClick={() =>
                  document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })
                }
                className="min-w-[220px] rounded-xl border border-white/30 px-10 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white transition-colors duration-500 hover:bg-white/10"
                style={{ transition: "transform 0.3s ease, background-color 0.5s" }}
              >
                Explore Story
              </button>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-white/40">
            Scroll ↓
          </div>
        </div>
      </div>
    </section>
  );
}
