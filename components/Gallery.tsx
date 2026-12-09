"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UNIVERSES } from "@/lib/flowers";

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
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + (el.scrollWidth - window.innerWidth),
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
      gsap.utils.toArray<HTMLElement>(".gal-img").forEach((img) => {
        gsap.fromTo(img, { y: 60, rotate: -4 }, { y: -60, rotate: 4, ease: "none", scrollTrigger: { trigger: img, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden">
      <div ref={track} className="flex h-full w-max">
        <div className="flex h-full w-[100vw] shrink-0 flex-col items-center justify-center px-8 text-center">
          <p className="text-xs uppercase tracking-[0.4em]">La colección</p>
          <h2 className="serif mt-4 text-5xl md:text-8xl">
            Six flowers.
            <br />
            <em>Infinite feelings.</em>
          </h2>
        </div>
        {UNIVERSES.map((u, i) => (
          <article
            key={u.id}
            className="relative flex h-full w-[100vw] shrink-0 items-center justify-center overflow-hidden md:w-[70vw]"
            style={{ background: `linear-gradient(160deg, ${u.colors[2]}, ${u.colors[1]})` }}
          >
            <span className="serif absolute left-6 top-6 text-sm tracking-[0.3em]" style={{ color: u.colors[0] }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="serif pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[14vw] leading-none italic opacity-25 md:text-[9vw]" style={{ color: u.colors[0] }}>
              {u.name}
            </h3>
            {u.bouquet && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={u.bouquet} alt={u.name} loading="lazy" className="gal-img bouquet-img relative h-[70vh] w-auto object-contain" />
            )}
            <p className="serif absolute bottom-10 text-2xl italic" style={{ color: u.colors[0] }}>
              {u.tagline}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
