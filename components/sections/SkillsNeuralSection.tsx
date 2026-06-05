"use client";

import { useEffect, useRef, useState } from "react";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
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
      id="skills"
      className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-12 lg:px-20"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="02" title="Skills" />

        <h2
          id="skills-heading"
          className={cn(
            "mb-4 transition-all duration-1000",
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
          A neural systems view of skills, domains, and engineering focus.
        </p>

        {/* Render network once we know the viewport — prevents hydration mismatch */}
        {isMobile !== null && (
          <NeuralNetwork isVisible={isVisible} isMobile={isMobile} />
        )}
      </div>
    </section>
  );
}
