"use client";

import { useEffect, useRef, useState } from "react";
import { experienceEvents } from "@/lib/constants/experience";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import TimeTunnel from "@/components/visuals/TimeTunnel";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils/cn";

export default function ExperienceTunnelSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    const timeoutId = setTimeout(handleResize, 0);

    if (reducedMotion || !sectionRef.current) {
      setIsVisible(true);
      return () => {
        window.removeEventListener("resize", handleResize);
        clearTimeout(timeoutId);
      };
    }

    const observer = createScrollObserver(sectionRef.current, () => {
      setIsVisible(true);
    }, { threshold: 0.05 });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      clearTimeout(timeoutId);
    };
  }, [reducedMotion]);

  const phaseColors: Record<string, string> = {
    Foundation: "var(--muted)",
    "Build Phase": "var(--accent)",
    "Hackathon Phase": "var(--accent)",
    Recognition: "var(--gold)",
    "Current Focus": "var(--accent)",
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden"
      aria-labelledby="experience-heading"
    >
      {/* Tunnel background effect — desktop only */}
      {isMobile === false && <TimeTunnel isVisible={isVisible} isMobile={false} />}

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionLabel number="05" title="Experience" />

        <h2
          id="experience-heading"
          className={cn(
            "mb-4 sm:mb-6 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
          style={{ fontSize: "var(--section-title)" }}
        >
          Time Tunnel
        </h2>

        <p
          className={cn(
            "text-muted text-base sm:text-lg max-w-xl mb-10 sm:mb-16 transition-all duration-1000 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          A journey through growth, building, and engineering.
        </p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className={cn(
              "absolute left-3 sm:left-4 md:left-8 top-0 bottom-0 w-px transition-all duration-[2s]",
              isVisible ? "bg-accent/30" : "bg-transparent"
            )}
            aria-hidden="true"
          />

          {/* Events */}
          <div className="space-y-8 sm:space-y-12 md:space-y-16">
            {experienceEvents.map((event, i) => (
              <div
                key={i}
                className={cn(
                  "relative pl-9 sm:pl-12 md:pl-20 transition-all duration-700",
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
                )}
                style={{ transitionDelay: `${0.5 + i * 0.15}s` }}
              >
                {/* Timeline node */}
                <div
                  className="absolute left-1.5 sm:left-2.5 md:left-6 top-1 w-3 h-3 rounded-full border-2 transition-all duration-500"
                  style={{
                    borderColor: phaseColors[event.phase] || "var(--accent)",
                    backgroundColor: isVisible ? phaseColors[event.phase] || "var(--accent)" : "transparent",
                    transitionDelay: `${0.7 + i * 0.15}s`,
                  }}
                  aria-hidden="true"
                />

                {/* Phase label */}
                <div
                  className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest mb-1 sm:mb-2"
                  style={{ color: phaseColors[event.phase] || "var(--muted)" }}
                >
                  {event.phase}
                </div>

                {/* Event title */}
                <h3 className="font-display text-base sm:text-lg md:text-xl font-semibold mb-1 sm:mb-2">
                  {event.title}
                </h3>

                {/* Event description */}
                <p className="text-xs sm:text-sm text-foreground/60 leading-relaxed max-w-md">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
