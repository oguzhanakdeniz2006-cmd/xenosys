"use client";

import { motion } from "framer-motion";

type HeroTextRevealProps = {
  lines: string[];
  className?: string;
};



export default function HeroTextReveal({
  lines,
  className = "",
}: HeroTextRevealProps) {
  return (
    <div className={className}>
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden leading-[1.05] pb-[0.12em]">
          <motion.div
  initial={{ y: "110%", opacity: 0 }}
  animate={{ y: "0%", opacity: 1 }}
  transition={{
    delay: 0.25 + i * 0.12,
    duration: 0.9,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  }}
  className="will-change-transform"
>
  {line}
</motion.div>
        </div>
      ))}
    </div>
  );
}