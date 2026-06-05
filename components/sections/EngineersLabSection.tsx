"use client";

import { useEffect, useRef, useState } from "react";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils/cn";

const labModules = [
  {
    title: "Edge AI",
    explanation: "Running intelligence closer to devices for faster, private, and practical AI systems.",
    icon: "⚡",
    detail: "Low-latency inference, on-device ML, optimized model deployment",
  },
  {
    title: "Local LLMs",
    explanation: "Building private language model workflows that do not depend completely on cloud APIs.",
    icon: "🔒",
    detail: "Ollama, quantized models, private inference, local RAG",
  },
  {
    title: "Computer Vision",
    explanation: "Helping machines understand visual information from real environments.",
    icon: "👁",
    detail: "Object detection, image classification, real-time video analysis",
  },
  {
    title: "RAG Systems",
    explanation: "Connecting language models with trusted knowledge sources for useful document intelligence.",
    icon: "📄",
    detail: "Vector databases, embedding pipelines, retrieval optimization",
  },
  {
    title: "AI Infrastructure",
    explanation: "Designing the systems around AI models so they can actually run, scale, and serve users.",
    icon: "🏗",
    detail: "API design, model serving, pipeline orchestration, monitoring",
  },
];

export default function EngineersLabSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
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
      id="lab"
      className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-12 lg:px-20 bg-surface/20"
      aria-labelledby="lab-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="06" title="Research" />

        <h2
          id="lab-heading"
          className={cn(
            "mb-4 sm:mb-6 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
          style={{ fontSize: "var(--section-title)" }}
        >
          AI Engineer&apos;s Lab
        </h2>

        <p
          className={cn(
            "text-muted text-base sm:text-lg max-w-2xl mb-10 sm:mb-16 transition-all duration-1000 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          Active research areas and engineering interests — where the next builds take shape.
        </p>

        {/* Lab modules grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {labModules.map((module, i) => (
            <div
              key={module.title}
              className={cn(
                "group relative border border-border/50 rounded-sm p-4 sm:p-6 bg-background/80",
                "transition-all duration-700 hover:border-accent/40 hover:shadow-md",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
              style={{
                transitionDelay: `${0.3 + i * 0.1}s`,
              }}
            >
              {/* Module header */}
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl" role="img" aria-hidden="true">
                  {module.icon}
                </span>
                <div className="w-8 h-px bg-accent/30 mt-3 group-hover:w-12 transition-all duration-300" />
              </div>

              <h3 className="font-display text-base sm:text-lg font-semibold mb-2">
                {module.title}
              </h3>

              <p className="text-xs sm:text-sm text-foreground/60 leading-relaxed mb-3 sm:mb-4">
                {module.explanation}
              </p>

              {/* Research detail — always visible on mobile, hover on desktop */}
              <div
                className={cn(
                  "font-mono text-[10px] text-accent/60 border-t border-border/30 pt-2 sm:pt-3",
                  "transition-opacity duration-300",
                  // On mobile: always visible. On desktop: hover/focus only.
                  isMobile
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span>Active research module</span>
                </div>
                <p className="text-[10px] text-muted">{module.detail}</p>
              </div>

              {/* Corner accent */}
              <div
                className="absolute bottom-0 right-0 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="w-full h-full">
                  <path d="M24,0 L24,24 L0,24" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
