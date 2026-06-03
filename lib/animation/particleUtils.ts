/**
 * Particle utility functions for transitions.
 * Uses div-based particles (not canvas) for controlled counts.
 */

export interface Particle {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  size: number;
  opacity: number;
  color: string;
}

/**
 * Generate random particles within given bounds.
 */
export function generateParticles(
  count: number,
  bounds: { width: number; height: number },
  color: string = "var(--accent)"
): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * bounds.width,
    y: Math.random() * bounds.height,
    targetX: Math.random() * bounds.width,
    targetY: Math.random() * bounds.height,
    size: 2 + Math.random() * 4,
    opacity: 0.3 + Math.random() * 0.7,
    color,
  }));
}

/**
 * Returns particle count based on viewport size.
 */
export function getParticleCount(isMobile: boolean): number {
  return isMobile ? 30 : 60;
}
