"use client";

import { useEffect, useRef, useState } from "react";
import { achievements } from "@/lib/constants/achievements";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import TrophyWall from "@/components/visuals/TrophyWall";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils/cn";

export default function HackathonWallSection() {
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
      id="hackathons"
      className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-12 lg:px-20 bg-surface/30"
      aria-labelledby="hackathons-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="04" title="Achievements" />

        <h2
          id="hackathons-heading"
          className={cn(
            "mb-8 md:mb-12 lg:mb-16 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
          style={{ fontSize: "var(--section-title)" }}
        >
          Wall of Victories
        </h2>

        {/* Trophy wall visual — responsive SVG */}
        <div className="max-w-full overflow-hidden">
          <TrophyWall isVisible={isVisible} />
        </div>

        {/* Achievement cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-10 sm:mt-16 max-w-4xl mx-auto">
          {achievements.map((achievement, i) => {
            const isWinner = achievement.type === "Winner";

            return (
              <div
                key={achievement.title}
                className={cn(
                  "relative border rounded-sm p-4 sm:p-6 transition-all duration-700",
                  isWinner
                    ? "border-gold/40 bg-gold/5"
                    : "border-border/60 bg-background/50",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                )}
                style={{ transitionDelay: `${0.8 + i * 0.15}s` }}
              >
                {/* Type badge */}
                <div
                  className={cn(
                    "inline-flex px-2 py-0.5 rounded-sm text-[10px] font-mono uppercase tracking-widest mb-2 sm:mb-3",
                    isWinner
                      ? "bg-gold/15 text-gold"
                      : "bg-accent/10 text-accent"
                  )}
                >
                  {achievement.type}
                </div>

                <h3 className="font-display text-base sm:text-lg font-semibold mb-1 sm:mb-2">
                  {achievement.title}
                </h3>

                <p className="text-xs sm:text-sm text-foreground/60 leading-relaxed">
                  {achievement.description}
                </p>

                {/* Decorative corner */}
                {isWinner && (
                  <div className="absolute top-0 right-0 w-6 sm:w-8 h-6 sm:h-8" aria-hidden="true">
                    <svg viewBox="0 0 32 32" className="w-full h-full">
                      <path d="M32,0 L32,32 L0,0 Z" fill="var(--gold)" opacity="0.15" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
