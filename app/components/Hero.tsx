"use client";

const text = {
  tr: {
    title: "Cerrahi Teleskoplar. Güvenebileceğiniz Hassasiyet.",
    desc: "Profesyonel kullanım için üst düzey optik ve mühendislik. Konfor, netlik ve güvenilirlik için tasarlandı.",
    explore: "Ürünleri İncele",
    contact: "İletişim",
    drag: "Kaydır",
    label: "Cerrahi Teleskoplar",
  },
  en: {
    title: "Surgical Telescopes. Precision You Can Trust.",
    desc: "High-end optics and engineering designed for professional use. Built for comfort, clarity, and reliability.",
    explore: "Explore Products",
    contact: "Contact",
    drag: "Scroll",
    label: "Surgical Telescopes",
  },
};
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import HeroTextReveal from "./HeroTextReveal";
export default function Hero({ lang = "tr" }: { lang?: "tr" | "en" }) {
  const rafRef = useRef<number | null>(null);
  const [y, setY] = useState(0);
  
  const [frame, setFrame] = useState(0);
const heroRef = useRef<HTMLElement | null>(null);
const pinRef = useRef<HTMLDivElement | null>(null);
const pinWrapRef = useRef<HTMLDivElement | null>(null);
const frames = [
  "/hero/glasses.png",
  "/hero/glasses3.png",
  "/hero/glasses2.png",
];

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        setY(window.scrollY || 0);
        setY(window.scrollY || 0);

const scroll = window.scrollY;
const maxScroll = document.body.scrollHeight - window.innerHeight;
const progress = scroll / maxScroll;

const index = Math.min(frames.length - 1, Math.floor(progress * frames.length));
setFrame(index);
console.log("frame index:", index);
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
  gsap.registerPlugin(ScrollTrigger);
console.log("GSAP PIN effect çalıştı");
  const hero = heroRef.current;
const wrap = pinWrapRef.current;

if (!hero || !wrap) return;

const trigger = ScrollTrigger.create({
  trigger: hero,
  start: "top top",
  end: "+=1500",
  pin: wrap,
  scrub: true,
  anticipatePin: 1,
    onUpdate: (self) => {
      const index = Math.min(
        frames.length - 1,
        Math.floor(self.progress * frames.length)
      );
      setFrame(index);
    },
  });

  return () => trigger.kill();
}, []);

  const glassesTranslate = Math.min(y * 0.25, 160);
  const glassesRotate = Math.min(y * 0.01, 6);

  return (
    <section ref={heroRef} className="relative min-h-[220vh] bg-[linear-gradient(180deg,#8ec5ff_0%,#dff1ff_60%,#ffffff_100%)]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#cfe9ff] via-[#b6dbff] to-[#8ec5ff]" />

      {/* Wave glow layers */}
      <div className="absolute -left-40 top-32 h-[520px] w-[820px] rounded-full opacity-40 blur-3xl
                      bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.9),transparent_60%)]" />
      <div className="absolute left-20 top-44 h-[520px] w-[820px] rounded-full opacity-35 blur-3xl
                      bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.65),transparent_60%)]" />
      <div className="absolute -right-64 top-40 h-[520px] w-[820px] rounded-full opacity-30 blur-3xl
                      bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.45),transparent_60%)]" />

      <div className="relative px-8 md:px-16 lg:px-24 pt-40 pb-20">
        <div ref={pinWrapRef} className="max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#9a7a5a]">
              XENOSYS TR / GLOBAL SYSTEMS
            </p>

            <HeroTextReveal
  lines={
    lang === "tr"
      ? [
          "Cerrahi Teleskoplar.",
          "Güvenebileceğiniz",
          "Hassasiyet.",
        ]
      : [
          "Surgical Telescopes.",
          "Precision You",
          "Can Trust.",
        ]
  }
  className="text-[42px] md:text-[55px] font-semibold tracking-[-0.03em] leading-[1.05] text-[#6f4b33]"
/>

            <p className="mt-8 max-w-xl text-base md:text-lg text-[#8b6b4d] leading-relaxed">
  {text[lang].desc}
</p>

            <div className="mt-12 flex gap-4 flex-wrap">
              <Link
  href={lang === "en" ? "/en/products" : "/products"}
  className="px-6 py-3 rounded-full bg-[#6b4f3a] text-white text-sm hover:bg-[#5a3f2e] transition"
>
  {text[lang].explore}
</Link>

              <a
  href="https://wa.me/905324757861?text=Merhaba%20ürünleriniz%20hakkında%20bilgi%20almak%20istiyorum"
  target="_blank"
  className="border border-[#6b4f3a] text-[#6b4f3a] px-6 py-3 rounded-full"
>
  {text[lang].contact}
</a>
            </div>

            <div className="mt-14 flex items-center gap-3 text-[#8b6b4d] text-xs">
              <span className="inline-block h-8 w-5 rounded-full border border-[#9a7a5a]/40 relative">
                <span className="absolute left-1/2 top-2 -translate-x-1/2 h-1.5 w-1.5 ... rounded-full bg-[#9a7a5a]" />
              </span>
              <span className="tracking-[0.25em]">{text[lang].drag}</span>
            </div>
          </div>

          {/* Right image */}
          <div ref={pinRef} className="h-[360px] md:h-[460px] lg:h-[520px]">
            <div
              className="absolute inset-0 flex items-center justify-center ml-[700px]"
              style={{
  willChange: "auto",
}}
            >
              <img
src={frames[frame]}
alt="Cerrahi Teleskoplar"
className="w-full max-w-[900px] h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)] select-none scale-[1.80]"
draggable={false}
/>
            </div>

           <div className="absolute right-0 bottom-6 !text-[#6b4f3a] text-lg font-semibold">
              {text[lang].label}
              <div className="mt-2 text-xs !text-[#7a5a40] flex items-center gap-2 justify-end">
                <span className="inline-block h-[1px] w-10 bg-[#9a7a5a]/40" />
                <span>360</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      
    </section>
  );
}