"use client";

import { useRef } from "react";

const products = [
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

export default function TurkishProductsSectionSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const scrollAmount = 340;
    sliderRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="mt-16 relative">
      {/* Left Arrow */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-14 w-14 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center text-3xl text-gray-700 hover:bg-gray-50 transition-colors"
        aria-label="Sol"
      >
        ‹
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-14 w-14 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center text-3xl text-gray-700 hover:bg-gray-50 transition-colors"
        aria-label="Sağ"
      >
        ›
      </button>

      {/* Slider Container */}
      <div
        ref={sliderRef}
        className="overflow-x-auto scroll-smooth hide-scrollbar"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <div className="flex gap-8 px-16">
          {products.map((src, index) => (
            <div
              key={index}
              className="w-[320px] shrink-0 flex-shrink-0"
            >
              <img
                src={src}
                alt={`Ürün ${index + 1}`}
                className="w-full h-auto object-contain"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
