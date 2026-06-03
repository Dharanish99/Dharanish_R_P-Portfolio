"use client";

import { useEffect, useRef, useState } from "react";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { cn } from "@/lib/utils/cn";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";

interface AnimatedTextProps {
  children: string;
  className?: string;
  as?: "p" | "span" | "h2" | "h3" | "h4";
  delay?: number;
}

export default function AnimatedText({
  children,
  className,
  as: Tag = "p",
  delay = 0,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);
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

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={cn(
        "transition-all duration-700 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        className
      )}
    >
      {children}
    </Tag>
  );
}
