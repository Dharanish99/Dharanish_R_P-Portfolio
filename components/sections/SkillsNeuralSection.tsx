"use client";

import { useEffect, useRef, useState } from "react";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import { skills } from "@/lib/constants/skills";
import NeuralNetwork from "@/components/visuals/NeuralNetwork";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils/cn";

export default function SkillsNeuralSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  // null avoids SSR hydration mismatch — layout-dependent rendering waits for mount
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);

    if (reducedMotion || !sectionRef.current) {
      setIsVisible(true);
      return () => window.removeEventListener("resize", handleResize);
    }

    const observer = createScrollObserver(sectionRef.current, () => {
      setIsVisible(true);
    }, { threshold: 0.05 });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [reducedMotion]);

  // Mobile skill categories
  const mobileCategories = ["AI", "AI Systems", "Language", "Frontend", "Backend", "Database"];

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-12 lg:px-20"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="02" title="Skills" />

        <h2
          id="skills-heading"
          className={cn(
            "mb-6 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
          style={{ fontSize: "var(--section-title)" }}
        >
          Neural Architecture
        </h2>

        <p
          className={cn(
            "text-muted text-base sm:text-lg max-w-2xl mb-8 md:mb-12 lg:mb-16 transition-all duration-1000 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          A living network of skills — interconnected, evolving, and purpose-driven.
        </p>

        {/* Desktop: Neural network graph */}
        {isMobile === false && (
          <NeuralNetwork isVisible={isVisible} />
        )}

        {/* Mobile or SSR fallback: Skill constellation (vertical list) */}
        {(isMobile === true || isMobile === null) && (
          <div className="space-y-3">
            {mobileCategories.map((category) => {
              const categorySkills = skills.filter((s) => s.category === category);
              if (categorySkills.length === 0) return null;

              return (
                <div key={category} className="mb-4 sm:mb-6">
                  <h3
                    className={cn(
                      "font-mono text-xs uppercase tracking-widest mb-3",
                      category === "AI Systems" ? "text-gold" : "text-accent"
                    )}
                  >
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill, i) => (
                      <button
                        key={skill.name}
                        className={cn(
                          "px-3 sm:px-4 py-2 sm:py-2.5 rounded-sm border text-xs sm:text-sm font-medium",
                          "transition-all duration-500 min-h-[44px]",
                          "focus-visible:ring-2 focus-visible:ring-accent",
                          isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-3",
                          category === "AI Systems"
                            ? "border-gold/30 bg-gold/5 text-foreground hover:bg-gold/10"
                            : "border-border bg-surface/50 text-foreground hover:bg-surface"
                        )}
                        style={{
                          transitionDelay: isVisible ? `${0.3 + i * 0.08}s` : "0s",
                        }}
                        aria-label={`${skill.name}: ${skill.description}`}
                      >
                        {skill.name}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
