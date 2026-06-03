"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";

export default function CursorField({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dots, setDots] = useState<{ x: number; y: number; age: number }[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const container = containerRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      setDots((prev) => [...prev.slice(-15), { x, y, age: Date.now() }]);
    };

    container.addEventListener("mousemove", handleMouseMove);

    // Cleanup old dots
    const interval = setInterval(() => {
      setDots((prev) => prev.filter((d) => Date.now() - d.age < 2000));
    }, 500);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      clearInterval(interval);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 pointer-events-none z-[5]", className)}
      aria-hidden="true"
    >
      {dots.map((dot, i) => {
        const age = (Date.now() - dot.age) / 2000;
        return (
          <div
            key={`${dot.age}-${i}`}
            className="absolute rounded-full bg-accent/20"
            style={{
              left: dot.x,
              top: dot.y,
              width: 4 + age * 6,
              height: 4 + age * 6,
              opacity: 1 - age,
              transform: "translate(-50%, -50%)",
              transition: "opacity 0.3s",
            }}
          />
        );
      })}
    </div>
  );
}
