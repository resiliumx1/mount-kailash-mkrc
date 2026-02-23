export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
};

export const fadeUpFast = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const cardHover = {
  rest: { y: 0 },
  hover: { y: -4, transition: { duration: 0.2, ease: "easeOut" } },
};

export const scaleOnHover = {
  rest: { scale: 1 },
  hover: { scale: 1.02, transition: { duration: 0.2 } },
};

export const navVariants = {
  transparent: { backgroundColor: "rgba(10, 10, 13, 0)" },
  solid: { backgroundColor: "rgba(28, 26, 34, 0.85)" },
};

export const defaultTransition = { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] };
export const hoverTransition = { duration: 0.25, ease: "easeOut" };
