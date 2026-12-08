"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

const spring = { stiffness: 110, damping: 24, mass: 0.9 };

const marks = [
  { kind: "garment", position: "left-[3%] top-[12%] w-12 -rotate-12 md:left-[5%] md:top-[18%] md:w-20", ink: "text-accent-text opacity-[0.45]", dx: 5, dy: 6, duration: 13 },
  { kind: "registration", position: "right-[4%] top-[10%] hidden w-14 rotate-6 sm:block lg:right-[7%] lg:top-[14%] lg:w-20", ink: "text-foreground opacity-[0.26]", dx: -4, dy: 5, duration: 17 },
  { kind: "stitch", position: "bottom-[7%] left-[3%] w-16 rotate-[-16deg] md:bottom-[14%] md:left-[7%] md:w-24", ink: "text-foreground opacity-[0.29]", dx: 7, dy: -4, duration: 16 },
  { kind: "carton", position: "bottom-[7%] right-[4%] w-[3.5rem] rotate-6 md:bottom-[15%] md:right-[7%] md:w-24", ink: "text-accent-text opacity-[0.48]", dx: -5, dy: -7, duration: 14 },
] as const;

function CraftMark({ kind }: { kind: (typeof marks)[number]["kind"] }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className="block w-full">
      {kind === "garment" && (
        <>
          <path d="m35 22-12 5L9 43l13 11 10-9v31h32V45l10 9 13-11-14-16-12-5c-2 7-7 10-13 10s-11-3-13-10Z" />
          <path d="M36 71h24m-34-21 6-5m38 5-6-5M40 25c2 3 5 4 8 4s6-1 8-4" strokeDasharray="2.5 3.5" opacity=".65" />
        </>
      )}
      {kind === "registration" && (
        <>
          <path d="M11 32V17h15m44 0h15v15m0 32v15H70m-44 0H11V64M24 35v-6h6m36 0h6v6m0 26v6h-6m-36 0h-6v-6" />
          <circle cx="48" cy="48" r="11" />
          <path d="M48 30v10m0 16v10M30 48h10m16 0h10" />
          <path d="M15 48h7m52 0h7" opacity=".55" />
        </>
      )}
      {kind === "stitch" && (
        <>
          <path d="M8 61c17-13 23 10 41 3 9-3 14-15 6-20-6-4-12 4-8 9 3 4 11 4 17-1l13-12" strokeDasharray="2.5 4.5" />
          <path d="m69 47 16-16c2-2 5 1 3 3L72 50l-6 3 3-6Z" />
          <path d="m81 38 3-3" />
        </>
      )}
      {kind === "carton" && (
        <>
          <path d="m15 37 33-14 32 14v27L48 79 15 64V37Zm0 0 33 15 32-15M48 52v27M33 29l32 15v8l-8 4v-8L24 34" />
          <path d="m20 56 12 6m-12-1 7 3" opacity=".7" />
          <path d="m9 72 7 3m64-52 6 3" strokeDasharray="2 3" opacity=".55" />
        </>
      )}
    </svg>
  );
}

export function HeroAtmosphere() {
  const host = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  useEffect(() => {
    const hero = host.current?.parentElement;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!hero || reduced) return;

    const reset = () => {
      x.set(0);
      y.set(0);
    };
    const track = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType === "touch") return;
      const { left, top, width, height } = hero.getBoundingClientRect();
      if (!width || !height) return;
      x.set((Math.max(0, Math.min(1, (event.clientX - left) / width)) - 0.5) * 26);
      y.set((Math.max(0, Math.min(1, (event.clientY - top) / height)) - 0.5) * 18);
    };

    hero.addEventListener("pointermove", track, { passive: true });
    hero.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    finePointer.addEventListener("change", reset);
    return () => {
      hero.removeEventListener("pointermove", track);
      hero.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      finePointer.removeEventListener("change", reset);
      reset();
    };
  }, [reduced, x, y]);

  return (
    <div ref={host} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_9%_16%,rgba(168,58,44,0.12),transparent_27%),radial-gradient(circle_at_91%_82%,rgba(168,58,44,0.09),transparent_24%)]" />
      <motion.div className="absolute inset-0" style={reduced ? undefined : { x, y }}>
        {marks.map(({ kind, position, ink, dx, dy, duration }, index) => (
          <div key={kind} className={`absolute ${position} ${ink}`}>
            <motion.div
              initial={false}
              animate={reduced ? { x: 0, y: 0 } : { x: [0, dx, 0], y: [0, dy, 0] }}
              transition={reduced ? { duration: 0 } : { duration, delay: index * 0.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <CraftMark kind={kind} />
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
