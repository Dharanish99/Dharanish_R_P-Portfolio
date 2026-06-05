"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { cn } from "@/lib/utils/cn";

interface ParticleData {
  x: number;
  startY: number;
  size: number;
  delay: number;
  moveY: number;
  isAccent: boolean;
}

export default function SharedParticleField({
  particleCount = 50,
  className,
}: {
  particleCount?: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [particles, setParticles] = useState<ParticleData[]>([]);
  const reducedMotion = useReducedMotion();

  // Generate particles only on the client after mount — avoids hydration mismatch
  useEffect(() => {
    const mobile = window.innerWidth < 768;
    const count = mobile ? Math.min(particleCount, 20) : particleCount;

    const generated: ParticleData[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * 100,
      startY: Math.random() * 100,
      size: 2 + Math.random() * 3,
      delay: Math.random() * 2,
      moveY: -20 + Math.random() * 40,
      isAccent: i % 3 === 0,
    }));
    const timeoutId = setTimeout(() => setParticles(generated), 0);
    return () => clearTimeout(timeoutId);
  }, [particleCount]);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const observer = createScrollObserver(containerRef.current, () => {
      setIsActive(true);
    }, { threshold: 0.1 });

    return () => observer.disconnect();
  }, [reducedMotion]);

  if (reducedMotion) return <div className={cn("h-16 md:h-24", className)} />;

  return (
    <div
      ref={containerRef}
      className={cn("relative h-16 sm:h-24 md:h-32 lg:h-48 overflow-hidden", className)}
      aria-hidden="true"
    >
      {particles.map((p, i) => (
        <div
          key={i}
          className={cn(
            "absolute rounded-full transition-all",
            isActive ? "opacity-60" : "opacity-0"
          )}
          style={{
            left: `${p.x}%`,
            top: `${p.startY}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.isAccent ? "var(--accent)" : "var(--muted)",
            transitionDuration: `${1.5 + p.delay}s`,
            transitionDelay: `${p.delay * 0.3}s`,
            transform: isActive
              ? `translateY(${p.moveY}px) scale(1)`
              : "translateY(0) scale(0)",
          }}
        />
      ))}
    </div>
  );
}
