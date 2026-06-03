"use client";

import { cn } from "@/lib/utils/cn";

interface BlueprintSilhouetteProps {
  isVisible: boolean;
  className?: string;
}

export default function BlueprintSilhouette({ isVisible, className }: BlueprintSilhouetteProps) {
  return (
    <svg
      viewBox="0 0 200 400"
      className={cn("w-full max-w-[200px] h-auto", className)}
      aria-hidden="true"
    >
      {/* Abstract human silhouette - engineering blueprint style */}
      {/* Head */}
      <circle
        cx="100"
        cy="60"
        r="30"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1"
        strokeDasharray="188"
        strokeDashoffset={isVisible ? 0 : 188}
        style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
      />
      {/* Cross-hair in head */}
      <line
        x1="100" y1="30" x2="100" y2="90"
        stroke="var(--accent)"
        strokeWidth="0.5"
        opacity={isVisible ? 0.4 : 0}
        style={{ transition: "opacity 1s ease-out 0.5s" }}
      />
      <line
        x1="70" y1="60" x2="130" y2="60"
        stroke="var(--accent)"
        strokeWidth="0.5"
        opacity={isVisible ? 0.4 : 0}
        style={{ transition: "opacity 1s ease-out 0.5s" }}
      />

      {/* Neck */}
      <line
        x1="100" y1="90" x2="100" y2="110"
        stroke="var(--accent)"
        strokeWidth="1"
        strokeDasharray="20"
        strokeDashoffset={isVisible ? 0 : 20}
        style={{ transition: "stroke-dashoffset 1s ease-out 0.3s" }}
      />

      {/* Shoulders */}
      <path
        d="M100,110 L60,130 M100,110 L140,130"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1"
        strokeDasharray="100"
        strokeDashoffset={isVisible ? 0 : 100}
        style={{ transition: "stroke-dashoffset 1.2s ease-out 0.5s" }}
      />

      {/* Torso */}
      <path
        d="M60,130 L60,250 M140,130 L140,250"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1"
        strokeDasharray="240"
        strokeDashoffset={isVisible ? 0 : 240}
        style={{ transition: "stroke-dashoffset 1.5s ease-out 0.7s" }}
      />

      {/* Waist */}
      <line
        x1="60" y1="250" x2="140" y2="250"
        stroke="var(--accent)"
        strokeWidth="1"
        strokeDasharray="80"
        strokeDashoffset={isVisible ? 0 : 80}
        style={{ transition: "stroke-dashoffset 1s ease-out 1s" }}
      />

      {/* Legs */}
      <path
        d="M80,250 L70,380 M120,250 L130,380"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1"
        strokeDasharray="140"
        strokeDashoffset={isVisible ? 0 : 140}
        style={{ transition: "stroke-dashoffset 1.3s ease-out 1.2s" }}
      />

      {/* Blueprint measurement marks */}
      <g opacity={isVisible ? 0.3 : 0} style={{ transition: "opacity 1s ease-out 1.5s" }}>
        {/* Height measurement */}
        <line x1="30" y1="30" x2="30" y2="380" stroke="var(--muted)" strokeWidth="0.5" strokeDasharray="4,4" />
        <line x1="25" y1="30" x2="35" y2="30" stroke="var(--muted)" strokeWidth="0.5" />
        <line x1="25" y1="380" x2="35" y2="380" stroke="var(--muted)" strokeWidth="0.5" />
        <text x="20" y="210" fill="var(--muted)" fontSize="7" textAnchor="middle" transform="rotate(-90, 20, 210)">180cm</text>

        {/* Width measurement */}
        <line x1="60" y1="395" x2="140" y2="395" stroke="var(--muted)" strokeWidth="0.5" strokeDasharray="4,4" />
        <text x="100" y="392" fill="var(--muted)" fontSize="7" textAnchor="middle">80cm</text>
      </g>

      {/* Connection points (circles at label attachment) */}
      {[
        { cx: 140, cy: 60 },   // AI Engineer
        { cx: 60, cy: 130 },   // Hackathon Builder
        { cx: 140, cy: 180 },  // Edge AI Enthusiast
        { cx: 60, cy: 220 },   // Problem Solver
        { cx: 140, cy: 260 },  // Team Lead
      ].map((point, i) => (
        <circle
          key={i}
          cx={point.cx}
          cy={point.cy}
          r="3"
          fill="var(--accent)"
          opacity={isVisible ? 1 : 0}
          style={{ transition: `opacity 0.5s ease-out ${1.5 + i * 0.2}s` }}
        />
      ))}
    </svg>
  );
}
