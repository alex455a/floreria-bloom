"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { UNIVERSES } from "@/lib/flowers";

const PETALS = 36;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const busy = useRef(false);
  const root = useRef<HTMLElement>(null);
  const bouquet = useRef<HTMLImageElement>(null);
  const petalLayer = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const bigType = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);

  const u = UNIVERSES[index];

  // Paint palette as CSS variables so every section follows the active universe.
  const applyPalette = (i: number, duration = 0.9) => {
    const [deep, main, light] = UNIVERSES[i].colors;
    gsap.to(document.documentElement, {
      "--u-deep": deep,
      "--u-main": main,
      "--u-light": light,
      duration,
      ease: "power2.inOut",
    } as gsap.TweenVars);
  };

  // Intro: a bud of petals opens into the logo, then reveals the hero.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    applyPalette(0, 0);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      if (reduce) {
        gsap.set(intro.current, { autoAlpha: 0 });
        return;
      }
      tl.from(".intro-petal", {
        scale: 0,
        rotate: (i) => i * 45 - 90,
        transformOrigin: "50% 100%",
        duration: 1.1,
        stagger: 0.06,
        ease: "back.out(1.6)",
      })
        .to(".intro-petal", { rotate: (i) => i * 45, duration: 0.8, ease: "power3.inOut" }, "-=0.4")
        .from(".intro-logo", { autoAlpha: 0, y: 20, letterSpacing: "0.6em", duration: 0.8 }, "-=0.5")
        .to(intro.current, { clipPath: "circle(0% at 50% 50%)", duration: 1, ease: "power4.inOut" }, "+=0.3")
        .from(bouquet.current, { y: 120, scale: 0.85, autoAlpha: 0, duration: 1.2, ease: "power3.out" }, "-=0.6")
        .from(bigType.current, { autoAlpha: 0, y: 60, duration: 1 }, "<")
        .from(copy.current, { autoAlpha: 0, y: 20, duration: 0.8 }, "-=0.6");
    }, root);
    return () => ctx.revert();
  }, []);

  // Idle float on the bouquet.
  useEffect(() => {
    const t = gsap.to(bouquet.current, { y: "-=14", duration: 2.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
    return () => {
      t.kill();
    };
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (busy.current) return;
      busy.current = true;
      const next = (index + dir + UNIVERSES.length) % UNIVERSES.length;
      const [, main, light] = UNIVERSES[next].colors;
      const w = window.innerWidth;
      const layer = petalLayer.current!;
      layer.innerHTML = "";
      const petals: HTMLDivElement[] = [];
      const count = w < 700 ? PETALS / 2 : PETALS;
      for (let i = 0; i < count; i++) {
        const p = document.createElement("div");
        p.className = "petal";
        p.style.background = i % 3 === 0 ? light : main;
        p.style.left = "50%";
        p.style.top = "50%";
        const depth = (i % 3) + 1; // three parallax layers
        p.style.transform = `scale(${0.6 + depth * 0.35})`;
        layer.appendChild(p);
        petals.push(p);
      }

      const tl = gsap.timeline({
        onComplete: () => {
          busy.current = false;
          layer.innerHTML = "";
        },
      });
      // 1. bouquet swells, petals spiral out
      tl.to(bouquet.current, { scale: 1.12, duration: 0.25, ease: "power2.out" })
        .to(
          petals,
          {
            x: (i) => Math.cos(i * 0.7) * (120 + i * 14) * (i % 2 ? 1 : -1),
            y: (i) => Math.sin(i * 0.7) * (80 + i * 9),
            rotate: () => gsap.utils.random(-360, 360),
            duration: 0.55,
            ease: "power2.out",
          },
          "<"
        )
        // 2. bouquet leaves in swipe direction, palette changes
        .to(bouquet.current, { xPercent: -dir * 140, rotate: -dir * 12, autoAlpha: 0, duration: 0.45, ease: "power3.in" }, "-=0.2")
        .add(() => {
          applyPalette(next, 0.6);
          setIndex(next);
        })
        // 3. petals sweep across the viewport
        .to(petals, {
          x: () => -dir * gsap.utils.random(w * 0.4, w * 0.9),
          y: () => gsap.utils.random(-300, 300),
          rotate: "+=180",
          opacity: 0,
          duration: 0.6,
          stagger: 0.008,
          ease: "power2.in",
        })
        // 4. next bouquet enters from the opposite side
        .fromTo(
          bouquet.current,
          { xPercent: dir * 140, rotate: dir * 12, autoAlpha: 0, scale: 0.9 },
          { xPercent: 0, rotate: 0, autoAlpha: 1, scale: 1, duration: 0.55, ease: "power3.out" },
          "-=0.45"
        )
        .fromTo(copy.current, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, "<0.1")
        .fromTo(bigType.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, "<");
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

  const onDown = (x: number) => (dragStart.current = x);
  const onUp = (x: number) => {
    if (dragStart.current === null) return;
    const dx = x - dragStart.current;
    dragStart.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return (
    <section
      ref={root}
      className="relative h-[100svh] w-full overflow-hidden select-none"
      style={{ background: "radial-gradient(circle at 50% 60%, var(--u-light), var(--ivory) 70%)" }}
      onPointerDown={(e) => onDown(e.clientX)}
      onPointerUp={(e) => onUp(e.clientX)}
    >
      {/* Intro overlay */}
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
              style={{
                background: i % 2 ? "var(--blush)" : "var(--burgundy)",
                borderRadius: "50% 50% 50% 50% / 70% 70% 30% 30%",
                transformOrigin: "50% 100%",
                opacity: 0.9,
              }}
            />
          ))}
        </div>
        <div className="intro-logo serif mt-8 text-5xl tracking-[0.3em]" style={{ color: "var(--burgundy)" }}>
          BLOOM
        </div>
      </div>

      {/* Nav */}
      <nav className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 md:px-12">
        <span className="serif text-2xl tracking-[0.3em]">BLOOM</span>
        <span className="hidden text-xs uppercase tracking-[0.3em] md:block">The Art of Flowers</span>
        <span className="text-xs tabular-nums tracking-widest">
          {String(index + 1).padStart(2, "0")} / {String(UNIVERSES.length).padStart(2, "0")}
        </span>
      </nav>

      {/* Oversized background type */}
      <div
        ref={bigType}
        className="serif pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[22vw] leading-none italic opacity-20 md:text-[16vw]"
        style={{ color: "var(--u-deep)" }}
      >
        {u.flower}
      </div>

      {/* Bouquet */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        {u.bouquet && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={bouquet}
            src={u.bouquet}
            alt={`Ramo ${u.name}`}
            className="bouquet-img h-[72vh] w-auto max-w-[90vw] object-contain"
            draggable={false}
          />
        )}
      </div>

      <div ref={petalLayer} className="pointer-events-none absolute inset-0 z-30" />

      {/* Copy + controls */}
      <div ref={copy} className="absolute bottom-8 left-6 z-20 md:bottom-12 md:left-12">
        <p className="text-xs uppercase tracking-[0.3em]" style={{ color: "var(--u-deep)" }}>
          Colección
        </p>
        <h1 className="serif text-4xl md:text-6xl" style={{ color: "var(--u-deep)" }}>
          {u.name}
        </h1>
        <p className="serif mt-1 text-xl italic md:text-2xl">{u.tagline}</p>
      </div>
      <div className="absolute bottom-8 right-6 z-20 flex gap-3 md:bottom-12 md:right-12">
        {[-1, 1].map((d) => (
          <button
            key={d}
            aria-label={d < 0 ? "Anterior" : "Siguiente"}
            onClick={() => go(d as 1 | -1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border text-lg transition hover:scale-110"
            style={{ borderColor: "var(--u-deep)", color: "var(--u-deep)" }}
          >
            {d < 0 ? "←" : "→"}
          </button>
        ))}
      </div>
      <p className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] opacity-60">
        Desliza para cambiar de mundo
      </p>
    </section>
  );
}
