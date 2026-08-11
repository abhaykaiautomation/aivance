"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const Scene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => null,
});

export function HeroCanvas() {
  const [mounted, setMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    setMounted(true);
    return () => media.removeEventListener("change", update);
  }, []);

  const updatePointer = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: (event.clientX - bounds.left) / bounds.width,
      y: (event.clientY - bounds.top) / bounds.height,
    });
  };

  if (prefersReducedMotion) {
    return (
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/80 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:aspect-[3/4] lg:aspect-[5/4]" />
    );
  }

  return (
    <div
      className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/80 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:aspect-[3/4] lg:aspect-[5/4]"
      onMouseMove={updatePointer}
      onMouseLeave={() => setPointer({ x: 0.5, y: 0.5 })}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(52,211,153,0.22),_transparent_45%)]" />
      {!mounted ? null : (
        <Suspense fallback={null}>
          <Scene pointer={pointer} />
        </Suspense>
      )}
    </div>
  );
}
