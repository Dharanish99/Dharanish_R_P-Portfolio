"use client";

import { cn } from "@/lib/utils/cn";

interface TimeTunnelProps {
  isVisible: boolean;
  isMobile: boolean;
}

export default function TimeTunnel({ isVisible, isMobile }: TimeTunnelProps) {
  if (isMobile) return null; // Desktop only - mobile uses vertical timeline

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Perspective tunnel rings */}
      {Array.from({ length: 8 }).map((_, i) => {
        const scale = 1 - i * 0.1;
        const opacity = 0.15 - i * 0.015;

        return (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-border/30 rounded-sm transition-all duration-1000"
            style={{
              width: `${90 - i * 8}%`,
              height: `${80 - i * 8}%`,
              opacity: isVisible ? opacity : 0,
              transform: `translate(-50%, -50%) scale(${scale}) perspective(800px) rotateX(${i * 2}deg)`,
              transitionDelay: `${i * 0.1}s`,
            }}
          />
        );
      })}

      {/* Converging lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Top-left to center */}
        <line x1="0" y1="0" x2="50" y2="50" stroke="var(--border)" strokeWidth="0.2" opacity={isVisible ? 0.2 : 0}
          style={{ transition: "opacity 1s ease-out 0.5s" }} />
        {/* Top-right to center */}
        <line x1="100" y1="0" x2="50" y2="50" stroke="var(--border)" strokeWidth="0.2" opacity={isVisible ? 0.2 : 0}
          style={{ transition: "opacity 1s ease-out 0.5s" }} />
        {/* Bottom-left to center */}
        <line x1="0" y1="100" x2="50" y2="50" stroke="var(--border)" strokeWidth="0.2" opacity={isVisible ? 0.2 : 0}
          style={{ transition: "opacity 1s ease-out 0.5s" }} />
        {/* Bottom-right to center */}
        <line x1="100" y1="100" x2="50" y2="50" stroke="var(--border)" strokeWidth="0.2" opacity={isVisible ? 0.2 : 0}
          style={{ transition: "opacity 1s ease-out 0.5s" }} />
      </svg>
    </div>
  );
}
