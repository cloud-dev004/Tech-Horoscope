/**
 * Standardized motion design tokens and Framer Motion variants.
 * GPU-friendly: animates exclusively transform and opacity.
 */

// Easing curves
export const EASINGS = {
  // Smooth cubic deceleration (ideal for entrances)
  easeOutCubic: [0.215, 0.61, 0.355, 1],
  // Snappy deceleration
  easeOutQuart: [0.165, 0.84, 0.44, 1],
  // Smooth symmetric ease
  easeInOut: [0.4, 0, 0.2, 1],
};

// Durations in seconds
export const DURATIONS = {
  fast: 0.25,
  normal: 0.45,
  intro: 0.6,
  long: 0.8,
};

// Stagger timings
export const STAGGERS = {
  fast: 0.05,
  normal: 0.08,
  hero: 0.09,
};

// Orchestrated Hero Container Variant
export const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: (reducedMotion = false) => ({
    opacity: 1,
    transition: reducedMotion
      ? { duration: 0 }
      : {
          staggerChildren: STAGGERS.hero,
          delayChildren: 0.05,
        },
  }),
};

// Lightweight item reveal (GPU transform + opacity only, no blur)
export const heroItemVariants = {
  hidden: (reducedMotion = false) =>
    reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
  visible: (reducedMotion = false) => ({
    opacity: 1,
    y: 0,
    transition: reducedMotion
      ? { duration: 0 }
      : {
          duration: DURATIONS.intro,
          ease: EASINGS.easeOutCubic,
        },
  }),
};

// Word reveal for hero name (no per-letter layout shifts)
export const heroWordVariants = {
  hidden: (reducedMotion = false) =>
    reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
  visible: (reducedMotion = false) => ({
    opacity: 1,
    y: 0,
    transition: reducedMotion
      ? { duration: 0 }
      : {
          duration: DURATIONS.intro,
          ease: EASINGS.easeOutQuart,
        },
  }),
};

// Portrait reveal
export const heroPortraitVariants = {
  hidden: (reducedMotion = false) =>
    reducedMotion
      ? { opacity: 1, scale: 1, y: 0 }
      : { opacity: 0, scale: 0.94, y: -12 },
  visible: (reducedMotion = false) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: reducedMotion
      ? { duration: 0 }
      : {
          duration: DURATIONS.intro,
          ease: EASINGS.easeOutQuart,
        },
  }),
};

// Fade variant for headers and subtle elements
export const fadeInVariants = {
  hidden: (reducedMotion = false) =>
    reducedMotion ? { opacity: 1 } : { opacity: 0 },
  visible: (reducedMotion = false) => ({
    opacity: 1,
    transition: reducedMotion
      ? { duration: 0 }
      : {
          duration: DURATIONS.normal,
          ease: EASINGS.easeOutCubic,
        },
  }),
};
