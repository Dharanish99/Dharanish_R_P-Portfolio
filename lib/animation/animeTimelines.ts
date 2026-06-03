/**
 * Anime.js v4 timeline factories for section animations.
 * Anime.js v4 uses named exports: JSAnimation, stagger, createDrawable, etc.
 */
import { JSAnimation, stagger } from "animejs";

/** Creates a staggered entrance animation for child elements */
export function createStaggeredEntrance(
  targets: string | Element | Element[],
  options?: {
    delay?: number;
    staggerDelay?: number;
    translateY?: number;
    duration?: number;
  }
) {
  const {
    delay = 0,
    staggerDelay = 80,
    translateY = 20,
    duration = 600,
  } = options ?? {};

  return new JSAnimation(targets, {
    translateY: [translateY, 0],
    opacity: [0, 1],
    duration,
    delay: stagger(staggerDelay, { start: delay }),
    ease: "outCubic",
  });
}

/** Creates an SVG line drawing animation */
export function createLineDrawing(
  targets: string | Element | Element[],
  options?: { duration?: number; delay?: number }
) {
  const { duration = 1500, delay = 0 } = options ?? {};

  return new JSAnimation(targets, {
    strokeDashoffset: 0,
    duration,
    delay,
    ease: "inOutCubic",
  });
}

/** Creates a pulse animation for neural network nodes */
export function createNodePulse(
  targets: string | Element | Element[],
  options?: { duration?: number; scale?: number }
) {
  const { duration = 1000, scale = 1.15 } = options ?? {};

  return new JSAnimation(targets, {
    scale: [0.8, 1, scale, 1],
    opacity: [0, 1],
    duration,
    ease: "outElastic(1, 0.5)",
  });
}

/** Creates a fade-in with slight upward motion */
export function createFadeUp(
  targets: string | Element | Element[],
  options?: { duration?: number; delay?: number; translateY?: number }
) {
  const { duration = 800, delay = 0, translateY = 30 } = options ?? {};

  return new JSAnimation(targets, {
    translateY: [translateY, 0],
    opacity: [0, 1],
    duration,
    delay,
    ease: "outCubic",
  });
}
