"use client";

import { useMemo } from "react";

interface TrophyWallProps {
  isVisible: boolean;
}

export default function TrophyWall({ isVisible }: TrophyWallProps) {
  // Pre-compute random dust particle values to avoid hydration mismatch
  const dustParticles = useMemo(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: 100 + ((i * 137.508) % 200),
      y: ((i * 97.31 + 23) % 200),
      r: 0.5 + ((i * 73.7 + 11) % 100) / 100,
      dur: 2 + ((i * 51.3 + 7) % 300) / 100,
      begin: 1.5 + ((i * 89.1 + 3) % 100) / 100,
    })),
  []);

  return (
    <div className="relative" aria-hidden="true">
      {/* Wall texture - stone grid pattern */}
      <svg viewBox="0 0 400 200" className="w-full h-auto max-w-3xl mx-auto" aria-hidden="true">
        {/* Stone wall blocks */}
        {[
          { x: 0, y: 0, w: 80, h: 40 },
          { x: 85, y: 0, w: 120, h: 40 },
          { x: 210, y: 0, w: 90, h: 40 },
          { x: 305, y: 0, w: 95, h: 40 },
          { x: 0, y: 45, w: 100, h: 35 },
          { x: 105, y: 45, w: 80, h: 35 },
          { x: 190, y: 45, w: 110, h: 35 },
          { x: 305, y: 45, w: 95, h: 35 },
          { x: 0, y: 85, w: 90, h: 40 },
          { x: 95, y: 85, w: 110, h: 40 },
          { x: 210, y: 85, w: 85, h: 40 },
          { x: 300, y: 85, w: 100, h: 40 },
          { x: 0, y: 130, w: 120, h: 35 },
          { x: 125, y: 130, w: 80, h: 35 },
          { x: 210, y: 130, w: 100, h: 35 },
          { x: 315, y: 130, w: 85, h: 35 },
          { x: 0, y: 170, w: 95, h: 30 },
          { x: 100, y: 170, w: 110, h: 30 },
          { x: 215, y: 170, w: 90, h: 30 },
          { x: 310, y: 170, w: 90, h: 30 },
        ].map((block, i) => (
          <rect
            key={i}
            x={block.x}
            y={block.y}
            width={block.w}
            height={block.h}
            fill="none"
            stroke="var(--border)"
            strokeWidth="0.8"
            opacity={isVisible ? 0.5 : 0}
            rx="1"
            style={{ transition: `opacity 1s ease-out ${i * 0.03}s` }}
          />
        ))}

        {/* Trophy outlines */}
        {/* Trophy 1 - Main winner */}
        <g
          transform="translate(160, 20)"
          opacity={isVisible ? 1 : 0}
          style={{ transition: "opacity 1s ease-out 0.8s" }}
        >
          {/* Cup body */}
          <path
            d="M-15,0 L-18,-25 L18,-25 L15,0 Z"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1.5"
            strokeDasharray="100"
            strokeDashoffset={isVisible ? 0 : 100}
            style={{ transition: "stroke-dashoffset 1.5s ease-out 1s" }}
          />
          {/* Handles */}
          <path
            d="M-18,-20 Q-28,-15 -18,-5 M18,-20 Q28,-15 18,-5"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1"
            strokeDasharray="40"
            strokeDashoffset={isVisible ? 0 : 40}
            style={{ transition: "stroke-dashoffset 1s ease-out 1.2s" }}
          />
          {/* Base */}
          <line x1="-10" y1="0" x2="10" y2="0" stroke="var(--gold)" strokeWidth="1.5"
            strokeDasharray="20" strokeDashoffset={isVisible ? 0 : 20}
            style={{ transition: "stroke-dashoffset 0.5s ease-out 1.4s" }} />
          <line x1="-12" y1="5" x2="12" y2="5" stroke="var(--gold)" strokeWidth="1"
            strokeDasharray="24" strokeDashoffset={isVisible ? 0 : 24}
            style={{ transition: "stroke-dashoffset 0.5s ease-out 1.5s" }} />
          {/* Star */}
          <text x="0" y="-10" textAnchor="middle" fill="var(--gold)" fontSize="8" opacity={isVisible ? 1 : 0}
            style={{ transition: "opacity 0.5s ease-out 1.6s" }}>★</text>
        </g>

        {/* Trophy 2 */}
        <g
          transform="translate(80, 100)"
          opacity={isVisible ? 1 : 0}
          style={{ transition: "opacity 1s ease-out 1.2s" }}
        >
          <path
            d="M-10,0 L-12,-18 L12,-18 L10,0 Z"
            fill="none" stroke="var(--accent)" strokeWidth="1"
            strokeDasharray="60" strokeDashoffset={isVisible ? 0 : 60}
            style={{ transition: "stroke-dashoffset 1.2s ease-out 1.4s" }}
          />
          <line x1="-8" y1="0" x2="8" y2="0" stroke="var(--accent)" strokeWidth="1" />
        </g>

        {/* Trophy 3 */}
        <g
          transform="translate(280, 55)"
          opacity={isVisible ? 1 : 0}
          style={{ transition: "opacity 1s ease-out 1.5s" }}
        >
          <circle cx="0" cy="-12" r="12" fill="none" stroke="var(--accent)" strokeWidth="1"
            strokeDasharray="76" strokeDashoffset={isVisible ? 0 : 76}
            style={{ transition: "stroke-dashoffset 1.2s ease-out 1.7s" }} />
          <text x="0" y="-9" textAnchor="middle" fill="var(--accent)" fontSize="7">⚡</text>
          <line x1="-6" y1="2" x2="6" y2="2" stroke="var(--accent)" strokeWidth="1" />
        </g>

        {/* Carved dust particles */}
        {isVisible && dustParticles.map((p) => (
          <circle
            key={`dust-${p.id}`}
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill="var(--border)"
            opacity={0.3}
          >
            <animate
              attributeName="cy"
              values={`${p.y};${p.y + 30}`}
              dur={`${p.dur}s`}
              begin={`${p.begin}s`}
              fill="freeze"
            />
            <animate
              attributeName="opacity"
              values="0.3;0"
              dur={`${p.dur}s`}
              begin={`${p.begin}s`}
              fill="freeze"
            />
          </circle>
        ))}

        {/* Gold light sweep across winner trophy */}
        {isVisible && (
          <rect x="-50" y="0" width="30" height="200" fill="url(#goldSweep)" opacity="0.15">
            <animate
              attributeName="x"
              values="-50;450"
              dur="3s"
              begin="2s"
              fill="freeze"
            />
          </rect>
        )}
        <defs>
          <linearGradient id="goldSweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="var(--gold)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
