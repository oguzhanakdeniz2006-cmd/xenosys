"use client";

import { useEffect, useRef } from "react";

export default function ProductsSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const goLeft = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollLeft -= 500;
  };

  const goRight = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollLeft += 500;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const slider = sliderRef.current;
    if (!slider) return;

    isDownRef.current = true;
    startXRef.current = e.pageX - slider.offsetLeft;
    scrollLeftRef.current = slider.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDownRef.current = false;
  };

  const handleMouseUp = () => {
    isDownRef.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const slider = sliderRef.current;
    if (!slider || !isDownRef.current) return;

    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startXRef.current) * 1.5;
    slider.scrollLeft = scrollLeftRef.current - walk;
  };

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const handleLoopScroll = () => {
      const half = slider.scrollWidth / 2;

      if (slider.scrollLeft >= half) {
        slider.scrollLeft = slider.scrollLeft - half;
      }

      if (slider.scrollLeft <= 0) {
        slider.scrollLeft = half;
      }
    };

    slider.addEventListener("scroll", handleLoopScroll);

    return () => {
      slider.removeEventListener("scroll", handleLoopScroll);
    };
  }, []);

  const images = [
    "/products/1.png",
    "/products/2.png",
    "/products/3.png",
    "/products/4.png",
    "/products/5.png",
    "/products/6.png",
    "/products/7.png",
    "/products/8.png",
    "/products/9.png",
    "/products/10.png",
  ];

  const loopedImages = [...images, ...images];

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
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="no-scrollbar overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing"
      >
        <div className="flex w-max gap-16 px-16">
          {loopedImages.map((src, i) => (
            <div key={`${src}-${i}`} className="w-[320px] shrink-0">
              <img
                src={src}
                alt=""
                className="w-full h-auto object-contain select-none"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}