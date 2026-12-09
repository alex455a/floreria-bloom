"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { UNIVERSES, bouquet, petal, type Universe } from "@/lib/flowers";

const AMBIENT = 16;
const STORM = 40;

function hidePetalOnError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.visibility = "hidden";
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const busy = useRef(false);
  const root = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const bgNext = useRef<HTMLDivElement>(null);
  const flower = useRef<HTMLImageElement>(null);
  const storm = useRef<HTMLDivElement>(null);
  const ambient = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);

  const u = UNIVERSES[index];

  // Preload every bouquet so swaps are instant.
  useEffect(() => {
    UNIVERSES.forEach((x) => {
      const i = new Image();
      i.src = bouquet(x);
    });
  }, []);

  // Intro: petals open into the logo, then the curtain lifts.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(intro.current, { autoAlpha: 0 });
        return;
      }
      gsap
        .timeline()
        .from(".intro-petal", { scale: 0, rotate: (i) => i * 45 - 90, transformOrigin: "50% 100%", duration: 1.1, stagger: 0.06, ease: "back.out(1.6)" })
        .to(".intro-petal", { rotate: (i) => i * 45, duration: 0.8, ease: "power3.inOut" }, "-=0.4")
        .from(".intro-logo", { autoAlpha: 0, y: 20, letterSpacing: "0.5em", duration: 0.8 }, "-=0.5")
        .to(intro.current, { clipPath: "circle(0% at 50% 50%)", duration: 1, ease: "power4.inOut" }, "+=0.3")
        .from(flower.current, { y: 140, scale: 0.85, autoAlpha: 0, duration: 1.3, ease: "power3.out" }, "-=0.6")
        .from(".hl-line", { yPercent: 110, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" }, "<0.1")
        .from(".hero-meta", { autoAlpha: 0, y: 14, stagger: 0.06, duration: 0.6 }, "<0.3")
        .from(ghost.current, { autoAlpha: 0, x: 80, duration: 1.2 }, "<");
    }, root);
    return () => ctx.revert();
  }, []);

  // Ambient petals drifting around the bouquet, with depth (size + blur).
  useEffect(() => {
    const els = gsap.utils.toArray<HTMLElement>(".amb-petal", ambient.current);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const tweens = els.map((el, i) => {
      const depth = i % 3; // 0 far, 1 mid, 2 near
      gsap.set(el, {
        x: gsap.utils.random(0, w),
        y: gsap.utils.random(0, h),
        rotate: gsap.utils.random(0, 360),
        scale: [0.35, 0.6, 1][depth],
        filter: depth === 2 ? "blur(3px)" : depth === 0 ? "blur(1px)" : "none",
        opacity: [0.55, 0.85, 0.9][depth],
      });
      return gsap.to(el, {
        x: `+=${gsap.utils.random(-160, 160)}`,
        y: `+=${gsap.utils.random(80, 220)}`,
        rotate: `+=${gsap.utils.random(-120, 120)}`,
        duration: gsap.utils.random(6, 12),
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    });
    const float = gsap.to(flower.current, { y: "-=16", rotate: 0.8, duration: 2.8, yoyo: true, repeat: -1, ease: "sine.inOut" });
    return () => {
      tweens.forEach((t) => t.kill());
      float.kill();
    };
  }, [index]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (busy.current) return;
      busy.current = true;
      const next = (index + dir + UNIVERSES.length) % UNIVERSES.length;
      const nu: Universe = UNIVERSES[next];
      const w = window.innerWidth;
      const h = window.innerHeight;
      const count = w < 700 ? STORM / 2 : STORM;

      // Build the petal storm from the current + next universe's real petals.
      const layer = storm.current!;
      layer.innerHTML = "";
      const petals: HTMLImageElement[] = [];
      for (let i = 0; i < count; i++) {
        const img = document.createElement("img");
        img.src = petal(i % 2 ? nu : UNIVERSES[index], i);
        img.className = "storm-petal";
        img.onerror = () => (img.style.visibility = "hidden");
        const depth = i % 3;
        gsap.set(img, {
          x: w / 2 - 40,
          y: h / 2 - 40,
          scale: [0.5, 0.8, 1.3][depth],
          filter: depth === 2 ? "blur(2px)" : "none",
        });
        layer.appendChild(img);
        petals.push(img);
      }
      bgNext.current!.style.background = nu.bg;

      gsap
        .timeline({
          onComplete: () => {
            busy.current = false;
            layer.innerHTML = "";
            bg.current!.style.background = nu.bg;
            gsap.set(bgNext.current, { clipPath: "circle(0% at 50% 50%)" });
          },
        })
        // 1. bouquet swells, petals spin out into a vortex
        .to(flower.current, { scale: 1.1, duration: 0.25, ease: "power2.out" })
        .to(".hl-line, .hero-meta", { yPercent: -40, autoAlpha: 0, duration: 0.35, stagger: 0.03, ease: "power2.in" }, "<")
        .to(
          petals,
          {
            x: (i) => w / 2 - 40 + Math.cos(i * 0.6) * (140 + i * 16),
            y: (i) => h / 2 - 40 + Math.sin(i * 0.6) * (90 + i * 10),
            rotate: () => gsap.utils.random(-540, 540),
            duration: 0.55,
            ease: "power2.out",
          },
          "<"
        )
        // 2. bouquet exits in the swipe direction while the new colour floods in
        .to(flower.current, { xPercent: -dir * 150, rotate: -dir * 14, autoAlpha: 0, duration: 0.45, ease: "power3.in" }, "-=0.2")
        .to(bgNext.current, { clipPath: "circle(150% at 50% 50%)", duration: 0.7, ease: "power2.inOut" }, "<")
        .add(() => setIndex(next))
        // 3. petals sweep across the screen
        .to(
          petals,
          {
            x: () => (dir > 0 ? -200 : w + 200) + gsap.utils.random(-200, 200),
            y: () => gsap.utils.random(-200, h + 200),
            rotate: "+=240",
            duration: 0.65,
            stagger: 0.006,
            ease: "power2.in",
          },
          "-=0.2"
        )
        // 4. next bouquet enters from the opposite side, text rises back in
        .fromTo(flower.current, { xPercent: dir * 150, rotate: dir * 14, autoAlpha: 0, scale: 0.9 }, { xPercent: 0, rotate: 0, autoAlpha: 1, scale: 1, duration: 0.6, ease: "power3.out" }, "-=0.5")
        .fromTo(".hl-line", { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.55, stagger: 0.07, ease: "power3.out" }, "<0.1")
        .fromTo(".hero-meta", { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.4, stagger: 0.04 }, "<0.15")
        .fromTo(ghost.current, { autoAlpha: 0, x: dir * 80 }, { autoAlpha: 1, x: 0, duration: 0.6 }, "<");
    },
    [index]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // Cursor interaction: bouquet tilts in 3D toward the pointer, petals parallax.
  const tilt = useRef<{ rx: (v: number) => void; ry: (v: number) => void; px: (v: number) => void; py: (v: number) => void } | null>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    gsap.set(flower.current, { transformPerspective: 900 });
    tilt.current = {
      rx: gsap.quickTo(flower.current, "rotationX", { duration: 0.8, ease: "power3" }),
      ry: gsap.quickTo(flower.current, "rotationY", { duration: 0.8, ease: "power3" }),
      px: gsap.quickTo(ambient.current, "x", { duration: 1.2, ease: "power3" }),
      py: gsap.quickTo(ambient.current, "y", { duration: 1.2, ease: "power3" }),
    };
  }, []);
  const onMove = (e: React.PointerEvent) => {
    if (!tilt.current) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    tilt.current.ry(nx * 16);
    tilt.current.rx(-ny * 10);
    tilt.current.px(-nx * 40);
    tilt.current.py(-ny * 30);
  };

  // Click anywhere: a burst of real petals blooms from the pointer.
  const burst = (x: number, y: number) => {
    const layer = storm.current!;
    const n = 14;
    for (let i = 0; i < n; i++) {
      const img = document.createElement("img");
      img.src = petal(u, i + Math.floor(Math.random() * 9));
      img.className = "storm-petal";
      layer.appendChild(img);
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
      const d = gsap.utils.random(90, 220);
      gsap.fromTo(
        img,
        { x: x - 40, y: y - 40, scale: 0.2, rotate: 0, opacity: 1 },
        {
          x: x - 40 + Math.cos(a) * d,
          y: y - 40 + Math.sin(a) * d + 120,
          scale: gsap.utils.random(0.4, 0.9),
          rotate: gsap.utils.random(-300, 300),
          opacity: 0,
          duration: gsap.utils.random(1.1, 1.8),
          ease: "power2.out",
          onComplete: () => img.remove(),
        }
      );
    }
  };

  const onUp = (x: number) => {
    if (dragStart.current === null) return;
    const dx = x - dragStart.current;
    dragStart.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  const ink = u.ink;
  const line = { background: ink, opacity: 0.5 };

  return (
    <section
      ref={root}
      className="relative h-[100svh] w-full overflow-hidden select-none"
      style={{ color: ink, transition: "color .5s" }}
      onPointerDown={(e) => (dragStart.current = e.clientX)}
      onPointerUp={(e) => {
        const moved = dragStart.current !== null && Math.abs(e.clientX - dragStart.current) > 50;
        onUp(e.clientX);
        if (!moved && !(e.target as HTMLElement).closest("button,a") && !busy.current) burst(e.clientX, e.clientY);
      }}
      onPointerMove={onMove}
    >
      <div ref={bg} className="absolute inset-0" style={{ background: UNIVERSES[0].bg }} />
      <div ref={bgNext} className="absolute inset-0" style={{ clipPath: "circle(0% at 50% 50%)" }} />

      {/* Intro curtain */}
      <div
        ref={intro}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center"
        style={{ background: "var(--ivory)", clipPath: "circle(150% at 50% 50%)", pointerEvents: "none" }}
      >
        <div className="relative h-28 w-28">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="intro-petal absolute left-1/2 top-0 h-14 w-8 -translate-x-1/2"
              style={{ background: i % 2 ? "var(--blush)" : "var(--burgundy)", borderRadius: "50% 50% 50% 50% / 70% 70% 30% 30%", transformOrigin: "50% 100%", opacity: 0.9 }}
            />
          ))}
        </div>
        <div className="intro-logo serif mt-8 text-5xl" style={{ color: "var(--burgundy)" }}>
          bloom.
        </div>
      </div>

      {/* Oversized ghost word */}
      <div
        ref={ghost}
        className="serif pointer-events-none absolute right-[-2vw] top-1/2 z-[1] -translate-y-1/2 whitespace-nowrap text-[24vw] leading-none italic md:text-[17vw]"
        style={{ color: ink, opacity: 0.09 }}
      >
        {u.flower}
      </div>

      {/* Ambient petals */}
      <div ref={ambient} className="pointer-events-none absolute inset-0 z-[2]">
        {Array.from({ length: AMBIENT }).map((_, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={petal(u, i)} alt="" className="amb-petal" onError={hidePetalOnError} />
        ))}
      </div>

      {/* Nav */}
      <nav className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 md:px-14">
        <span className="serif text-3xl">bloom.</span>
        <ul className="hidden gap-8 text-[11px] uppercase tracking-[0.25em] md:flex">
          {["Colecciones", "Nuestra historia", "Arma tu ramo", "Ocasiones"].map((l) => (
            <li key={l} className="cursor-pointer opacity-80 transition hover:opacity-100">
              {l}
            </li>
          ))}
        </ul>
      </nav>

      {/* Bouquet */}
      <div className="absolute inset-0 z-10 flex items-center justify-center md:justify-end md:pr-[16vw]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={flower}
          src={bouquet(u)}
          alt={`Ramo ${u.name}`}
          className="bouquet-img h-[62vh] w-auto max-w-[92vw] object-contain md:h-[78vh]"
          draggable={false}
        />
      </div>

      <div ref={storm} className="pointer-events-none absolute inset-0 z-30" />

      {/* Headline block */}
      <div ref={copy} className="absolute left-6 top-[16vh] z-20 max-w-[90vw] md:left-14 md:top-1/2 md:-translate-y-1/2">
        <div className="hero-meta mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em]">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-10" style={line} />
          <span>{u.name}</span>
        </div>
        <h1 className="serif leading-[0.92]">
          {u.headline.map((l, i) => (
            <span key={i} className="block overflow-hidden">
              <span className={`hl-line block ${i === 2 ? "italic normal-case text-[13vw] md:text-[6.4vw]" : "uppercase text-[12vw] md:text-[5.6vw]"}`}>{l}</span>
            </span>
          ))}
        </h1>
        <p className="hero-meta mt-5 max-w-xs text-sm opacity-80">{u.sub}</p>
        <a href="#coleccion" className="hero-meta mt-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em]">
          Descubre la colección <span className="text-lg">⟶</span>
        </a>
      </div>

      {/* Right editorial notes */}
      <div className="hero-meta absolute right-14 top-1/2 z-20 hidden max-w-[11rem] -translate-y-1/2 space-y-6 text-right text-[11px] leading-relaxed lg:block">
        <p>
          <span className="block uppercase tracking-[0.25em] opacity-60">Composición</span>
          {u.flower} frescas, hechas a mano en nuestro estudio.
        </p>
        <p>
          <span className="block uppercase tracking-[0.25em] opacity-60">Significado</span>
          {u.sub}
        </p>
      </div>

      {/* Bottom bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-6 pb-7 md:px-14">
        <span className="serif text-2xl tabular-nums">
          {String(index + 1).padStart(2, "0")} <span className="text-base opacity-60">/ {String(UNIVERSES.length).padStart(2, "0")}</span>
        </span>
        <div className="flex items-center gap-5">
          <button aria-label="Anterior" onClick={() => go(-1)} className="text-xl opacity-80 transition hover:-translate-x-1 hover:opacity-100">
            ⟵
          </button>
          <div className="flex gap-2">
            {UNIVERSES.map((x, i) => (
              <span key={x.id} className="h-px transition-all duration-500" style={{ background: ink, width: i === index ? 36 : 14, opacity: i === index ? 1 : 0.35 }} />
            ))}
          </div>
          <button aria-label="Siguiente" onClick={() => go(1)} className="text-xl opacity-80 transition hover:translate-x-1 hover:opacity-100">
            ⟶
          </button>
        </div>
        <span className="hidden text-[10px] uppercase tracking-[0.3em] opacity-70 md:block">Scroll para florecer ↓</span>
      </div>
    </section>
  );
}
