"use client";

import { useRef, useEffect } from "react";

const images = [
  "/products/products-tr/1.png",
  "/products/products-tr/2.png",
  "/products/products-tr/3.png",
  "/products/products-tr/4.png",
  "/products/products-tr/5.png",
  "/products/products-tr/6.png",
  "/products/products-tr/7.png",
  "/products/products-tr/8.png",
  "/products/products-tr/9.png",
  "/products/products-tr/10.png",
];

const loopImages = [...images, ...images];

export default function ProductImageCarousel() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const scrollLeft = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollLeft -= 420;
  };

  const scrollRight = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollLeft += 420;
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
    const walk = (x - startXRef.current) * 1.3;
    slider.scrollLeft = scrollLeftRef.current - walk;
  };

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const setInitialPosition = () => {
      slider.scrollLeft = slider.scrollWidth / 2;
    };

    const handleLoopScroll = () => {
      const singleSetWidth = slider.scrollWidth / 2;

      if (slider.scrollLeft >= singleSetWidth * 1.5) {
        slider.scrollLeft -= singleSetWidth;
      } else if (slider.scrollLeft <= singleSetWidth * 0.5) {
        slider.scrollLeft += singleSetWidth;
      }
    };

    setInitialPosition();
    slider.addEventListener("scroll", handleLoopScroll);

    return () => {
      slider.removeEventListener("scroll", handleLoopScroll);
    };
  }, []);

  return (
    <div className="mt-16 relative">
      <button
        onClick={scrollLeft}
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 px-4 py-2 shadow"
        aria-label="Sola kaydır"
      >
        ‹
      </button>

      <button
        onClick={scrollRight}
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 px-4 py-2 shadow"
        aria-label="Sağa kaydır"
      >
        ›
      </button>

      <div
        ref={sliderRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="no-scrollbar w-full overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing scroll-smooth"
      >
        <div className="flex w-max gap-24 pr-16">
          {loopImages.map((src, index) => (
            <div
              key={index}
              className="w-[380px] shrink-0 flex flex-col items-center"
            >
              <img
                src={src}
                alt={`Ürün ${(index % images.length) + 1}`}
                className="w-full h-auto object-contain select-none drop-shadow-[0_30px_25px_rgba(0,0,0,0.25)]"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}