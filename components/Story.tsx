"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UNIVERSES } from "@/lib/flowers";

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
      // Pinned scroll-bloom: the rose opens with scroll and closes on reverse.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".bloom-pin", start: "top top", end: "+=1600", scrub: 1, pin: true },
      });
      tl.fromTo(".bloom-rose", { scale: 0.35, rotate: -25, filter: "blur(6px)" }, { scale: 1, rotate: 0, filter: "blur(0px)", ease: "none" })
        .fromTo(".bloom-ring", { scale: 0.2, opacity: 0 }, { scale: 1.6, opacity: 0.5, stagger: 0.1, ease: "none" }, 0)
        .fromTo(".bloom-line", { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: "none" }, 0.5);

      gsap.utils.toArray<HTMLElement>(".story-line").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, scrollTrigger: { trigger: el, start: "top 85%", end: "top 55%", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <section className="bloom-pin relative flex h-[100svh] items-center justify-center overflow-hidden" style={{ background: "var(--ivory)" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="bloom-ring absolute h-[60vmin] w-[60vmin] rounded-full border" style={{ borderColor: "var(--blush)" }} />
        ))}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={UNIVERSES[0].bouquet!} alt="Rosa floreciendo" className="bloom-rose bouquet-img h-[70vh] w-auto object-contain" />
        <h2 className="bloom-line serif absolute bottom-[10vh] px-6 text-center text-4xl italic md:text-6xl">
          Beautiful things take time to bloom.
        </h2>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-[20vh] text-center">
        {STORY.map((s) => (
          <p key={s} className="story-line serif my-[12vh] text-3xl md:text-5xl">
            {s}
          </p>
        ))}
      </section>
    </div>
  );
}
