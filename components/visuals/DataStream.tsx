"use client";

import { cn } from "@/lib/utils/cn";

export default function DataStream({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-16 overflow-hidden", className)} aria-hidden="true">
      <svg className="w-full h-full" viewBox="0 0 800 60" preserveAspectRatio="none">
        {Array.from({ length: 12 }).map((_, i) => {
          const y = 5 + (i / 12) * 50;
          const speed = 2 + Math.random() * 4;
          return (
            <line
              key={i}
              x1="0"
              y1={y}
              x2="800"
              y2={y}
              stroke="var(--accent)"
              strokeWidth="0.5"
              opacity={0.1 + Math.random() * 0.15}
              strokeDasharray="4,8"
            >
              <animate
                attributeName="stroke-dashoffset"
                values="0;-24"
                dur={`${speed}s`}
                repeatCount="indefinite"
              />
            </line>
          );
        })}
      </svg>
    </div>
  );
}
