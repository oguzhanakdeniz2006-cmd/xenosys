"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const text = {
  tr: {
    drag: "Kaydır",
  },
  en: {
    drag: "Scroll",
  },
};

export default function Showcase({ lang = "tr" }: { lang?: "tr" | "en" }) {
  const rafRef = useRef<number | null>(null);
  const [y, setY] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const leftImageRef = useRef<HTMLDivElement | null>(null);
  const rightImageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        setY(window.scrollY || 0);
        rafRef.current = null;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);
useEffect(() => {
  const section = sectionRef.current;
  const left = leftImageRef.current;
  const right = rightImageRef.current;

  if (!section || !left || !right) return;

  const handleScroll = () => {
  const rect = section.getBoundingClientRect();
  const rawProgress = Math.min(
  Math.max((window.innerHeight - rect.top) / (window.innerHeight * 2.25), 0),
  1
);

const eased = 1 - Math.pow(1 - rawProgress, 3);
const offset = 260;

left.style.transform =
  `translate3d(0, calc(-50% - ${(1 - eased) * offset}px), 0)`;

right.style.transform =
  `translate3d(0, calc(-50% + ${(1 - eased) * offset}px), 0)`;

left.style.opacity = `${0.15 + eased * 0.85}`;
right.style.opacity = `${0.15 + eased * 0.85}`;
const scale = 0.9 + eased * 0.1;

left.style.scale = `${scale}`;
right.style.scale = `${scale}`;
};

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  // Bu bölümdeki parallax (hafif)


  return (
    <section
  ref={sectionRef}
  className="relative min-h-[95vh] overflow-hidden bg-[linear-gradient(180deg,#8ec5ff_0%,#dff1ff_60%,#ffffff_100%)]"
>
      {/* Same wave vibe */}
      <div className="absolute -left-40 top-32 h-[520px] w-[820px] rounded-full opacity-30 blur-3xl
                      bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.7),transparent_60%)]" />
      <div className="absolute left-20 top-44 h-[520px] w-[820px] rounded-full opacity-25 blur-3xl
                      bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.65),transparent_60%)]" />
      <div className="absolute -right-64 top-40 h-[520px] w-[820px] rounded-full opacity-20 blur-3xl
                      bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.30),transparent_60%)]" />

      <div className="relative px-8 md:px-16 lg:px-24 pt-28 pb-24">
        <div className="max-w-6xl mx-auto relative min-h-[70vh] flex items-center justify-center">
          {/* Left device */}
          <div
  ref={leftImageRef}
  className="absolute left-0 top-1/2 -translate-y-1/2 w-[46%] max-w-[460px]"
  
>
            <Image
              src="/hero/device-left.png"
              alt="Device Left"
              width={700}
              height={900}
              className="w-full h-auto drop-shadow-[0_40px_80px_rgba(0,0,0,0.75)] select-none"
            />
          </div>

          {/* Right device */}
          <div
  ref={rightImageRef}
  className="absolute right-0 top-1/2 -translate-y-1/2 w-[46%] max-w-[460px]"
  
>
            <Image
              src="/hero/device-right.png"
              alt="Device Right"
              width={700}
              height={900}
              className="w-full h-auto drop-shadow-[0_40px_80px_rgba(0,0,0,0.75)] select-none"
            />
          </div>

          {/* Label bottom-right like Xenosys */}
          <div className="absolute right-0 bottom-0 text-[#6b4f3a] text-lg font-semibold">
            Cerrahi Teleskoplar
            <div className="mt-2 text-xs text-[#7a5a40] flex items-center gap-2 justify-end">
              <span className="inline-block h-[1px] w-10 bg-[#6b4f3a]/30" />
              <span>360</span>
            </div>
          </div>

          {/* Scroll hint left */}
          <div className="absolute left-0 bottom-0 flex items-center gap-3 text-[#7a5a40] text-xs">
            <span className="inline-block h-8 w-5 rounded-full border border-[#6b4f3a]/30 relative">
              <span className="absolute left-1/2 top-2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#6b4f3a]/60" />
            </span>
            <span className="tracking-[0.25em]">{text[lang].drag}</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-b from-transparent to-[#cfe9ff]" />
    </section>
  );
}