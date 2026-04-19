"use client";

import { motion } from "framer-motion";

type OrbProps = {
  className?: string;
  size?: number;
  color?: string;
  duration?: number;
  delay?: number;
};

export function AnimatedGradientOrb({
  className = "",
  size = 400,
  color = "rgba(22, 163, 74, 0.06)",
  duration = 8,
  delay = 0
}: OrbProps) {
  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full blur-[120px] ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}, transparent 70%)`
      }}
      animate={{
        y: [0, -30, 10, -20, 0],
        x: [0, 20, -10, 15, 0],
        scale: [1, 1.1, 0.95, 1.05, 1],
        opacity: [0.5, 0.8, 0.6, 0.75, 0.5]
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
