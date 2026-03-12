"use client";

import { useRef } from "react";

export default function TurkishOnlySlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const goLeft = () => {
    if (!sliderRef.current) return;
    sliderRef.current.scrollLeft -= 420;
  };

  const goRight = () => {
    if (!sliderRef.current) return;
    sliderRef.current.scrollLeft += 420;
  };

  return (
    <div className="mt-16 relative">
      <button
        onClick={goLeft}
        className="absolute left-0 top-1/2 z-10 -translate-y-1/2 h-12 w-12 rounded-full border border-black/10 bg-white/80 backdrop-blur flex items-center justify-center text-2xl shadow-sm hover:bg-white transition"
      >
        ‹
      </button>

      <button
        onClick={goRight}
        className="absolute right-0 top-1/2 z-10 -translate-y-1/2 h-12 w-12 rounded-full border border-black/10 bg-white/80 backdrop-blur flex items-center justify-center text-2xl shadow-sm hover:bg-white transition"
      >
        ›
      </button>

      <div
        ref={sliderRef}
        className="no-scrollbar overflow-x-auto overflow-y-hidden"
      >
        <div className="flex w-max gap-16 px-16">
          <div className="w-[320px] shrink-0">
            <img src="/products/1.png" alt="" className="w-full h-auto object-contain" draggable={false} />
          </div>

          <div className="w-[320px] shrink-0">
            <img src="/products/2.png" alt="" className="w-full h-auto object-contain" draggable={false} />
          </div>

          <div className="w-[320px] shrink-0">
            <img src="/products/3.png" alt="" className="w-full h-auto object-contain" draggable={false} />
          </div>

          <div className="w-[320px] shrink-0">
            <img src="/products/4.png" alt="" className="w-full h-auto object-contain" draggable={false} />
          </div>

          <div className="w-[320px] shrink-0">
            <img src="/products/5.png" alt="" className="w-full h-auto object-contain" draggable={false} />
          </div>

          <div className="w-[320px] shrink-0">
            <img src="/products/6.png" alt="" className="w-full h-auto object-contain" draggable={false} />
          </div>

          <div className="w-[320px] shrink-0">
            <img src="/products/7.png" alt="" className="w-full h-auto object-contain" draggable={false} />
          </div>

          <div className="w-[320px] shrink-0">
            <img src="/products/8.png" alt="" className="w-full h-auto object-contain" draggable={false} />
          </div>

          <div className="w-[320px] shrink-0">
            <img src="/products/9.png" alt="" className="w-full h-auto object-contain" draggable={false} />
          </div>

          <div className="w-[320px] shrink-0 pr-8">
            <img src="/products/10.png" alt="" className="w-full h-auto object-contain" draggable={false} />
          </div>
        </div>
      </div>
    </div>
  );
}