"use client";

import { motion } from "framer-motion";

interface FloatingHeartProps {
  size?: number;
  left: string;
  delay?: number;
  duration?: number;
  color?: string;
}

export default function FloatingHeart({
  size = 20,
  left,
  delay = 0,
  duration = 6,
  color = "rgba(244, 194, 194, 0.15)",
}: FloatingHeartProps) {
  return (
    <motion.div
      className="fixed pointer-events-none z-0"
      style={{
        left,
        bottom: "-10%",
        width: size,
        height: size,
      }}
      animate={{
        y: [0, -window?.innerHeight * 1.2 || -1000],
        x: [0, Math.random() * 60 - 30, Math.random() * 60 - 30, 0],
        rotate: [0, 15, -15, 0],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill={color}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </motion.div>
  );
}
