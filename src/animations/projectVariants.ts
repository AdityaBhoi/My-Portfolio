import type { Variants } from "framer-motion";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const sectionFadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const projectCardVariant: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.68,
      delay: Math.min(index * 0.1, 0.32),
      ease: LUXURY_EASE,
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.25, ease: "easeOut" },
  },
};

export const modalSectionVariant: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (idx = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: Math.min(idx * 0.04, 0.28),
      ease: LUXURY_EASE,
    },
  }),
};
