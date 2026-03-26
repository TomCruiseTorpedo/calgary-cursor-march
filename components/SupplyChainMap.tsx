"use client";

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

/** Solid stroke — gradient strokes often fail on thin paths (objectBoundingBox). */
const ROUTE_COLORS = ["#34d399", "#818cf8", "#fb923c", "#f472b6", "#38bdf8"];

function WorldSilhouette() {
  const land = "#334155";
  return (
    <g opacity={0.65} aria-hidden>
      <path
        fill={land}
        d="M120 120 Q180 80 260 100 Q320 90 380 130 Q400 200 360 260 Q300 300 220 280 Q140 260 100 200 Q90 150 120 120Z"
      />
      <path
        fill={land}
        d="M420 100 Q520 70 620 110 Q700 140 720 220 Q680 300 600 320 Q500 310 440 250 Q400 180 420 100Z"
      />
      <path
        fill={land}
        d="M200 300 Q260 280 340 300 Q400 330 420 400 Q380 450 300 440 Q220 420 180 360 Q170 320 200 300Z"
      />
      <path
        fill={land}
        d="M500 320 Q580 300 660 340 Q720 380 740 440 Q700 480 620 470 Q540 460 500 400 Q480 360 500 320Z"
      />
      <path
        fill={land}
        d="M760 180 Q820 160 880 200 Q920 240 900 300 Q860 340 800 320 Q760 280 760 220 Q750 200 760 180Z"
      />
    </g>
  );
}

export function SupplyChainMap({ nodes }: Props) {
  const ordered = nodes;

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
      {/* Explicit min-height + aspect so layout never collapses; SVG uses fixed coordinate system */}
      <div className="relative min-h-[260px] w-full bg-[#0b1220] sm:min-h-[300px]">
        <svg
          viewBox="0 0 1000 500"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 block h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Stylized world map with supply chain nodes and curved routes"
        >
          <title>Illustrative supply chain map</title>
          <rect width="1000" height="500" fill="#0f172a" />
          <WorldSilhouette />

          {ordered.slice(0, -1).map((n, i) => {
            const next = ordered[i + 1];
            if (!next) return null;
            const d = curvedRoutePath(n.x, n.y, next.x, next.y);
            const stroke = ROUTE_COLORS[i % ROUTE_COLORS.length];
            return (
              <path
                key={`${n.id}-${next.id}`}
                d={d}
                fill="none"
                stroke={stroke}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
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
                <circle r={16} fill={st.glow} opacity={0.85} />
                <circle
                  r={9}
                  fill={st.fill}
                  stroke={st.stroke}
                  strokeWidth={2}
                />
                <text
                  y={-22}
                  textAnchor="middle"
                  fill="#f4f4f5"
                  fontSize={11}
                  fontFamily="system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
                  style={{ fontWeight: 600 }}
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
