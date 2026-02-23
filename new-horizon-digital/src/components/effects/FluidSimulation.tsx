"use client";

import { useEffect, useRef } from "react";

const AMBER = { r: 245, g: 158, b: 11 };
const CORAL = { r: 199, g: 83, b: 59 };
const DARK = { r: 10, g: 10, b: 13 };

export function FluidSimulation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    setSize();
    window.addEventListener("resize", setSize);

    const handleMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX / width, y: e.clientY / height };
    };
    window.addEventListener("mousemove", handleMove);

    const blurRadius = 120;
    const blobCount = 4;
    const timeStart = Date.now();

    const draw = () => {
      const t = (Date.now() - timeStart) * 0.0003;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      ctx.fillStyle = `rgb(${DARK.r},${DARK.g},${DARK.b})`;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < blobCount; i++) {
        const phase = (i / blobCount) * Math.PI * 2;
        const x =
          width * (0.3 + 0.4 * Math.sin(t + phase) + (i === 0 ? (mx - 0.5) * 0.3 : 0));
        const y =
          height * (0.4 + 0.35 * Math.cos(t * 0.7 + phase) + (i === 0 ? (my - 0.5) * 0.25 : 0));

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, blurRadius * 2);
        const mix = 0.3 + 0.4 * Math.sin(t * 0.5 + i);
        const r = Math.round(AMBER.r * (1 - mix) + CORAL.r * mix);
        const g = Math.round(AMBER.g * (1 - mix) + CORAL.g * mix);
        const b = Math.round(AMBER.b * (1 - mix) + CORAL.b * mix);
        gradient.addColorStop(0, `rgba(${r},${g},${b},0.35)`);
        gradient.addColorStop(0.5, `rgba(${r},${g},${b},0.12)`);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.fillRect(x - blurRadius * 2, y - blurRadius * 2, blurRadius * 4, blurRadius * 4);
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", setSize);
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden
      style={{ background: "rgb(10,10,13)" }}
    />
  );
}
