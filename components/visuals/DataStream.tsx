"use client";

import { cn } from "@/lib/utils/cn";

// Pre-computed deterministic values for 12 lines (avoids hydration mismatch)
const STREAM_LINES = Array.from({ length: 12 }, (_, i) => ({
  y: 5 + (i / 12) * 50,
  speed: 2 + ((i * 1.7 + 0.3) % 4),
  opacity: 0.1 + ((i * 0.97 + 0.2) % 1) * 0.15,
}));

export default function DataStream({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-16 overflow-hidden", className)} aria-hidden="true">
      <svg className="w-full h-full" viewBox="0 0 800 60" preserveAspectRatio="none">
        {STREAM_LINES.map((line, i) => (
          <line
            key={i}
            x1="0"
            y1={line.y}
            x2="800"
            y2={line.y}
            stroke="var(--accent)"
            strokeWidth="0.5"
            opacity={line.opacity}
            strokeDasharray="4,8"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="0;-24"
              dur={`${line.speed}s`}
              repeatCount="indefinite"
            />
          </line>
        ))}
      </svg>
    </div>
  );
}

