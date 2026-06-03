/** Shared animation easings and durations */

export const EASING = {
  smooth: "cubicBezier(0.25, 0.1, 0.25, 1)",
  snap: "cubicBezier(0.16, 1, 0.3, 1)",
  gentle: "cubicBezier(0.4, 0, 0.2, 1)",
  bounce: "cubicBezier(0.68, -0.55, 0.265, 1.55)",
} as const;

export const DURATION = {
  fast: 300,
  normal: 600,
  slow: 1000,
  verySlow: 1500,
  cinematic: 2000,
} as const;

export const STAGGER = {
  tight: 50,
  normal: 80,
  loose: 120,
  dramatic: 200,
} as const;
