"use client";

import { useState } from "react";
import { type Project } from "@/lib/constants/projects";
import { cn } from "@/lib/utils/cn";
import Pill from "@/components/ui/Pill";

interface ProjectPlanetProps {
  project: Project;
  index: number;
  isActive: boolean;
}

/* SVG visual generators per planet type */
function EmergencyPlanetVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      {/* Alert rings */}
      {[80, 60, 40].map((r, i) => (
        <circle
          key={i}
          cx="100" cy="100" r={r}
          fill="none"
          stroke="var(--gold)"
          strokeWidth="0.8"
          opacity={isHovered ? 0.6 - i * 0.15 : 0.2}
          style={{ transition: "opacity 0.5s, r 0.5s" }}
        >
          {isHovered && (
            <animate attributeName="r" values={`${r};${r + 5};${r}`} dur="2s" repeatCount="indefinite" />
          )}
        </circle>
      ))}
      {/* Face scan frame */}
      <rect x="70" y="65" width="60" height="70" rx="5" fill="none" stroke="var(--accent)" strokeWidth="1.5"
        strokeDasharray={isHovered ? "0" : "10,5"} style={{ transition: "stroke-dasharray 0.5s" }} />
      {/* Scan line */}
      {isHovered && (
        <line x1="72" y1="100" x2="128" y2="100" stroke="var(--accent)" strokeWidth="1" opacity="0.7">
          <animate attributeName="y1" values="67;133;67" dur="2s" repeatCount="indefinite" />
          <animate attributeName="y2" values="67;133;67" dur="2s" repeatCount="indefinite" />
        </line>
      )}
      {/* Location markers */}
      <circle cx="55" cy="50" r="3" fill="var(--accent)" opacity={isHovered ? 0.8 : 0.3} style={{ transition: "opacity 0.3s" }} />
      <circle cx="150" cy="140" r="3" fill="var(--accent)" opacity={isHovered ? 0.8 : 0.3} style={{ transition: "opacity 0.3s" }} />
      {/* Match found label */}
      {isHovered && (
        <text x="100" y="155" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="monospace" opacity="0.9">
          MATCH FOUND
        </text>
      )}
    </svg>
  );
}

function PromptPlanetVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      {/* Floating prompt fragments */}
      {[
        { x: 40, y: 50, text: "prompt:" },
        { x: 120, y: 40, text: "context=" },
        { x: 60, y: 130, text: "output{}" },
        { x: 140, y: 120, text: "token[]" },
      ].map((frag, i) => (
        <text
          key={i}
          x={frag.x}
          y={frag.y}
          fill="var(--accent)"
          fontSize="9"
          fontFamily="monospace"
          opacity={isHovered ? 0.9 : 0.4}
          style={{ transition: `opacity 0.5s ${i * 0.1}s, transform 0.5s` }}
        >
          {frag.text}
        </text>
      ))}
      {/* Center orbit */}
      <circle cx="100" cy="100" r="35" fill="none" stroke="var(--border)" strokeWidth="0.5" strokeDasharray="4,4" />
      <circle cx="100" cy="100" r="55" fill="none" stroke="var(--border)" strokeWidth="0.5" strokeDasharray="4,4" />
      {/* AI response bubble */}
      <circle
        cx={isHovered ? 135 : 100}
        cy={isHovered ? 65 : 100}
        r="18"
        fill="var(--accent)"
        opacity={isHovered ? 0.15 : 0.05}
        style={{ transition: "all 0.8s ease-out" }}
      />
      <text x="100" y="103" textAnchor="middle" fill="var(--accent)" fontSize="7" fontFamily="monospace" opacity={isHovered ? 0.8 : 0.3}>
        {isHovered ? "optimized →" : "..."}
      </text>
    </svg>
  );
}

function CityPlanetVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      {/* City blocks */}
      {[
        { x: 30, y: 120, w: 25, h: 50 },
        { x: 60, y: 100, w: 20, h: 70 },
        { x: 85, y: 110, w: 30, h: 60 },
        { x: 120, y: 90, w: 22, h: 80 },
        { x: 148, y: 105, w: 25, h: 65 },
      ].map((b, i) => (
        <rect
          key={i}
          x={b.x} y={b.y} width={b.w} height={b.h}
          fill="none" stroke="var(--accent)" strokeWidth="1"
          opacity={isHovered ? 0.7 : 0.3}
          style={{ transition: `opacity 0.3s ${i * 0.1}s` }}
        />
      ))}
      {/* IoT signal waves */}
      {isHovered && (
        <g>
          {[12, 18, 24].map((r, i) => (
            <circle key={i} cx="97" cy="80" r={r} fill="none" stroke="var(--gold)" strokeWidth="0.5" opacity={0.6 - i * 0.15}>
              <animate attributeName="r" values={`${r};${r + 8};${r}`} dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values={`${0.6 - i * 0.15};0;${0.6 - i * 0.15}`} dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      )}
      {/* Sensor dot */}
      <circle cx="97" cy="80" r="4" fill="var(--accent)" opacity={isHovered ? 1 : 0.4} style={{ transition: "opacity 0.3s" }} />
      {/* Fill level indicator */}
      <rect x="88" y={isHovered ? 130 : 165} width="18" height={isHovered ? 35 : 5} fill="var(--accent)" opacity="0.3"
        style={{ transition: "all 0.8s ease-out" }} rx="2" />
    </svg>
  );
}

function TrafficPlanetVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      {/* Road network */}
      <line x1="20" y1="100" x2="180" y2="100" stroke="var(--muted)" strokeWidth="1" opacity="0.4" />
      <line x1="100" y1="20" x2="100" y2="180" stroke="var(--muted)" strokeWidth="1" opacity="0.4" />
      <line x1="40" y1="40" x2="160" y2="160" stroke="var(--muted)" strokeWidth="0.5" opacity="0.3" />
      <line x1="160" y1="40" x2="40" y2="160" stroke="var(--muted)" strokeWidth="0.5" opacity="0.3" />
      {/* Chart buildings */}
      {[
        { x: 30, baseH: 15, fullH: 45 },
        { x: 55, baseH: 10, fullH: 60 },
        { x: 130, baseH: 12, fullH: 35 },
        { x: 155, baseH: 8, fullH: 50 },
      ].map((b, i) => (
        <rect
          key={i}
          x={b.x} y={isHovered ? 150 - b.fullH : 150 - b.baseH}
          width="18"
          height={isHovered ? b.fullH : b.baseH}
          fill="var(--accent)" opacity="0.25"
          style={{ transition: `all 0.8s ease-out ${i * 0.1}s` }}
          rx="1"
        />
      ))}
      {/* Hotspot markers */}
      <circle cx="80" cy="70" r={isHovered ? 8 : 4} fill="var(--gold)" opacity={isHovered ? 0.4 : 0.2}
        style={{ transition: "all 0.5s" }} />
      <circle cx="120" cy="130" r={isHovered ? 6 : 3} fill="var(--gold)" opacity={isHovered ? 0.3 : 0.15}
        style={{ transition: "all 0.5s" }} />
      {/* Heatmap line */}
      <path d="M30,140 Q60,120 100,135 T180,125" fill="none" stroke="var(--gold)" strokeWidth="1.5"
        strokeDasharray="200" strokeDashoffset={isHovered ? 0 : 200}
        opacity="0.5" style={{ transition: "stroke-dashoffset 1.5s ease-out" }} />
    </svg>
  );
}

function KnowledgePlanetVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      {/* Vector database core */}
      <circle cx="100" cy="100" r="25" fill="none" stroke="var(--accent)" strokeWidth="1.5" opacity={isHovered ? 0.8 : 0.4}
        style={{ transition: "opacity 0.3s" }} />
      <circle cx="100" cy="100" r="8" fill="var(--accent)" opacity={isHovered ? 0.3 : 0.1}
        style={{ transition: "opacity 0.3s" }} />
      {/* Orbiting documents */}
      {[0, 72, 144, 216, 288].map((angle, i) => {
        const rad = (angle + (isHovered ? 30 : 0)) * (Math.PI / 180);
        const r = 55;
        const cx = 100 + r * Math.cos(rad);
        const cy = 100 + r * Math.sin(rad);
        return (
          <g key={i}>
            <rect
              x={cx - 8} y={cy - 10} width="16" height="20" rx="2"
              fill="none" stroke="var(--muted)" strokeWidth="0.8"
              opacity={isHovered ? 0.7 : 0.3}
              style={{ transition: `all 0.8s ease-out ${i * 0.1}s` }}
            />
            {/* Line inside doc */}
            <line x1={cx - 5} y1={cy - 5} x2={cx + 5} y2={cy - 5} stroke="var(--muted)" strokeWidth="0.5" opacity="0.4" />
            <line x1={cx - 5} y1={cy} x2={cx + 5} y2={cy} stroke="var(--muted)" strokeWidth="0.5" opacity="0.4" />
            {/* Retrieval arrow */}
            {isHovered && (
              <line
                x1={cx} y1={cy} x2="100" y2="100"
                stroke="var(--accent)" strokeWidth="0.5" opacity="0.5"
                strokeDasharray="4,3"
              >
                <animate attributeName="stroke-dashoffset" values="7;0" dur="1s" repeatCount="indefinite" />
              </line>
            )}
          </g>
        );
      })}
      {/* Response panel */}
      {isHovered && (
        <g>
          <rect x="65" y="140" width="70" height="25" rx="3" fill="var(--surface)" stroke="var(--accent)" strokeWidth="0.5" opacity="0.8" />
          <text x="100" y="155" textAnchor="middle" fill="var(--accent)" fontSize="7" fontFamily="monospace">retrieved ✓</text>
        </g>
      )}
    </svg>
  );
}

function OceanPlanetVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      {/* Ocean waves */}
      {[60, 80, 100, 120, 140].map((y, i) => (
        <path
          key={i}
          d={`M10,${y} Q50,${y - 8} 100,${y} T190,${y}`}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="0.6"
          opacity={0.15 + i * 0.05}
        >
          {isHovered && (
            <animate attributeName="d" 
              values={`M10,${y} Q50,${y - 8} 100,${y} T190,${y};M10,${y} Q50,${y + 5} 100,${y} T190,${y};M10,${y} Q50,${y - 8} 100,${y} T190,${y}`}
              dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
          )}
        </path>
      ))}
      {/* Micro particles */}
      {[
        { cx: 60, cy: 75 }, { cx: 90, cy: 90 }, { cx: 130, cy: 85 },
        { cx: 75, cy: 110 }, { cx: 110, cy: 105 }, { cx: 140, cy: 115 },
      ].map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={isHovered ? 3 : 1.5}
          fill="none" stroke={isHovered ? "var(--gold)" : "var(--muted)"} strokeWidth="0.8"
          opacity={isHovered ? 0.8 : 0.3}
          style={{ transition: `all 0.5s ${i * 0.05}s` }}
        />
      ))}
      {/* Spectroscopy beam */}
      {isHovered && (
        <g>
          <line x1="100" y1="30" x2="100" y2="150" stroke="var(--gold)" strokeWidth="1" opacity="0.4">
            <animate attributeName="x1" values="80;120;80" dur="3s" repeatCount="indefinite" />
            <animate attributeName="x2" values="80;120;80" dur="3s" repeatCount="indefinite" />
          </line>
        </g>
      )}
      {/* Device outline */}
      <rect x="70" y="155" width="60" height="30" rx="4" fill="none" stroke="var(--accent)" strokeWidth="1"
        opacity={isHovered ? 0.7 : 0.3} style={{ transition: "opacity 0.3s" }} />
      {isHovered && (
        <text x="100" y="174" textAnchor="middle" fill="var(--accent)" fontSize="6" fontFamily="monospace" opacity="0.8">
          AI Analysis Complete
        </text>
      )}
    </svg>
  );
}

const planetVisuals: Record<string, React.FC<{ isHovered: boolean }>> = {
  emergency: EmergencyPlanetVisual,
  prompt: PromptPlanetVisual,
  city: CityPlanetVisual,
  traffic: TrafficPlanetVisual,
  knowledge: KnowledgePlanetVisual,
  ocean: OceanPlanetVisual,
};

export default function ProjectPlanet({ project, index, isActive }: ProjectPlanetProps) {
  const [isHovered, setIsHovered] = useState(false);
  const PlanetVisual = planetVisuals[project.planetType];

  // On mobile, tap toggles the hover state
  const handleTouchStart = () => {
    setIsHovered((prev) => !prev);
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4 sm:gap-6 md:flex-row md:gap-12",
        "transition-all duration-700",
        isActive ? "opacity-100 scale-100" : "opacity-30 scale-95"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      {/* Planet visual */}
      <div
        className={cn(
          "w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 flex-shrink-0 relative",
          "transition-transform duration-500",
          isHovered ? "scale-105" : "scale-100"
        )}
      >
        {/* Outer glow ring */}
        <div
          className={cn(
            "absolute inset-0 rounded-full border transition-all duration-500",
            isHovered ? "border-accent/30 shadow-lg shadow-accent/5" : "border-border/20"
          )}
        />
        {PlanetVisual && <PlanetVisual isHovered={isHovered} />}
      </div>

      {/* Project info */}
      <div className="flex-1 text-center md:text-left max-w-lg px-2 sm:px-0">
        <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-muted mb-1 sm:mb-2">
          Project {String(index + 1).padStart(2, "0")} — {project.theme}
        </div>
        <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold mb-2 sm:mb-3">
          {project.name}
        </h3>
        <p className="text-foreground/70 text-xs sm:text-sm md:text-base leading-relaxed mb-3 sm:mb-4">
          {project.summary}
        </p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center md:justify-start mb-3 sm:mb-4">
          {project.highlights.map((h) => (
            <Pill key={h} variant="accent">{h}</Pill>
          ))}
        </div>
        <div className="flex gap-2 sm:gap-3 justify-center md:justify-start">
          <button
            disabled
            className="px-3 sm:px-4 py-2 text-[10px] sm:text-xs font-mono border border-border/40 text-muted/50 rounded-sm cursor-not-allowed min-h-[36px]"
            aria-label={`View case study for ${project.name} (coming soon)`}
          >
            Case Study
          </button>
          <button
            disabled
            className="px-3 sm:px-4 py-2 text-[10px] sm:text-xs font-mono border border-border/40 text-muted/50 rounded-sm cursor-not-allowed min-h-[36px]"
            aria-label={`View GitHub for ${project.name} (coming soon)`}
          >
            GitHub
          </button>
        </div>
      </div>
    </div>
  );
}
