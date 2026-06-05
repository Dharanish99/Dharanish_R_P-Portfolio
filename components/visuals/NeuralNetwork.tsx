"use client";

import { useState, useCallback, useMemo } from "react";
import {
  neuralLayers,
  generateConnections,
  defaultActivePath,
  getLayerForNode,
  isConnectionOnPath,
  type NeuralNode,
  type NeuralConnection,
} from "@/lib/constants/neuralArchitecture";
import { cn } from "@/lib/utils/cn";

/* ─── Layout constants ─── */
const LAYER_X = [12, 37, 63, 88];
const SVG_W = 1000;
const SVG_H = 600;
const NODE_R = 20;

function layerNodeY(nodeCount: number, index: number): number {
  const usable = SVG_H * 0.65;
  const top = SVG_H * 0.12;
  if (nodeCount === 1) return SVG_H * 0.45;
  const gap = usable / (nodeCount - 1);
  return top + index * gap;
}

function layerX(layerIndex: number): number {
  return (LAYER_X[layerIndex] / 100) * SVG_W;
}

/* ─── Helper: split label into lines for SVG tspan ─── */
function splitLabel(label: string, maxLen = 14): string[] {
  if (label.length <= maxLen) return [label];
  const words = label.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if (current && current.length + w.length + 1 > maxLen) {
      lines.push(current);
      current = w;
    } else {
      current = current ? `${current} ${w}` : w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/* ─── Edge helpers ─── */
function getConnectedNodeIds(nodeId: string, edges: NeuralConnection[]): Set<string> {
  const ids = new Set<string>();
  ids.add(nodeId);
  for (const e of edges) {
    if (e.from === nodeId) ids.add(e.to);
    if (e.to === nodeId) ids.add(e.from);
  }
  return ids;
}

function isEdgeActive(edge: NeuralConnection, activeNodeId: string): boolean {
  return edge.from === activeNodeId || edge.to === activeNodeId;
}

function isDefaultPathEdge(edge: NeuralConnection): boolean {
  return isConnectionOnPath(edge, defaultActivePath);
}

/**
 * Returns the visual class of an edge:
 * - "active"       → connected to the hovered/focused node
 * - "default-path" → on the default highlight path (no node hovered)
 * - "inactive"     → all other edges
 */
function getEdgeClass(
  edge: NeuralConnection,
  hoveredNodeId: string | null
): "active" | "default-path" | "inactive" {
  if (hoveredNodeId && isEdgeActive(edge, hoveredNodeId)) return "active";
  if (!hoveredNodeId && isDefaultPathEdge(edge)) return "default-path";
  return "inactive";
}

/* ─── Types ─── */
interface NeuralNetworkProps {
  isVisible: boolean;
  isMobile: boolean;
}

interface NodePos {
  id: string;
  x: number;
  y: number;
  layerIdx: number;
}

/* ─── Component ─── */
export default function NeuralNetwork({ isVisible, isMobile }: NeuralNetworkProps) {
  // hoveredNodeId is null when nothing is hovered — shows default path
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  // selectedNodeId persists for info panel (defaults to rag-systems)
  const [selectedNodeId, setSelectedNodeId] = useState<string>("rag-systems");

  const connections = useMemo(() => generateConnections(), []);

  // The node driving line highlighting — hovered takes priority, else null (show default path)
  const activeHighlight = hoveredNodeId;

  // Build position map
  const nodePositions = useMemo<Map<string, NodePos>>(() => {
    const map = new Map<string, NodePos>();
    neuralLayers.forEach((layer, li) => {
      const x = layerX(li);
      layer.nodes.forEach((node, ni) => {
        const y = layerNodeY(layer.nodes.length, ni);
        map.set(node.id, { id: node.id, x, y, layerIdx: li });
      });
    });
    return map;
  }, []);

  // Info panel node — hovered node if set, else the selected/clicked node
  const infoPanelNodeId = hoveredNodeId ?? selectedNodeId;

  const infoPanelNode = useMemo<NeuralNode | undefined>(() => {
    for (const layer of neuralLayers) {
      const n = layer.nodes.find((n) => n.id === infoPanelNodeId);
      if (n) return n;
    }
    return undefined;
  }, [infoPanelNodeId]);

  const infoPanelLayer = useMemo(
    () => (infoPanelNodeId ? getLayerForNode(infoPanelNodeId) : undefined),
    [infoPanelNodeId]
  );

  // Connected node ids for the highlight
  const connectedIds = useMemo(() => {
    if (!activeHighlight) return null; // null means no hover — show default path
    return getConnectedNodeIds(activeHighlight, connections);
  }, [activeHighlight, connections]);

  const handleNodeEnter = useCallback((nodeId: string) => {
    setHoveredNodeId(nodeId);
  }, []);

  const handleNodeLeave = useCallback(() => {
    setHoveredNodeId(null);
  }, []);

  const handleNodeClick = useCallback((nodeId: string) => {
    setSelectedNodeId(nodeId);
  }, []);

  /* ─── Mobile Layout ─── */
  if (isMobile) {
    return (
      <div className="space-y-4">
        {neuralLayers.map((layer, li) => (
          <div key={layer.id}>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {layer.label}
              </span>
              <span className="flex-1 h-px bg-border/50" aria-hidden="true" />
            </div>

            <div className="flex flex-wrap gap-2">
              {layer.nodes.map((node) => {
                const isActive = node.id === selectedNodeId;
                const isOnPath = defaultActivePath.includes(node.id);
                const isConnected = selectedNodeId
                  ? getConnectedNodeIds(selectedNodeId, connections).has(node.id)
                  : false;

                return (
                  <button
                    key={node.id}
                    onClick={() => {
                      // Tap same node again → deselect to default
                      if (node.id === selectedNodeId) {
                        setSelectedNodeId("rag-systems");
                      } else {
                        setSelectedNodeId(node.id);
                      }
                    }}
                    className={cn(
                      "relative px-4 py-3 rounded-lg border text-sm font-medium min-h-[44px]",
                      "transition-all duration-300",
                      "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                      isActive
                        ? "border-accent bg-accent/15 text-accent shadow-md"
                        : isConnected
                          ? "border-accent/40 bg-accent/5 text-foreground"
                          : isOnPath
                            ? "border-accent/30 bg-accent/5 text-foreground"
                            : li === 0
                              ? "border-gold/40 bg-gold/5 text-foreground"
                              : li === 3
                                ? "border-accent/50 bg-accent/8 text-foreground"
                                : "border-border bg-surface/60 text-foreground hover:bg-surface"
                    )}
                    aria-label={`${node.label}: ${node.description}`}
                    aria-pressed={isActive}
                  >
                    {isOnPath && !isActive && (
                      <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent/60" aria-hidden="true" />
                    )}
                    {node.label}
                  </button>
                );
              })}
            </div>

            {li < neuralLayers.length - 1 && (
              <div className="flex justify-center py-1.5" aria-hidden="true">
                <div className="w-px h-5 bg-gradient-to-b from-border to-border/30" />
              </div>
            )}
          </div>
        ))}

        {infoPanelNode && (
          <MobileInfoPanel node={infoPanelNode} layer={infoPanelLayer} />
        )}
      </div>
    );
  }

  /* ─── Desktop Layout ─── */
  return (
    <div className="relative w-full">
      <div className="relative w-full" style={{ aspectRatio: `${SVG_W} / ${SVG_H}` }}>
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="w-full h-full"
          aria-hidden="true"
          style={{ pointerEvents: "none" }}
        >
          <defs>
            <filter id="nn-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <radialGradient id="node-input-grad" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--gold)" stopOpacity="0.06" />
            </radialGradient>
            <radialGradient id="node-hidden-grad" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.04" />
            </radialGradient>
            <radialGradient id="node-output-grad" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.08" />
            </radialGradient>
          </defs>

          {/* ── All connections — always rendered ── */}
          {connections.map((conn, i) => {
            const from = nodePositions.get(conn.from);
            const to = nodePositions.get(conn.to);
            if (!from || !to) return null;

            const edgeClass = getEdgeClass(conn, activeHighlight);

            const dx = (to.x - from.x) * 0.4;
            const pathD = `M${from.x},${from.y} C${from.x + dx},${from.y} ${to.x - dx},${to.y} ${to.x},${to.y}`;
            const pathLen = Math.sqrt((to.x - from.x) ** 2 + (to.y - from.y) ** 2) * 1.3;

            // Visual properties per edge class
            const stroke =
              edgeClass === "active"
                ? "var(--accent)"
                : edgeClass === "default-path"
                  ? "var(--accent)"
                  : "var(--border)";

            const strokeWidth =
              edgeClass === "active"
                ? 2.5
                : edgeClass === "default-path"
                  ? 1.75
                  : 1;

            const opacity =
              edgeClass === "active"
                ? 0.9
                : edgeClass === "default-path"
                  ? 0.4
                  : 0.12;

            return (
              <path
                key={`conn-${i}`}
                d={pathD}
                fill="none"
                stroke={stroke}
                strokeWidth={strokeWidth}
                opacity={isVisible ? opacity : 0}
                strokeDasharray={pathLen}
                strokeDashoffset={isVisible ? 0 : pathLen}
                filter={edgeClass === "active" ? "url(#nn-glow)" : undefined}
                style={{
                  transition: `stroke-dashoffset 1.8s ease-out ${0.3 + i * 0.012}s, opacity 0.24s ease-out, stroke 0.24s ease-out, stroke-width 0.24s ease-out`,
                }}
              />
            );
          })}

          {/* ── Pulse dot along default active path (only when no hover) ── */}
          {isVisible && !activeHighlight && (
            <ActivePulse nodePositions={nodePositions} />
          )}

          {/* ── Nodes ── */}
          {neuralLayers.map((layer, li) =>
            layer.nodes.map((node, ni) => {
              const pos = nodePositions.get(node.id)!;
              const isHovered = node.id === activeHighlight;
              const isOnDefaultPath = defaultActivePath.includes(node.id);

              // Determine node visual state
              let nodeState: "hovered" | "connected" | "default-path" | "inactive" = "inactive";
              if (isHovered) {
                nodeState = "hovered";
              } else if (activeHighlight && connectedIds?.has(node.id)) {
                nodeState = "connected";
              } else if (!activeHighlight && isOnDefaultPath) {
                nodeState = "default-path";
              }

              const fillId =
                li === 0
                  ? "url(#node-input-grad)"
                  : li === 3
                    ? "url(#node-output-grad)"
                    : "url(#node-hidden-grad)";

              const strokeColor =
                nodeState === "hovered" || nodeState === "connected"
                  ? "var(--accent)"
                  : nodeState === "default-path"
                    ? "var(--accent)"
                    : li === 0
                      ? "var(--gold)"
                      : li === 3
                        ? "var(--accent)"
                        : "var(--border)";

              const strokeW =
                nodeState === "hovered"
                  ? 2.5
                  : nodeState === "connected"
                    ? 2
                    : nodeState === "default-path"
                      ? 1.5
                      : 1;

              const nodeOpacity =
                nodeState === "hovered" || nodeState === "connected"
                  ? 1
                  : nodeState === "default-path"
                    ? 1
                    : activeHighlight
                      ? 0.45 // something is hovered, this node is unrelated
                      : 0.85; // nothing hovered, idle state

              const r = nodeState === "hovered" ? NODE_R + 3 : NODE_R;
              const labelLines = splitLabel(node.label);

              const filterStyle =
                nodeState === "hovered"
                  ? "drop-shadow(0 2px 8px rgba(79,111,82,0.35))"
                  : nodeState === "connected"
                    ? "drop-shadow(0 1px 5px rgba(79,111,82,0.2))"
                    : nodeState === "default-path"
                      ? "drop-shadow(0 1px 3px rgba(79,111,82,0.12))"
                      : "none";

              return (
                <g
                  key={node.id}
                  style={{
                    opacity: isVisible ? nodeOpacity : 0,
                    transition: activeHighlight
                      ? "opacity 0.24s ease-out"
                      : `opacity 0.6s ease ${0.5 + li * 0.3 + ni * 0.08}s`,
                  }}
                >
                  {/* Outer glow ring for hovered node */}
                  {nodeState === "hovered" && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={r + 6}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="1"
                      opacity="0.3"
                    >
                      <animate
                        attributeName="r"
                        values={`${r + 4};${r + 10};${r + 4}`}
                        dur="3s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.3;0.1;0.3"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}

                  {/* Node circle */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={r}
                    fill={fillId}
                    stroke={strokeColor}
                    strokeWidth={strokeW}
                    style={{
                      transition: "stroke-width 0.24s ease-out, stroke 0.24s ease-out",
                      cursor: "pointer",
                      filter: filterStyle,
                    }}
                  />

                  {/* Label below node */}
                  <text
                    x={pos.x}
                    y={pos.y + r + 14}
                    textAnchor="middle"
                    fill={
                      nodeState === "hovered"
                        ? "var(--accent)"
                        : nodeState === "connected"
                          ? "var(--foreground)"
                          : "var(--foreground)"
                    }
                    fontSize={10}
                    fontFamily="var(--font-mono)"
                    fontWeight={nodeState === "hovered" ? 600 : 500}
                    style={{
                      pointerEvents: "none",
                      transition: "fill 0.24s ease-out, font-weight 0.24s ease-out",
                    }}
                  >
                    {labelLines.map((line, lineIdx) => (
                      <tspan key={lineIdx} x={pos.x} dy={lineIdx === 0 ? 0 : 13}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })
          )}

          {/* ── Neuron annotation ── */}
          {isVisible && (() => {
            const ann = nodePositions.get("deep-learning");
            if (!ann) return null;
            const ax = ann.x + NODE_R + 10;
            const ay = ann.y - 8;
            return (
              <g opacity="0.45" style={{ transition: "opacity 1s ease 2.5s" }}>
                <line
                  x1={ann.x + NODE_R + 2}
                  y1={ann.y}
                  x2={ax + 6}
                  y2={ay}
                  stroke="var(--muted)"
                  strokeWidth="0.6"
                  strokeDasharray="2,2"
                />
                <text
                  x={ax + 10}
                  y={ay + 3}
                  textAnchor="start"
                  fill="var(--muted)"
                  fontSize="8.5"
                  fontFamily="var(--font-mono)"
                  fontStyle="italic"
                >
                  Neuron
                </text>
              </g>
            );
          })()}
        </svg>

        {/* ── Interactive overlay buttons ── */}
        {neuralLayers.map((layer) =>
          layer.nodes.map((node) => {
            const pos = nodePositions.get(node.id)!;
            const leftPct = (pos.x / SVG_W) * 100;
            const topPct = (pos.y / SVG_H) * 100;

            return (
              <button
                key={`btn-${node.id}`}
                className={cn(
                  "absolute rounded-full",
                  "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                  "cursor-pointer"
                )}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: "60px",
                  height: "60px",
                  transform: "translate(-50%, -50%)",
                  opacity: 0,
                }}
                onClick={() => handleNodeClick(node.id)}
                onMouseEnter={() => handleNodeEnter(node.id)}
                onMouseLeave={handleNodeLeave}
                onFocus={() => handleNodeEnter(node.id)}
                onBlur={handleNodeLeave}
                aria-label={`${node.label}: ${node.description}`}
                aria-pressed={node.id === infoPanelNodeId}
              />
            );
          })
        )}
      </div>

      {/* ── Layer labels ── */}
      <div
        className={cn(
          "flex justify-between items-start mt-2 px-2 transition-all duration-1000",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{ transitionDelay: "2s" }}
        aria-hidden="true"
      >
        {neuralLayers.map((layer) => (
          <div
            key={layer.id}
            className="flex flex-col items-center"
            style={{ width: "23%" }}
          >
            <div className="flex items-center gap-1 w-full">
              <span className="flex-1 h-px bg-border/40" />
              <span className="w-px h-2.5 bg-border/40" />
              <span className="w-px h-2.5 bg-border/40" />
              <span className="flex-1 h-px bg-border/40" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted mt-1 text-center">
              {layer.label}
            </span>
          </div>
        ))}
      </div>

      {/* ── Info panel ── */}
      <div
        className={cn(
          "mt-6 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        )}
        style={{ transitionDelay: "2.2s" }}
      >
        {infoPanelNode && <InfoPanel node={infoPanelNode} layer={infoPanelLayer} />}
      </div>
    </div>
  );
}

/* ─── Pulse Dot ─── */
function ActivePulse({
  nodePositions,
}: {
  nodePositions: Map<string, NodePos>;
}) {
  const pathParts: string[] = [];
  for (let i = 0; i < defaultActivePath.length - 1; i++) {
    const from = nodePositions.get(defaultActivePath[i]);
    const to = nodePositions.get(defaultActivePath[i + 1]);
    if (!from || !to) continue;
    const dx = (to.x - from.x) * 0.4;
    if (i === 0) {
      pathParts.push(`M${from.x},${from.y}`);
    }
    pathParts.push(`C${from.x + dx},${from.y} ${to.x - dx},${to.y} ${to.x},${to.y}`);
  }
  const fullPath = pathParts.join(" ");

  return (
    <circle r="3.5" fill="var(--accent)" opacity="0.7">
      <animateMotion dur="4s" repeatCount="indefinite" path={fullPath} />
      <animate attributeName="r" values="2.5;4.5;2.5" dur="4s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.8;0.35;0.8" dur="4s" repeatCount="indefinite" />
    </circle>
  );
}

/* ─── Info Panel (Desktop) ─── */
function InfoPanel({
  node,
  layer,
}: {
  node: NeuralNode;
  layer?: { id: string; label: string };
}) {
  return (
    <div
      className={cn(
        "max-w-xl mx-auto",
        "bg-background/90 backdrop-blur-sm border border-border",
        "rounded-lg px-6 py-5 shadow-sm",
        "transition-all duration-300"
      )}
      role="region"
      aria-live="polite"
      aria-label="Selected neuron details"
    >
      <div className="flex items-center gap-3 mb-2.5">
        <span
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{
            backgroundColor:
              layer?.id === "input" ? "var(--gold)" : "var(--accent)",
          }}
          aria-hidden="true"
        />
        <span className="font-display text-base font-semibold text-foreground">
          {node.label}
        </span>
        {layer && (
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted ml-auto">
            {layer.label}
          </span>
        )}
      </div>
      <p className="text-sm text-foreground/70 leading-relaxed mb-3">
        {node.description}
      </p>
      {node.tags && node.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {node.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-sm bg-surface/80 border border-border/60 font-mono text-[10px] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Info Panel (Mobile) ─── */
function MobileInfoPanel({
  node,
  layer,
}: {
  node: NeuralNode;
  layer?: { id: string; label: string };
}) {
  return (
    <div
      className={cn(
        "bg-background/90 backdrop-blur-sm border border-border",
        "rounded-lg px-4 py-4 shadow-sm"
      )}
      role="region"
      aria-live="polite"
      aria-label="Selected neuron details"
    >
      <div className="flex items-center gap-2 mb-2">
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{
            backgroundColor:
              layer?.id === "input" ? "var(--gold)" : "var(--accent)",
          }}
          aria-hidden="true"
        />
        <span className="font-display text-sm font-semibold">{node.label}</span>
        {layer && (
          <span className="font-mono text-[9px] uppercase tracking-wider text-muted ml-auto">
            {layer.label}
          </span>
        )}
      </div>
      <p className="text-xs text-foreground/70 leading-relaxed mb-2">
        {node.description}
      </p>
      {node.tags && node.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {node.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-sm bg-surface/80 border border-border/60 font-mono text-[9px] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
