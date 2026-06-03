"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { siteConfig } from "@/lib/constants/site";
import { runTypingSequence } from "@/lib/animation/textTyping";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import { cn } from "@/lib/utils/cn";

const typingSequence = [
  { text: "Hello.", pauseAfter: 800, eraseAfter: true, erasePause: 400 },
  { text: "I'm Dharanish.", pauseAfter: 1000, eraseAfter: true, erasePause: 400 },
  { text: "I build intelligent systems.", pauseAfter: 1200, eraseAfter: false },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [typedText, setTypedText] = useState("");
  const [isTypingDone, setIsTypingDone] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleTypingComplete = useCallback(() => {
    setIsTypingDone(true);
    setTimeout(() => setIsExpanded(true), 600);
    setTimeout(() => setShowGrid(true), 1200);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setTypedText("I build intelligent systems.");
      setIsTypingDone(true);
      setIsExpanded(true);
      setShowGrid(true);
      return;
    }

    const controller = new AbortController();

    // Delay before starting typing
    const startTimer = setTimeout(() => {
      runTypingSequence(typingSequence, {
        typeSpeed: 55,
        eraseSpeed: 30,
        onType: (text) => setTypedText(text),
        onComplete: handleTypingComplete,
        signal: controller.signal,
      });
    }, 1000);

    // Safety fallback: if typing hasn't completed in 8s, force it
    const safetyTimer = setTimeout(() => {
      if (!isTypingDone) {
        setTypedText("I build intelligent systems.");
        handleTypingComplete();
      }
    }, 8000);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(safetyTimer);
      controller.abort();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, handleTypingComplete]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen min-h-dvh flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Accessible static heading (always in DOM for screen readers) */}
      <h1 className="sr-only">
        {siteConfig.name} — {siteConfig.role}. {siteConfig.tagline}
      </h1>

      {/* Grid background */}
      <div
        className={cn("grid-overlay", showGrid && "visible")}
        aria-hidden="true"
      />

      {/* Radial expand effect — smaller on mobile */}
      <div
        className={cn(
          "absolute inset-0 transition-all duration-[2s] ease-out pointer-events-none",
          isExpanded ? "opacity-100" : "opacity-0"
        )}
        aria-hidden="true"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full border border-border/30 opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[900px] h-[500px] sm:h-[900px] rounded-full border border-border/20 opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1200px] h-[700px] sm:h-[1200px] rounded-full border border-border/10 opacity-20" />
      </div>

      {/* Typing area */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl w-full">
        {/* Typing text */}
        <div
          className={cn(
            "font-display transition-all duration-1000",
            isTypingDone ? "mb-6 sm:mb-8" : "mb-0"
          )}
          style={{ fontSize: "var(--hero-display)" }}
          aria-hidden="true"
        >
          <span className="text-foreground break-words">{typedText}</span>
          <span
            className={cn(
              "inline-block w-[2px] sm:w-[3px] h-[0.85em] bg-accent ml-1 align-middle",
              !isTypingDone && "cursor-blink"
            )}
          />
        </div>

        {/* Expanded hero content */}
        <div
          className={cn(
            "transition-all duration-1000 ease-out",
            isExpanded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6 pointer-events-none"
          )}
        >
          <p className="text-muted text-sm sm:text-lg md:text-xl mb-2 font-mono tracking-wide">
            {siteConfig.role}
          </p>
          <p className="text-foreground/70 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {siteConfig.tagline}
          </p>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className={cn(
          "absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 sm:gap-3",
          "transition-all duration-700 delay-500",
          isExpanded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <span className="text-muted text-[10px] sm:text-xs font-mono tracking-widest uppercase">
          Enter the system
        </span>
        <div className="w-px h-6 sm:h-8 bg-accent/50 relative overflow-hidden">
          <div className="absolute inset-x-0 h-3 bg-accent animate-bounce" />
        </div>
      </div>

      {/* Corner coordinates — decorative detail, hidden on small mobile */}
      <div
        className={cn(
          "absolute top-4 sm:top-6 left-4 sm:left-6 font-mono text-[9px] sm:text-[10px] text-muted/40 transition-opacity duration-1000",
          "hidden sm:block",
          isExpanded ? "opacity-100" : "opacity-0"
        )}
        aria-hidden="true"
      >
        <div>SYS.INIT</div>
        <div>v1.0.0</div>
      </div>
      <div
        className={cn(
          "absolute top-4 sm:top-6 right-4 sm:right-6 font-mono text-[9px] sm:text-[10px] text-muted/40 transition-opacity duration-1000",
          "hidden sm:block",
          isExpanded ? "opacity-100" : "opacity-0"
        )}
        aria-hidden="true"
      >
        <div>COORDINATES</div>
        <div>13.0827°N</div>
      </div>
    </section>
  );
}
