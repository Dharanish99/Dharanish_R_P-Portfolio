"use client";

import { useEffect, useRef, useState } from "react";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { cn } from "@/lib/utils/cn";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  delay?: number;
}

export default function RevealText({
  children,
  className,
  direction = "up",
  delay = 0,
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) {
      setIsVisible(true);
      return;
    }

    const observer = createScrollObserver(ref.current, () => {
      setTimeout(() => setIsVisible(true), delay);
    });

    return () => observer.disconnect();
  }, [delay, reducedMotion]);

  const translateClass = {
    up: isVisible ? "translate-y-0" : "translate-y-8",
    left: isVisible ? "translate-x-0" : "-translate-x-8",
    right: isVisible ? "translate-x-0" : "translate-x-8",
  }[direction];

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-800 ease-out",
        isVisible ? "opacity-100" : "opacity-0",
        translateClass,
        className
      )}
    >
      {children}
    </div>
  );
}
