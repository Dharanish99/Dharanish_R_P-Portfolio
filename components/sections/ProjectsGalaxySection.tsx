"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/constants/projects";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import ProjectPlanet from "@/components/visuals/ProjectPlanet";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils/cn";

export default function ProjectsGalaxySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  // Start null to avoid SSR hydration mismatch — render nothing layout-dependent until mounted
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
    }, { threshold: 0.02 });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      clearTimeout(timeoutId);
    };
  }, [reducedMotion]);

  // Desktop: track scroll position to determine active project
  useEffect(() => {
    if (isMobile !== false || !sectionRef.current) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const scrolledInSection = -rect.top;
      const projectHeight = sectionHeight / projects.length;
      const index = Math.floor(scrolledInSection / projectHeight);
      setActiveIndex(Math.max(0, Math.min(projects.length - 1, index)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  // While detecting device, render a neutral layout that works on both
  const showDesktop = isMobile === false;
  const showMobile = isMobile === true;

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={cn(
        "relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-12 lg:px-20",
        // Desktop only: sticky scroll choreography
        showDesktop && "min-h-[400vh]"
      )}
      aria-labelledby="projects-heading"
    >
      {/* Sticky wrapper for desktop only */}
      <div className={cn(showDesktop && "sticky top-0 min-h-screen flex flex-col justify-center")}>
        <div className="max-w-6xl mx-auto w-full">
          <SectionLabel number="03" title="Projects" />

          <h2
            id="projects-heading"
            className={cn(
              "mb-4 transition-all duration-1000",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            )}
            style={{ fontSize: "var(--section-title)" }}
          >
            Project Galaxies
          </h2>

          <p
            className={cn(
              "text-muted text-base sm:text-lg max-w-2xl mb-8 md:mb-12 lg:mb-16 transition-all duration-1000 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Each project is a world — built from ideas, data, and engineering.
          </p>

          {/* Desktop: Show active project with sticky scroll */}
          {showDesktop && (
            <div className="relative">
              {/* Project counter */}
              <div className="absolute -left-2 top-0 font-mono text-[10px] text-muted/50 flex flex-col items-center gap-1">
                <span className="text-accent font-semibold text-sm">{String(activeIndex + 1).padStart(2, "0")}</span>
                <span className="w-px h-6 bg-border" />
                <span>{String(projects.length).padStart(2, "0")}</span>
              </div>

              {projects.map((project, i) => (
                <div
                  key={project.name}
                  className={cn(
                    "transition-all duration-700",
                    i === activeIndex
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none absolute inset-0"
                  )}
                >
                  <ProjectPlanet
                    project={project}
                    index={i}
                    isActive={i === activeIndex}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Mobile: Stacked cinematic scenes */}
          {showMobile && (
            <div className="space-y-12 sm:space-y-16">
              {projects.map((project, i) => (
                <MobileProjectScene key={project.name} project={project} index={i} />
              ))}
            </div>
          )}

          {/* SSR fallback while isMobile is null: show all projects stacked */}
          {isMobile === null && (
            <div className="space-y-12">
              {projects.map((project, i) => (
                <div key={project.name}>
                  <ProjectPlanet project={project} index={i} isActive={true} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function MobileProjectScene({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = createScrollObserver(ref.current, () => setIsActive(true), { threshold: 0.1 });
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <ProjectPlanet project={project} index={index} isActive={isActive} />
    </div>
  );
}
