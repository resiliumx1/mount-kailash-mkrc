"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";

type WatermarkTextProps = {
  text: string;
  className?: string;
  opacity?: number;
  parallax?: boolean;
  blendMode?: "normal" | "difference" | "exclusion";
};

export function WatermarkText({
  text,
  className = "",
  opacity = 0.05,
  parallax = true,
  blendMode = "normal",
}: WatermarkTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const offsetX = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
  const offsetY = useTransform(mouseY, [-0.5, 0.5], [-15, 15]);
  const opacityHover = useTransform(mouseX, [-1, 0], [opacity, Math.min(opacity * 2, 0.12)]);

  useEffect(() => {
    if (!parallax || !ref.current) return;
    const el = ref.current;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [parallax, mouseX, mouseY]);

  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        className="absolute font-display font-bold whitespace-nowrap select-none"
        style={{
          left: "50%",
          top: "50%",
          x: parallax ? offsetX : "-50%",
          y: parallax ? offsetY : "-50%",
          opacity: parallax ? opacityHover : opacity,
          mixBlendMode: blendMode,
          fontSize: "clamp(12rem, 25vw, 28rem)",
          lineHeight: 0.9,
          letterSpacing: "-0.04em",
          color: "var(--text-primary)",
        }}
        aria-hidden
      >
        {text}
      </motion.div>
    </div>
  );
}
