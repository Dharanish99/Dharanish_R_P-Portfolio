"use client";

import { useEffect, useState } from "react";
import { navSections } from "@/lib/constants/site";
import { createSectionTracker } from "@/lib/animation/scrollObserver";
import { cn } from "@/lib/utils/cn";

export default function NavigationDock() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show nav sooner on mobile (2s) vs desktop (4s)
    const isMobile = window.innerWidth < 768;
    const showTimer = setTimeout(() => setIsVisible(true), isMobile ? 2000 : 4000);

    const observer = createSectionTracker(
      navSections.map((s) => s.id),
      setActiveSection
    );

    return () => {
      clearTimeout(showTimer);
      observer.disconnect();
    };
  }, []);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed z-[100] transition-opacity duration-700",
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none",
        // Desktop: right-side vertical dots
        "hidden md:flex md:right-6 md:top-1/2 md:-translate-y-1/2 md:flex-col md:gap-3",
        // Mobile: hidden by default (uses CSS to show as bottom dock)
      )}
      aria-label="Section navigation"
    >
      {navSections.map((section) => (
        <button
          key={section.id}
          onClick={() => handleClick(section.id)}
          className={cn(
            "group relative flex items-center justify-center",
            "w-3 h-3 rounded-full border transition-all duration-300",
            "hover:scale-125 focus-visible:scale-125",
            activeSection === section.id
              ? "bg-accent border-accent scale-110"
              : "bg-transparent border-muted/50 hover:border-accent"
          )}
          aria-label={`Navigate to ${section.label}`}
          aria-current={activeSection === section.id ? "true" : undefined}
        >
          {/* Tooltip - label on hover (desktop only) */}
          <span
            className={cn(
              "absolute right-6 whitespace-nowrap px-2.5 py-1 rounded text-xs font-medium",
              "bg-dark text-background opacity-0 pointer-events-none",
              "transition-all duration-200 translate-x-1",
              "group-hover:opacity-100 group-hover:translate-x-0",
              "group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
            )}
            role="tooltip"
          >
            {section.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
