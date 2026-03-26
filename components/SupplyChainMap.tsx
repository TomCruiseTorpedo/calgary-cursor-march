"use client";

import { useId } from "react";
import type { NodeType, SupplyChainNode } from "@/lib/types";
import { curvedRoutePath } from "@/lib/mapGeometry";

type Props = {
  nodes: SupplyChainNode[];
};

const NODE_STYLES: Record<
  NodeType,
  { fill: string; stroke: string; glow: string }
> = {
  origin: {
    fill: "#064e3b",
    stroke: "#34d399",
    glow: "rgba(52,211,153,0.35)",
  },
  processing: {
    fill: "#713f12",
    stroke: "#fbbf24",
    glow: "rgba(251,191,36,0.35)",
  },
  shipping: {
    fill: "#0c4a6e",
    stroke: "#38bdf8",
    glow: "rgba(56,189,248,0.35)",
  },
  distribution: {
    fill: "#4c1d95",
    stroke: "#c4b5fd",
    glow: "rgba(196,181,253,0.35)",
  },
  retail: {
    fill: "#831843",
    stroke: "#fb7185",
    glow: "rgba(251,113,133,0.35)",
  },
  consumer: {
    fill: "#7c2d12",
    stroke: "#fdba74",
    glow: "rgba(253,186,116,0.45)",
  },
};

function WorldSilhouette({ landGradientId }: { landGradientId: string }) {
  return (
    <g opacity={0.55} aria-hidden>
      <path
        fill={`url(#${landGradientId})`}
        d="M120 120 Q180 80 260 100 Q320 90 380 130 Q400 200 360 260 Q300 300 220 280 Q140 260 100 200 Q90 150 120 120Z"
      />
      <path
        fill={`url(#${landGradientId})`}
        d="M420 100 Q520 70 620 110 Q700 140 720 220 Q680 300 600 320 Q500 310 440 250 Q400 180 420 100Z"
      />
      <path
        fill={`url(#${landGradientId})`}
        d="M200 300 Q260 280 340 300 Q400 330 420 400 Q380 450 300 440 Q220 420 180 360 Q170 320 200 300Z"
      />
      <path
        fill={`url(#${landGradientId})`}
        d="M500 320 Q580 300 660 340 Q720 380 740 440 Q700 480 620 470 Q540 460 500 400 Q480 360 500 320Z"
      />
      <path
        fill={`url(#${landGradientId})`}
        d="M760 180 Q820 160 880 200 Q920 240 900 300 Q860 340 800 320 Q760 280 760 220 Q750 200 760 180Z"
      />
    </g>
  );
}

export function SupplyChainMap({ nodes }: Props) {
  const ordered = nodes;
  const reactId = useId().replace(/:/g, "");
  const oceanId = `ocean-${reactId}`;
  const routeGradId = `route-${reactId}`;
  const landId = `land-${reactId}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-xl ring-1 ring-white/5">
      <div className="border-b border-white/5 px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Illustrative map
        </p>
        <p className="text-sm text-zinc-300">
          Typical journey nodes — not an exact geographic trace. Routes arc toward Calgary.
        </p>
      </div>
      {/* Fixed aspect ratio so the SVG never collapses to 0 height in flex layouts */}
      <div
        className="relative w-full bg-zinc-950"
        style={{ aspectRatio: "1000 / 500" }}
      >
        <svg
          viewBox="0 0 1000 500"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid meet"
          className="block"
          overflow="visible"
          role="img"
          aria-label="Stylized world map with supply chain nodes and curved routes"
        >
          <defs>
            <radialGradient id={oceanId} cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>
            <linearGradient id={routeGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#34d399" stopOpacity={0.35} />
              <stop offset="50%" stopColor="#a78bfa" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#fb923c" stopOpacity={1} />
            </linearGradient>
            <linearGradient id={landId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <rect width="1000" height="500" fill={`url(#${oceanId})`} />
          <WorldSilhouette landGradientId={landId} />

          {ordered.slice(0, -1).map((n, i) => {
            const next = ordered[i + 1];
            if (!next) return null;
            const d = curvedRoutePath(n.x, n.y, next.x, next.y);
            return (
              <path
                key={`${n.id}-${next.id}`}
                d={d}
                fill="none"
                stroke={`url(#${routeGradId})`}
                strokeWidth={2.5}
                strokeLinecap="round"
                opacity={0.95}
              />
            );
          })}

          {ordered.map((n) => {
            const st = NODE_STYLES[n.type];
            const label =
              n.label.length > 36 ? `${n.label.slice(0, 34)}…` : n.label;
            return (
              <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
                {/* Soft halo without SVG filters (filters can fail to paint in some WebKit builds) */}
                <circle r={16} fill={st.glow} opacity={0.85} />
                <circle
                  r={9}
                  fill={st.fill}
                  stroke={st.stroke}
                  strokeWidth={2}
                />
                <text
                  y={-20}
                  textAnchor="middle"
                  fill="#f4f4f5"
                  fontSize={10}
                  fontWeight={600}
                  fontFamily="ui-sans-serif, system-ui, sans-serif"
                >
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
