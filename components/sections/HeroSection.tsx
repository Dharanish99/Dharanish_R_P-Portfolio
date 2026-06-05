"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/constants/site";
import { runTypingSequence } from "@/lib/animation/textTyping";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import { cn } from "@/lib/utils/cn";

const typingSequence = [
  { text: "Hello.", pauseAfter: 800, eraseAfter: true, erasePause: 400 },
  { text: "I'm Dharanish.", pauseAfter: 1000, eraseAfter: true, erasePause: 400 },
  { text: "I build intelligent systems.", pauseAfter: 1200, eraseAfter: false },
];

type HeroPhase =
  | "introTyping"
  | "introComplete"
  | "heroTransitioning"
  | "finalHeroVisible";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const transitionTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const hasCompletedTypingRef = useRef(false);

  const [typedText, setTypedText] = useState("");
  const [phase, setPhase] = useState<HeroPhase>("introTyping");
  const [showGrid, setShowGrid] = useState(false);

  const reducedMotion = useReducedMotion();

  const clearTransitionTimers = useCallback(() => {
    transitionTimersRef.current.forEach(clearTimeout);
    transitionTimersRef.current = [];
  }, []);

  const startFinalReveal = useCallback(() => {
    if (hasCompletedTypingRef.current) return;

    hasCompletedTypingRef.current = true;
    clearTransitionTimers();

    setPhase("introComplete");

    transitionTimersRef.current = [
      setTimeout(() => {
        setShowGrid(true);
        setPhase("heroTransitioning");
      }, 700),

      setTimeout(() => {
        setPhase("finalHeroVisible");
      }, 1450),
    ];
  }, [clearTransitionTimers]);

  useEffect(() => {
    if (reducedMotion) {
      setShowGrid(true);
      setTypedText(siteConfig.fullName);
      setPhase("finalHeroVisible");
      hasCompletedTypingRef.current = true;
      return;
    }

    const controller = new AbortController();

    const startTimer = setTimeout(() => {
      runTypingSequence(typingSequence, {
        typeSpeed: 55,
        eraseSpeed: 30,
        onType: (text) => setTypedText(text),
        onComplete: startFinalReveal,
        signal: controller.signal,
      });
    }, 1000);

    const safetyTimer = setTimeout(() => {
      if (!hasCompletedTypingRef.current) {
        setTypedText("I build intelligent systems.");
        startFinalReveal();
      }
    }, 10000);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(safetyTimer);
      clearTransitionTimers();
      controller.abort();
    };
  }, [reducedMotion, startFinalReveal, clearTransitionTimers]);

  const isIntro = phase === "introTyping" || phase === "introComplete";
  const isTransitioning = phase === "heroTransitioning";
  const isFinal = phase === "finalHeroVisible";
  const showFinalHero = isTransitioning || isFinal;

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen min-h-dvh overflow-hidden"
      aria-label="Hero section"
    >
      {!isFinal && (
        <h1 className="sr-only">
          {siteConfig.fullName} — {siteConfig.role}. {siteConfig.tagline}
        </h1>
      )}

      <div
        className={cn("grid-overlay", showGrid && "visible")}
        aria-hidden="true"
      />

      {/* Initial centered typing sequence */}
      <div
        className={cn(
          "absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-8",
          "transition-all duration-700 ease-out",
          isIntro
            ? "opacity-100 translate-y-0"
            : "pointer-events-none opacity-0 -translate-y-2"
        )}
        aria-hidden={!isIntro}
      >
        <div className="w-full max-w-5xl text-center">
          <div
            className="hero-text-style font-normal"
            style={{ fontSize: "var(--hero-display)" }}
          >
            <span className="text-foreground">{typedText}</span>
            <span
              className={cn(
                "ml-1 inline-block h-[0.85em] w-[2px] bg-accent align-middle sm:w-[3px]",
                phase === "introTyping" && "cursor-blink"
              )}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Final split hero */}
      <div
        className={cn(
          "relative z-10 min-h-screen min-h-dvh",
          "flex items-center",
          "transition-opacity duration-700 ease-out",
          showFinalHero ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        aria-hidden={!showFinalHero}
      >
        <div className="mx-auto w-full max-w-[92rem] px-5 py-20 sm:px-8 md:px-12 lg:px-20">
          <div
            className={cn(
              "grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.72fr)] lg:gap-16",
              "min-h-[calc(100dvh-10rem)]"
            )}
          >
            {/* Left content */}
            <div className="order-1 flex flex-col justify-center">
              <h1
                className={cn(
                  "hero-text-style whitespace-nowrap font-normal leading-[0.95]",
                  "transition-all duration-700 ease-out",
                  showFinalHero
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                )}
                style={{
                  fontSize: "clamp(3.6rem, 7.4vw, 7.2rem)",
                }}
              >
                {siteConfig.fullName}
              </h1>

              <div
                className={cn(
                  "mt-6 space-y-5 sm:mt-7 md:mt-8",
                  "transition-all duration-700 ease-out delay-100",
                  isFinal
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                )}
              >
                <p className="font-mono text-sm tracking-wide text-muted sm:text-base md:text-lg">
                  {siteConfig.role}
                </p>

                <p className="max-w-2xl text-base leading-relaxed text-foreground/70 sm:text-lg md:text-xl">
                  {siteConfig.tagline}
                </p>

                <div className="pt-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted sm:text-xs">
                      Enter the system
                    </span>
                    <span className="h-px w-10 bg-accent/45" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right portrait — frameless cutout */}
            <div
              className={cn(
                "order-2 flex items-end justify-center md:justify-end",
                "transition-all duration-1000 ease-out delay-200",
                isFinal
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-8 scale-[0.98] opacity-0"
              )}
            >
              <div className="relative flex w-full max-w-[360px] justify-center sm:max-w-[420px] md:max-w-[440px] lg:max-w-[500px]">
                <div
                  className="absolute left-1/2 top-[46%] h-[78%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-surface/35 blur-3xl"
                  aria-hidden="true"
                />

                <div
                  className="absolute left-1/2 top-[46%] h-[78%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/20"
                  aria-hidden="true"
                />

                <Image
                  src="/images/profile.png"
                  alt="Portrait of Dharanish R P, AI and Machine Learning Engineer"
                  width={520}
                  height={720}
                  priority
                  className="relative z-[1] h-auto w-full object-contain"
                  style={{
                    filter: "drop-shadow(0 18px 34px rgba(17, 17, 17, 0.08))",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative corner metadata */}
      <div
        className={cn(
          "pointer-events-none absolute left-4 top-4 hidden font-mono text-[9px] text-muted/40 transition-opacity duration-1000 sm:left-6 sm:top-6 sm:block sm:text-[10px]",
          showFinalHero ? "opacity-100" : "opacity-0"
        )}
        aria-hidden="true"
      >
        <div>SYS.INIT</div>
        <div>v1.0.0</div>
      </div>

      <div
        className={cn(
          "pointer-events-none absolute right-4 top-4 hidden text-right font-mono text-[9px] text-muted/40 transition-opacity duration-1000 sm:right-6 sm:top-6 sm:block sm:text-[10px]",
          showFinalHero ? "opacity-100" : "opacity-0"
        )}
        aria-hidden="true"
      >
        <div>COORDINATES</div>
        <div>13.0827°N</div>
      </div>
    </section>
  );
}