"use client";

import { useEffect, useRef, useState } from "react";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import { siteConfig } from "@/lib/constants/site";
import SectionLabel from "@/components/ui/SectionLabel";
import BlueprintSilhouette from "@/components/visuals/BlueprintSilhouette";
import { cn } from "@/lib/utils/cn";

const blueprintLabels = [
  { text: "AI Engineer", position: "right-top" },
  { text: "Hackathon Builder", position: "left-mid-top" },
  { text: "Edge AI Enthusiast", position: "right-mid" },
  { text: "Problem Solver", position: "left-mid-bottom" },
  { text: "Team Lead", position: "right-bottom" },
];

export default function AboutBlueprintSection() {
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

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-12 lg:px-20"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="01" title="About" />

        <h2
          id="about-heading"
          className={cn(
            "mb-8 md:mb-12 lg:mb-16 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
          style={{ fontSize: "var(--section-title)" }}
        >
          Blueprint of the Engineer
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          {/* Blueprint Silhouette with Labels */}
          <div className="relative flex justify-center">
            {/* On mobile: show silhouette + labels below in a different layout */}
            {isMobile ? (
              <div className="flex flex-col items-center gap-6 w-full">
                {/* Silhouette centered */}
                <div className="w-32 sm:w-40">
                  <BlueprintSilhouette isVisible={isVisible} />
                </div>
                {/* Labels as horizontal pills below */}
                <div className="flex flex-wrap justify-center gap-2">
                  {blueprintLabels.map((label, i) => (
                    <span
                      key={label.text}
                      className={cn(
                        "font-mono text-[10px] sm:text-xs tracking-wider px-3 py-1.5",
                        "border border-accent/30 rounded-sm",
                        "transition-all duration-500",
                        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                      )}
                      style={{
                        color: "var(--accent)",
                        transitionDelay: `${0.8 + i * 0.15}s`,
                      }}
                    >
                      {label.text}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              /* Desktop: SVG Connection lines container with floating labels */
              <div className="relative">
                <BlueprintSilhouette isVisible={isVisible} />

                {/* Floating labels with connection lines */}
                {blueprintLabels.map((label, i) => {
                  const isLeft = label.position.includes("left");
                  const topPositions: Record<string, string> = {
                    "right-top": "10%",
                    "left-mid-top": "30%",
                    "right-mid": "45%",
                    "left-mid-bottom": "55%",
                    "right-bottom": "65%",
                  };

                  return (
                    <div
                      key={label.text}
                      className={cn(
                        "absolute whitespace-nowrap font-mono text-xs md:text-sm tracking-wider",
                        "border-b border-accent/30 pb-1",
                        "transition-all duration-700",
                        isVisible
                          ? "opacity-100 translate-x-0"
                          : `opacity-0 ${isLeft ? "-translate-x-4" : "translate-x-4"}`,
                        isLeft ? "right-[110%]" : "left-[110%]"
                      )}
                      style={{
                        top: topPositions[label.position],
                        transitionDelay: `${1.5 + i * 0.2}s`,
                        color: "var(--accent)",
                      }}
                    >
                      {label.text}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bio Content */}
          <div className="space-y-6">
            <p
              className={cn(
                "text-base sm:text-lg md:text-xl leading-relaxed text-foreground/80 transition-all duration-1000 delay-500",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
            >
              {siteConfig.bio}
            </p>

            <div
              className={cn(
                "grid grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8 transition-all duration-1000 delay-700",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
            >
              {[
                { label: "Focus", value: "AI Systems" },
                { label: "Approach", value: "Build & Ship" },
                { label: "Interest", value: "Edge AI" },
                { label: "Method", value: "Engineering First" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="border border-border/60 rounded-sm p-3 sm:p-4 bg-surface/30"
                >
                  <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-muted mb-1">
                    {item.label}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-foreground">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
