"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UNIVERSES, bouquet } from "@/lib/flowers";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = track.current!;
      const tween = gsap.to(el, {
        x: () => -(el.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + (el.scrollWidth - window.innerWidth), scrub: 1, pin: true, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>(".gal-card").forEach((card) => {
        const img = card.querySelector(".gal-img");
        const word = card.querySelector(".gal-word");
        gsap.fromTo(img, { y: 80, rotate: -6, scale: 0.9 }, { y: -40, rotate: 4, scale: 1, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        gsap.fromTo(word, { xPercent: 20 }, { xPercent: -20, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="coleccion" className="relative h-[100svh] overflow-hidden">
      <div ref={track} className="flex h-full w-max">
        <div className="flex h-full w-[100vw] shrink-0 flex-col items-center justify-center px-8 text-center" style={{ background: "var(--ivory)", color: "var(--burgundy)" }}>
          <p className="text-[11px] uppercase tracking-[0.4em]">La colección</p>
          <h2 className="serif mt-4 text-5xl uppercase md:text-8xl">
            Six flowers.
            <br />
            <em className="normal-case">Infinite feelings.</em>
          </h2>
          <p className="mt-8 text-[10px] uppercase tracking-[0.35em] opacity-60">Sigue bajando →</p>
        </div>
        {UNIVERSES.map((u, i) => (
          <article key={u.id} className="gal-card relative flex h-full w-[100vw] shrink-0 items-center justify-center overflow-hidden md:w-[72vw]" style={{ background: u.bg, color: u.ink }}>
            <span className="absolute left-8 top-8 text-[11px] uppercase tracking-[0.3em]">
              {String(i + 1).padStart(2, "0")} — {u.name}
            </span>
            <h3 className="gal-word serif pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center text-[20vw] leading-none italic md:text-[13vw]" style={{ opacity: 0.12 }}>
              {u.flower}
            </h3>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={bouquet(u)} alt={u.name} loading="lazy" className="gal-img bouquet-img relative h-[68vh] w-auto object-contain" />
            <p className="serif absolute bottom-10 left-8 text-3xl md:text-4xl">
              <span className="uppercase">{u.headline[0]} {u.headline[1]}</span> <em>{u.headline[2]}</em>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
