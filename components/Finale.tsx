"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UNIVERSES } from "@/lib/flowers";

gsap.registerPlugin(ScrollTrigger);

const OCCASIONS = ["Cumpleaños", "Bodas", "Romance", "Celebraciones", "Gracias", "Porque sí"];

export default function Finale() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Petal waterfall controlled by scroll.
      const petals = gsap.utils.toArray<HTMLElement>(".fall-petal");
      gsap.set(petals, { x: () => gsap.utils.random(0, window.innerWidth), y: () => gsap.utils.random(-400, -50), rotate: () => gsap.utils.random(0, 360) });
      gsap.to(petals, {
        y: () => window.innerHeight + gsap.utils.random(50, 400),
        rotate: "+=540",
        x: "+=" + 80,
        ease: "none",
        scrollTrigger: { trigger: ".fall", start: "top top", end: "+=1200", scrub: 1, pin: true },
      });
      gsap.fromTo(".fall-title", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, scrollTrigger: { trigger: ".fall", start: "top top", end: "+=900", scrub: true } });

      gsap.from(".occ", { y: 40, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: ".occ-grid", start: "top 80%" } });
      gsap.from(".camp img", { y: 80, opacity: 0, stagger: 0.1, scrollTrigger: { trigger: ".camp", start: "top 75%" } });
      gsap.from(".footer-line", { y: 30, opacity: 0, scrollTrigger: { trigger: ".footer-line", start: "top 90%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <section className="mx-auto max-w-6xl px-6 py-[16vh]">
        <p className="text-center text-xs uppercase tracking-[0.4em]">Para cada momento</p>
        <div className="occ-grid mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {OCCASIONS.map((o, i) => (
            <div key={o} className="occ flex aspect-[4/3] items-end rounded-2xl p-6" style={{ background: `linear-gradient(150deg, ${UNIVERSES[i].colors[2]}, ${UNIVERSES[i].colors[1]})` }}>
              <span className="serif text-2xl md:text-4xl" style={{ color: UNIVERSES[i].colors[0] }}>
                {o}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="fall relative flex h-[100svh] items-center justify-center overflow-hidden" style={{ background: "var(--burgundy)" }}>
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i} className="fall-petal petal" style={{ left: 0, top: 0, background: i % 2 ? "var(--blush)" : "#FFB3C1", width: 14 + (i % 3) * 6, height: 20 + (i % 3) * 8 }} />
        ))}
        <h2 className="fall-title serif relative text-6xl italic md:text-9xl" style={{ color: "var(--ivory)" }}>
          Let life bloom.
        </h2>
      </section>

      <section className="camp flex flex-wrap items-end justify-center gap-2 px-4 py-[12vh] md:gap-0">
        {UNIVERSES.map((u) =>
          u.bouquet ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={u.id} src={u.bouquet} alt={u.name} loading="lazy" className="bouquet-img h-[28vh] w-auto object-contain md:-mx-6 md:h-[42vh]" />
          ) : null
        )}
      </section>

      <footer className="px-6 pb-12 pt-6 text-center" style={{ background: "var(--ivory)" }}>
        <p className="footer-line serif text-3xl italic md:text-5xl">Good things grow with love.</p>
        <p className="mt-6 text-xs uppercase tracking-[0.3em] opacity-60">BLOOM — The Art of Flowers · Proyecto demo</p>
      </footer>
    </div>
  );
}
