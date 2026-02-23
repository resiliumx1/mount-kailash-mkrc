"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit";
  pulse?: boolean;
};

const base =
  "inline-flex items-center justify-center font-display font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2";

const variants = {
  primary:
    "gradient-cta text-bg-primary rounded-pill shadow-glow hover:shadow-glow-lg hover:opacity-95 active:scale-[0.98]",
  secondary:
    "border border-accent text-accent rounded-pill bg-transparent hover:bg-accent/10 hover:shadow-glow active:scale-[0.98]",
  ghost:
    "text-accent rounded-pill hover:bg-accent/10 active:scale-[0.98]",
};

const sizes = {
  sm: "text-sm px-5 py-2.5 min-h-[44px]",
  md: "text-base px-6 py-3 min-h-[48px]",
  lg: "text-lg px-8 py-4 min-h-[56px]",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  size = "md",
  type = "button",
  pulse = false,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${pulse ? "animate-pulse-glow" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        <motion.span
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-block"
        >
          {children}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}
