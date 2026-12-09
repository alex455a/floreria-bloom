"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UNIVERSES, bouquet, petal } from "@/lib/flowers";

gsap.registerPlugin(ScrollTrigger);

const OCCASIONS = ["Cumpleaños", "Bodas", "Romance", "Celebraciones", "Gracias", "Porque sí"];
// Campaign order from the reference: sunflowers, peonies, lavender, roses (centre), lilies, tulips.
const CAMPAIGN = ["sunflowers", "peonies", "lavender", "roses", "lilies", "tulips"].map((id) => UNIVERSES.find((u) => u.id === id)!);

export default function Finale() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Petal waterfall, scroll-controlled, using every universe's real petals.
      const petals = gsap.utils.toArray<HTMLElement>(".fall-petal");
      gsap.set(petals, { x: () => gsap.utils.random(0, window.innerWidth), y: () => gsap.utils.random(-500, -60), rotate: () => gsap.utils.random(0, 360) });
      gsap.to(petals, {
        y: () => window.innerHeight + gsap.utils.random(60, 500),
        x: () => `+=${gsap.utils.random(-120, 160)}`,
        rotate: "+=540",
        ease: "none",
        scrollTrigger: { trigger: ".fall", start: "top top", end: "+=1400", scrub: 1, pin: true },
      });
      gsap.fromTo(".fall-title span", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.12, scrollTrigger: { trigger: ".fall", start: "top top", end: "+=800", scrub: true } });

      gsap.from(".occ", { y: 60, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".occ-grid", start: "top 80%" } });

      // Campaign: bouquets rise into a lineup, the centre one last and largest.
      gsap.from(".camp-b", { yPercent: 60, opacity: 0, stagger: { each: 0.08, from: "edges" }, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".camp", start: "top 70%" } });
      gsap.from(".camp-title span", { yPercent: 100, opacity: 0, stagger: 0.1, duration: 0.9, scrollTrigger: { trigger: ".camp", start: "top 75%" } });
      gsap.from(".footer-line", { y: 30, opacity: 0, scrollTrigger: { trigger: ".footer-line", start: "top 92%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <section className="mx-auto max-w-6xl px-6 py-[16vh]" style={{ color: "var(--burgundy)" }}>
        <p className="text-center text-[11px] uppercase tracking-[0.4em]">Para cada momento</p>
        <div className="occ-grid mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {OCCASIONS.map((o, i) => {
            const u = UNIVERSES[i];
            return (
              <div key={o} className="occ group relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl p-6" style={{ background: u.bg, color: u.ink }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={bouquet(u)} alt="" loading="lazy" className="absolute -right-4 -top-2 h-[95%] w-auto object-contain transition duration-700 group-hover:-translate-y-2 group-hover:rotate-3 group-hover:scale-105" />
                <span className="serif relative text-2xl md:text-4xl">{o}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="fall relative flex h-[100svh] items-center justify-center overflow-hidden" style={{ background: "radial-gradient(circle at 50% 50%, #9b1d47, #5a0c26)" }}>
        {Array.from({ length: 54 }).map((_, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={petal(UNIVERSES[i % 6], i)} alt="" className="fall-petal storm-petal" style={{ width: 50 + (i % 3) * 30, height: 50 + (i % 3) * 30, filter: i % 3 === 2 ? "blur(2px)" : undefined }} onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
        ))}
        <h2 className="fall-title serif relative text-center text-6xl italic md:text-9xl" style={{ color: "var(--ivory)" }}>
          <span className="inline-block">Let</span> <span className="inline-block">life</span> <span className="inline-block">bloom.</span>
        </h2>
      </section>

      <section className="camp relative overflow-hidden px-4 pb-[6vh] pt-[14vh]" style={{ background: "radial-gradient(120% 80% at 50% 70%, #fff 0%, var(--ivory) 60%, #f3e6dc 100%)" }}>
        <h2 className="camp-title serif text-center leading-[0.9]" style={{ color: "var(--burgundy)" }}>
          <span className="block text-[9vw] uppercase opacity-80 md:text-[6.5vw]">Let your feelings</span>
          <span className="block text-[11vw] italic md:text-[8vw]" style={{ color: "var(--gold)" }}>
            bloom.
          </span>
        </h2>
        <div className="-mt-[6vw] flex items-end justify-center">
          {CAMPAIGN.map((u, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={u.id} src={bouquet(u)} alt={u.name} loading="lazy" className="camp-b bouquet-img -mx-[2.5vw] w-auto object-contain transition duration-500 hover:-translate-y-4" style={{ height: i === 3 ? "52vh" : "40vh", zIndex: i === 3 ? 5 : 5 - Math.abs(3 - i) }} />
          ))}
        </div>
      </section>

      <footer className="px-6 pb-12 pt-10 text-center" style={{ background: "var(--ivory)", color: "var(--burgundy)" }}>
        <p className="footer-line serif text-3xl italic md:text-5xl">Good things grow with love.</p>
        <p className="mt-6 text-[10px] uppercase tracking-[0.3em] opacity-60">bloom. — The Art of Flowers · Proyecto demo</p>
      </footer>
    </div>
  );
}
