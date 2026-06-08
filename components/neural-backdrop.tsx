"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

const symbols = ["Σ", "λ", "∂", "μ", "AI", "RAG", "SQL", "CNN"];

export function NeuralBackdrop() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 40, damping: 18 });
  const y = useSpring(mouseY, { stiffness: 40, damping: 18 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      mouseX.set((event.clientX / window.innerWidth - 0.5) * 24);
      mouseY.set((event.clientY / window.innerHeight - 0.5) * 24);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 lab-grid opacity-45" />
      <motion.div style={{ x, y }} className="desktop-effects absolute inset-0">
        {Array.from({ length: 22 }).map((_, index) => (
          <span
            key={index}
            className="absolute size-1 rounded-full bg-lab-cyan/50 shadow-[0_0_12px_rgba(2,132,199,0.4)]"
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 53) % 100}%`,
            }}
          />
        ))}
        {Array.from({ length: 14 }).map((_, index) => (
          <span
            key={index}
            className="data-line animate-data-flow"
            style={{
              top: `${8 + index * 7}%`,
              left: `${(index * 11) % 40}%`,
              animationDelay: `${index * 0.35}s`,
              transform: `rotate(${index % 2 ? -7 : 7}deg)`,
            }}
          />
        ))}
        {symbols.map((symbol, index) => (
          <span
            key={symbol}
            className="absolute font-mono text-xs text-lab-ink/[0.07]"
            style={{
              left: `${8 + ((index * 13) % 80)}%`,
              top: `${15 + ((index * 19) % 70)}%`,
            }}
          >
            {symbol}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
