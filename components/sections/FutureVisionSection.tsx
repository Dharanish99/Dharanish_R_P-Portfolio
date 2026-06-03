"use client";

import { useEffect, useRef, useState } from "react";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils/cn";

const futureAreas = [
  { label: "Prototype", title: "Edge AI Devices", status: "exploring" },
  { label: "Research", title: "Local LLM Systems", status: "active" },
  { label: "Exploring", title: "AI-Powered Dev Tools", status: "early" },
  { label: "Next Build", title: "Computer Vision Products", status: "planned" },
  { label: "Research", title: "RAG Knowledge Systems", status: "active" },
];

export default function FutureVisionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      setIsVisible(true);
      return;
    }

    const observer = createScrollObserver(sectionRef.current, () => {
      setIsVisible(true);
    }, { threshold: 0.05 });

    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="future"
      className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-12 lg:px-20"
      aria-labelledby="future-heading"
    >
      {/* Blueprint paper background */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(var(--accent) 1px, transparent 1px),
            linear-gradient(90deg, var(--accent) 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px",
        }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionLabel number="07" title="Vision" />

        <h2
          id="future-heading"
          className={cn(
            "mb-4 sm:mb-6 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
          style={{ fontSize: "var(--section-title)" }}
        >
          Future Under Construction
        </h2>

        <p
          className={cn(
            "text-muted text-base sm:text-lg max-w-2xl mb-10 sm:mb-16 transition-all duration-1000 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          The next layer is being built — practical AI systems, local intelligence, and
          products that move from prototype to real-world impact.
        </p>

        {/* Blueprint project areas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {futureAreas.map((area, i) => (
            <div
              key={area.title}
              className={cn(
                "relative border border-dashed rounded-sm p-4 sm:p-6 transition-all duration-700",
                area.status === "active"
                  ? "border-accent/40"
                  : area.status === "exploring"
                    ? "border-gold/30"
                    : "border-border/40",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
              style={{ transitionDelay: `${0.5 + i * 0.1}s` }}
            >
              {/* Status label */}
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <span
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-sm",
                    area.status === "active"
                      ? "bg-accent/10 text-accent"
                      : area.status === "exploring"
                        ? "bg-gold/10 text-gold"
                        : "bg-border/30 text-muted"
                  )}
                >
                  {area.label}
                </span>

                {/* Blinking indicator */}
                <div className="flex items-center gap-1.5">
                  <div
                    className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      area.status === "active"
                        ? "bg-accent animate-pulse"
                        : area.status === "exploring"
                          ? "bg-gold/60"
                          : "bg-border"
                    )}
                  />
                </div>
              </div>

              <h3 className="font-display text-sm sm:text-base font-semibold mb-2 sm:mb-3">
                {area.title}
              </h3>

              {/* Blueprint lines - partially drawn */}
              <svg
                className="w-full h-8 sm:h-12"
                viewBox="0 0 200 40"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line
                  x1="0" y1="10" x2="150" y2="10"
                  stroke="var(--border)"
                  strokeWidth="0.5"
                  strokeDasharray={area.status === "active" ? "0" : "4,4"}
                  opacity="0.4"
                />
                <line
                  x1="0" y1="20" x2={area.status === "active" ? "120" : "80"}
                  y2="20"
                  stroke="var(--border)"
                  strokeWidth="0.5"
                  strokeDasharray="4,4"
                  opacity="0.3"
                />
                <line
                  x1="0" y1="30" x2={area.status === "early" ? "40" : "100"}
                  y2="30"
                  stroke="var(--border)"
                  strokeWidth="0.5"
                  strokeDasharray="4,4"
                  opacity="0.2"
                />
              </svg>
            </div>
          ))}
        </div>

        {/* Architectural note */}
        <div
          className={cn(
            "mt-10 sm:mt-16 text-center font-mono text-[10px] sm:text-xs text-muted/50 transition-all duration-1000",
            isVisible ? "opacity-100" : "opacity-0"
          )}
          style={{ transitionDelay: "1.5s" }}
        >
          — BLUEPRINT REV 2024 · WORK IN PROGRESS —
        </div>
      </div>
    </section>
  );
}
