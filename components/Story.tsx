"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BUD_FRAMES } from "@/lib/flowers";

gsap.registerPlugin(ScrollTrigger);

const STORY = [
  "Al amanecer, en el jardín.",
  "Rocío sobre cada pétalo.",
  "Tallos frescos, cortados a mano.",
  "Compuestos en nuestro estudio.",
  "Envueltos con lujo, entregados con amor.",
];

export default function Story() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pinned scroll-bloom: the rosebud opens frame by frame with scroll and
      // closes again when scrolling back. Lenis stops = animation pauses.
      const frames = gsap.utils.toArray<HTMLElement>(".bud-frame");
      gsap.set(frames, { autoAlpha: 0 });
      gsap.set(frames[0], { autoAlpha: 1 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".bloom-pin", start: "top top", end: "+=2200", scrub: 0.6, pin: true },
      });
      tl.fromTo(".bud-stage", { scale: 0.7, rotate: -8 }, { scale: 1.08, rotate: 0, ease: "none", duration: frames.length }, 0);
      frames.slice(1).forEach((f, i) => {
        tl.to(f, { autoAlpha: 1, duration: 0.6, ease: "none" }, i + 0.4).to(frames[i], { autoAlpha: 0, duration: 0.6, ease: "none" }, i + 0.7);
      });
      tl.fromTo(".bloom-ring", { scale: 0.3, opacity: 0 }, { scale: 1.7, opacity: 0.45, stagger: 0.3, ease: "none", duration: frames.length }, 0)
        .fromTo(".bloom-word", { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.15, ease: "power2.out", duration: 0.8 }, frames.length - 1.4);

      gsap.utils.toArray<HTMLElement>(".story-line").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 60, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", scrollTrigger: { trigger: el, start: "top 88%", end: "top 55%", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} id="historia">
      <section className="bloom-pin relative flex h-[100svh] items-center justify-center overflow-hidden" style={{ background: "radial-gradient(circle at 50% 45%, #fff 0%, var(--ivory) 55%, #f6e7e0 100%)" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="bloom-ring absolute h-[60vmin] w-[60vmin] rounded-full border" style={{ borderColor: "var(--blush)" }} />
        ))}
        <div className="bud-stage relative h-[64vmin] w-[64vmin]">
          {BUD_FRAMES.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={i === 0 ? "Capullo de rosa" : ""} className="bud-frame bouquet-img absolute inset-0 h-full w-full object-contain" onError={(e) => (e.currentTarget.style.display = "none")} />
          ))}
        </div>
        <h2 className="serif absolute bottom-[9vh] flex flex-wrap justify-center gap-x-[0.3em] px-6 text-center text-4xl italic md:text-6xl" style={{ color: "var(--burgundy)" }}>
          {"Beautiful things take time to bloom.".split(" ").map((w, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <span className="bloom-word inline-block">{w}</span>
            </span>
          ))}
        </h2>
        <p className="absolute top-8 text-[10px] uppercase tracking-[0.35em] opacity-60" style={{ color: "var(--burgundy)" }}>
          Sigue bajando para verla florecer
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-[18vh] text-center" style={{ color: "var(--burgundy)" }}>
        {STORY.map((s) => (
          <p key={s} className="story-line serif my-[12vh] text-3xl md:text-5xl">
            {s}
          </p>
        ))}
      </section>
    </div>
  );
}
