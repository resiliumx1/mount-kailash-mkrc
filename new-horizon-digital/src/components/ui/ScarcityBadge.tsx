"use client";

export function ScarcityBadge({ className = "" }: { className?: string }) {
  const month = new Date().toLocaleString("en-US", { month: "long" });
  return (
    <p className={`font-mono text-label text-accent ${className}`}>
      ⚡ Only 3 project slots available for {month} launch
    </p>
  );
}
