// Shared motion tokens & GPU-only choreography constants
// Strictly follows MOTION_SPEC.md ("Modern Spice & Cast-Iron Cookbook Kitchen")

export const EASE = [0.22, 1, 0.36, 1] as const;

export const ENTRANCE = {
  duration: 0.28,
  ease: EASE,
} as const;

export const EXIT = {
  duration: 0.22,
  ease: EASE,
} as const;

export const SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 30,
  mass: 0.9,
};

export const PRESS = {
  type: "spring" as const,
  stiffness: 500,
  damping: 25,
  mass: 0.5,
};

export const BACKDROP_VARIANTS = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24, ease: EASE } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE } },
};

export const MODAL_VARIANTS = {
  hidden: { opacity: 0, scale: 0.96, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 8,
    transition: { duration: 0.22, ease: EASE },
  },
};

export const DRAWER_TOP_VARIANTS = {
  hidden: { opacity: 0, y: -6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: EASE },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.18, ease: EASE },
  },
};

export const SHEET_BOTTOM_VARIANTS = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE },
  },
  exit: {
    opacity: 0,
    y: 28,
    transition: { duration: 0.22, ease: EASE },
  },
};
