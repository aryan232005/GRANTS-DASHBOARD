"use client";

import { useEffect, useRef } from "react";

function lerp(current: number, target: number, factor: number) {
  return current + (target - current) * factor;
}

function clamp(min: number, max: number, v: number) {
  return Math.min(max, Math.max(min, v));
}

const CHIPS = [
  { label: "$4.2B", sub: "tracked this year", side: "left" as const, top: "18%" },
  { label: "184", sub: "countries covered", side: "right" as const, top: "30%" },
  { label: "6,400+", sub: "live programs", side: "left" as const, top: "58%" },
  { label: "3 days", sub: "to next deadline", side: "right" as const, top: "68%" },
];

export default function ThesisParallax() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftChipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightChipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const state = useRef({
    gridY: { current: 60, target: 60 },
    left: [{ x: -200, o: 0 }, { x: -200, o: 0 }],
    right: [{ x: 200, o: 0 }, { x: 200, o: 0 }],
  });

  useEffect(() => {
    let raf = 0;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function frame() {
      const section = sectionRef.current;
      if (!section) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress = clamp(0, 1, (windowHeight - rect.top) / (windowHeight + rect.height));

      const s = state.current;

      // Background grid drifts upward like the rainbow layer, from +60px to -80px
      const targetGridY = 60 + progress * -140;
      s.gridY.current = lerp(s.gridY.current, targetGridY, 0.06);
      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(0, ${s.gridY.current}px, 0)`;
      }

      const inView = progress > 0.12 && progress < 0.92;

      leftChipRefs.current.forEach((el, i) => {
        if (!el) return;
        const targetX = inView ? 0 : -160;
        const targetO = inView ? 1 : 0;
        s.left[i].x = lerp(s.left[i].x, targetX, 0.05);
        s.left[i].o = lerp(s.left[i].o, targetO, 0.05);
        el.style.transform = `translate3d(${s.left[i].x}px, ${progress * -30}px, 0)`;
        el.style.opacity = String(s.left[i].o);
      });

      rightChipRefs.current.forEach((el, i) => {
        if (!el) return;
        const targetX = inView ? 0 : 160;
        const targetO = inView ? 1 : 0;
        s.right[i].x = lerp(s.right[i].x, targetX, 0.05);
        s.right[i].o = lerp(s.right[i].o, targetO, 0.05);
        el.style.transform = `translate3d(${s.right[i].x}px, ${progress * -30}px, 0)`;
        el.style.opacity = String(s.right[i].o);
      });

      raf = requestAnimationFrame(frame);
    }

    if (prefersReducedMotion) {
      leftChipRefs.current.forEach((el) => el && (el.style.opacity = "1"));
      rightChipRefs.current.forEach((el) => el && (el.style.opacity = "1"));
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => cancelAnimationFrame(raf);
  }, []);

  const leftChips = CHIPS.filter((c) => c.side === "left");
  const rightChips = CHIPS.filter((c) => c.side === "right");

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
      style={{
        background: "linear-gradient(180deg, #05070A 0%, #0A1B2B 30%, #0F3049 62%, #1C4F63 100%)",
      }}
    >
      {/* Drifting data grid, standing in for the rainbow layer */}
      <div
        ref={gridRef}
        className="absolute inset-x-0 top-0 h-full opacity-[0.18] will-change-transform"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,214,176,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(232,214,176,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 40%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 40%, black 30%, transparent 75%)",
        }}
      />

      {/* Left-side stat chips, taking the place of the left cloud */}
      <div className="hidden sm:block absolute left-6 md:left-10 top-0 h-full w-[220px] z-10">
        {leftChips.map((c, i) => (
          <div
            key={c.label}
            ref={(el) => {
              leftChipRefs.current[i] = el;
            }}
            className="absolute liquid-glass rounded-2xl px-5 py-4 will-change-transform opacity-0"
            style={{ top: c.top }}
          >
            <div className="font-display italic text-2xl text-[#F5F2E8]">{c.label}</div>
            <div className="text-[11px] text-[#8A9B8E] uppercase tracking-[0.15em] mt-1">{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Right-side stat chips, taking the place of the right cloud */}
      <div className="hidden sm:block absolute right-6 md:right-10 top-0 h-full w-[220px] z-10">
        {rightChips.map((c, i) => (
          <div
            key={c.label}
            ref={(el) => {
              rightChipRefs.current[i] = el;
            }}
            className="absolute liquid-glass rounded-2xl px-5 py-4 will-change-transform opacity-0 text-right"
            style={{ top: c.top }}
          >
            <div className="font-display italic text-2xl text-[#F5F2E8]">{c.label}</div>
            <div className="text-[11px] text-[#8A9B8E] uppercase tracking-[0.15em] mt-1">{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Thesis content */}
      <div className="relative z-20 max-w-3xl px-6 text-center">
        <p className="font-display italic text-white text-xl sm:text-2xl md:text-4xl leading-[1.45] md:leading-[1.5]">
          &ldquo;Grants Dashboard exists because deadlines don&apos;t wait. We track thousands of funding
          programs across governments, foundations, and multilaterals — so you spend your time writing
          the application, not hunting for it.&rdquo;
        </p>
        <div className="mt-6 md:mt-8 text-white/70 text-sm md:text-base tracking-wide uppercase">
          The Grants Dashboard mission
        </div>
      </div>
    </section>
  );
}
