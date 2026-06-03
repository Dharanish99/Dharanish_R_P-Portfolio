"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils/cn";

interface CommandConsoleProps {
  isVisible: boolean;
}

export default function CommandConsole({ isVisible }: CommandConsoleProps) {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    if (!isVisible) return;

    const consoleLines = [
      "> SYSTEM.INIT",
      "> LOADING MISSION CONTROL...",
      "> COMMUNICATION CHANNELS: ACTIVE",
      "> STATUS: READY FOR CONTACT",
      "> _",
    ];

    let timeout: ReturnType<typeof setTimeout>;
    const addLines = (index: number) => {
      if (index >= consoleLines.length) return;
      timeout = setTimeout(() => {
        setLines((prev) => [...prev, consoleLines[index]]);
        addLines(index + 1);
      }, 300 + Math.random() * 200);
    };

    addLines(0);
    return () => clearTimeout(timeout);
  }, [isVisible]);

  return (
    <div
      className={cn(
        "bg-dark/95 rounded-sm border border-border/30 p-4 font-mono text-xs",
        "transition-all duration-1000",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )}
      aria-hidden="true"
    >
      {/* Console header */}
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border/20">
        <div className="w-2 h-2 rounded-full bg-accent/60" />
        <div className="w-2 h-2 rounded-full bg-gold/60" />
        <div className="w-2 h-2 rounded-full bg-border/60" />
        <span className="ml-2 text-muted/50 text-[10px]">mission-control.sh</span>
      </div>

      {/* Console lines */}
      <div className="space-y-1 min-h-[80px]">
        {lines.map((line, i) => (
          <div
            key={i}
            className={cn(
              "text-accent/70",
              line === "> _" && "cursor-blink"
            )}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
