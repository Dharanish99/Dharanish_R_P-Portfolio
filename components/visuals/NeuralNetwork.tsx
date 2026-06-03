"use client";

import { useState, useCallback } from "react";
import { skills, type Skill } from "@/lib/constants/skills";
import { cn } from "@/lib/utils/cn";

// Node positions for the neural network layout (percentage-based)
const nodePositions: Record<string, { x: number; y: number; ring: "core" | "mid" | "outer" }> = {
  "Machine Learning": { x: 50, y: 40, ring: "core" },
  "Deep Learning": { x: 38, y: 30, ring: "core" },
  "Computer Vision": { x: 62, y: 30, ring: "core" },
  "NLP": { x: 50, y: 55, ring: "core" },
  "RAG": { x: 30, y: 50, ring: "mid" },
  "Local LLMs": { x: 70, y: 50, ring: "mid" },
  "Edge AI": { x: 50, y: 20, ring: "mid" },
  "Prompt Engineering": { x: 75, y: 65, ring: "mid" },
  "Python": { x: 20, y: 25, ring: "outer" },
  "Java": { x: 80, y: 25, ring: "outer" },
  "FastAPI": { x: 15, y: 65, ring: "outer" },
  "Next.js": { x: 85, y: 40, ring: "outer" },
  "React": { x: 88, y: 55, ring: "outer" },
  "Vue.js": { x: 20, y: 75, ring: "outer" },
  "MongoDB": { x: 35, y: 75, ring: "outer" },
};

// Edges (connections between skills)
const edges: [string, string][] = [
  ["Machine Learning", "Deep Learning"],
  ["Machine Learning", "Computer Vision"],
  ["Machine Learning", "NLP"],
  ["Deep Learning", "Computer Vision"],
  ["Deep Learning", "NLP"],
  ["NLP", "RAG"],
  ["NLP", "Prompt Engineering"],
  ["NLP", "Local LLMs"],
  ["RAG", "Local LLMs"],
  ["Machine Learning", "Edge AI"],
  ["Deep Learning", "Edge AI"],
  ["Python", "Machine Learning"],
  ["Python", "FastAPI"],
  ["Java", "Machine Learning"],
  ["FastAPI", "RAG"],
  ["Next.js", "React"],
  ["React", "Prompt Engineering"],
  ["MongoDB", "RAG"],
  ["Local LLMs", "Edge AI"],
  ["Vue.js", "MongoDB"],
];

interface NeuralNetworkProps {
  isVisible: boolean;
}

export default function NeuralNetwork({ isVisible }: NeuralNetworkProps) {
  const [activeNode, setActiveNode] = useState<Skill | null>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const handleNodeInteraction = useCallback((skill: Skill | null) => {
    setActiveNode(skill);
    setHoveredName(skill?.name || null);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto aspect-[4/3] md:aspect-[16/10]">
      {/* SVG edges */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {edges.map(([from, to], i) => {
          const fromPos = nodePositions[from];
          const toPos = nodePositions[to];
          if (!fromPos || !toPos) return null;

          const isConnected = hoveredName === from || hoveredName === to;
          const lineLength = Math.sqrt(
            Math.pow(toPos.x - fromPos.x, 2) + Math.pow(toPos.y - fromPos.y, 2)
          );

          return (
            <line
              key={`edge-${i}`}
              x1={fromPos.x}
              y1={fromPos.y}
              x2={toPos.x}
              y2={toPos.y}
              stroke={isConnected ? "var(--accent)" : "var(--border)"}
              strokeWidth={isConnected ? 0.4 : 0.2}
              strokeDasharray={lineLength}
              strokeDashoffset={isVisible ? 0 : lineLength}
              style={{
                transition: `stroke-dashoffset 1.5s ease-out ${i * 0.05}s, stroke 0.3s, stroke-width 0.3s`,
              }}
            />
          );
        })}

        {/* Animated pulse along edges when a node is hovered */}
        {hoveredName && edges.map(([from, to], i) => {
          if (from !== hoveredName && to !== hoveredName) return null;
          const fromPos = nodePositions[from];
          const toPos = nodePositions[to];
          if (!fromPos || !toPos) return null;

          return (
            <circle key={`pulse-${i}`} r="0.8" fill="var(--accent)">
              <animateMotion
                dur="1.5s"
                repeatCount="indefinite"
                path={`M${fromPos.x},${fromPos.y} L${toPos.x},${toPos.y}`}
              />
            </circle>
          );
        })}
      </svg>

      {/* Nodes */}
      {skills.map((skill, i) => {
        const pos = nodePositions[skill.name];
        if (!pos) return null;

        const isAISystem = skill.category === "AI Systems";
        const isCore = pos.ring === "core";
        const isHovered = hoveredName === skill.name;
        const nodeSize = isCore ? "w-10 h-10 md:w-14 md:h-14" : "w-8 h-8 md:w-11 md:h-11";

        return (
          <button
            key={skill.name}
            className={cn(
              "absolute rounded-full flex items-center justify-center",
              "transition-all duration-500 cursor-pointer",
              "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
              nodeSize,
              isHovered ? "scale-125 z-20" : "scale-100 z-10",
              isVisible ? "opacity-100" : "opacity-0",
              isAISystem
                ? "bg-gold/20 border-2 border-gold/60 hover:bg-gold/30"
                : isCore
                  ? "bg-accent/20 border-2 border-accent/60 hover:bg-accent/30"
                  : "bg-surface border border-border hover:bg-border/50"
            )}
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: `translate(-50%, -50%) ${isHovered ? "scale(1.25)" : "scale(1)"}`,
              transitionDelay: isVisible ? `${0.8 + i * 0.08}s` : "0s",
            }}
            onMouseEnter={() => handleNodeInteraction(skill)}
            onMouseLeave={() => handleNodeInteraction(null)}
            onFocus={() => handleNodeInteraction(skill)}
            onBlur={() => handleNodeInteraction(null)}
            aria-label={`${skill.name}: ${skill.description}`}
          >
            <span
              className={cn(
                "text-[8px] md:text-[10px] font-mono font-medium text-center leading-tight px-0.5",
                isAISystem ? "text-gold" : isCore ? "text-accent" : "text-muted"
              )}
            >
              {skill.name.length > 8 ? skill.name.split(" ")[0] : skill.name}
            </span>
          </button>
        );
      })}

      {/* Info panel on hover/focus */}
      {activeNode && (
        <div
          className={cn(
            "absolute bottom-4 left-1/2 -translate-x-1/2 z-30",
            "bg-background/95 backdrop-blur-sm border border-border",
            "rounded-sm px-5 py-3 min-w-[240px] shadow-md",
            "transition-all duration-300 animate-in fade-in slide-in-from-bottom-2"
          )}
          role="tooltip"
        >
          <div className="flex items-center gap-2 mb-1">
            <span
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor:
                  activeNode.category === "AI Systems"
                    ? "var(--gold)"
                    : "var(--accent)",
              }}
            />
            <span className="font-display text-sm font-semibold">
              {activeNode.name}
            </span>
            <span className="font-mono text-[10px] text-muted ml-auto">
              {activeNode.category}
            </span>
          </div>
          <p className="text-xs text-foreground/70 leading-relaxed">
            {activeNode.description}
          </p>
        </div>
      )}
    </div>
  );
}
