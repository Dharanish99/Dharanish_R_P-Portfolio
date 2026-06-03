"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { cn } from "@/lib/utils/cn";

export default function SharedParticleField({
  particleCount = 50,
  className,
}: {
  particleCount?: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [count, setCount] = useState(20); // safe default
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    // Set particle count based on screen width (client-side only)
    const mobile = window.innerWidth < 768;
    setCount(mobile ? Math.min(particleCount, 20) : particleCount);

    if (reducedMotion || !containerRef.current) return;

    const observer = createScrollObserver(containerRef.current, () => {
      setIsActive(true);
    }, { threshold: 0.1 });

    return () => observer.disconnect();
  }, [reducedMotion, particleCount]);

  if (reducedMotion) return <div className={cn("h-16 md:h-24", className)} />;

  return (
    <div
      ref={containerRef}
      className={cn("relative h-16 sm:h-24 md:h-32 lg:h-48 overflow-hidden", className)}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => {
        const delay = Math.random() * 2;
        const x = Math.random() * 100;
        const startY = Math.random() * 100;
        const size = 2 + Math.random() * 3;

        return (
          <div
            key={i}
            className={cn(
              "absolute rounded-full transition-all",
              isActive ? "opacity-60" : "opacity-0"
            )}
            style={{
              left: `${x}%`,
              top: `${startY}%`,
              width: size,
              height: size,
              backgroundColor: i % 3 === 0 ? "var(--accent)" : "var(--muted)",
              transitionDuration: `${1.5 + delay}s`,
              transitionDelay: `${delay * 0.3}s`,
              transform: isActive
                ? `translateY(${-20 + Math.random() * 40}px) scale(1)`
                : "translateY(0) scale(0)",
            }}
          />
        );
      })}
    </div>
  );
}
