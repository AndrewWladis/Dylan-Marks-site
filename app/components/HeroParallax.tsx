"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type HeroParallaxProps = {
  src: string;
  alt: string;
  name: string;
  tagline: string;
};

export function HeroParallax({ src, alt, name, tagline }: HeroParallaxProps) {
  const [offsetY, setOffsetY] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const update = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const cap = window.innerHeight * 0.4;
        setOffsetY(Math.min(scrollY * 0.42, cap));
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="relative isolate min-h-[min(38vh,240px)] w-full overflow-hidden bg-zinc-900 sm:min-h-[min(72vh,560px)]">
      <div
        className="pointer-events-none absolute left-0 right-0 top-[-12.5%] h-[125%] w-full will-change-transform"
        style={{
          transform: `translate3d(0, ${offsetY}px, 0) scale(1.06)`,
          transformOrigin: "center center",
        }}
      >
        <Image src={src} alt={alt} fill priority className="object-cover opacity-95" sizes="100vw" />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20"
        aria-hidden
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-5 py-8 text-center sm:px-12 sm:py-16">
        <p className="max-w-5xl font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)] sm:text-5xl md:text-6xl lg:text-7xl">
          {name}
        </p>
        <p className="mt-3 max-w-3xl text-base leading-snug text-white/90 drop-shadow-[0_1px_16px_rgba(0,0,0,0.5)] sm:mt-5 sm:text-xl md:text-2xl lg:text-3xl">
          {tagline}
        </p>
      </div>
    </div>
  );
}
