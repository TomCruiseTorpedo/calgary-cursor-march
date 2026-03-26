"use client";

import type { CategoryContent, ClassificationResult } from "@/lib/types";
import { InsightCards } from "./InsightCards";
import { SupplyChainMap } from "./SupplyChainMap";
import { SupplyChainTimeline } from "./SupplyChainTimeline";

type Props = {
  content: CategoryContent;
  classification: ClassificationResult | null;
  onScanAnother: () => void;
};

function confidenceLabel(c: number): string {
  if (c >= 0.85) return "High (demo)";
  if (c >= 0.65) return "Medium (demo)";
  return "Low (demo)";
}

export function ResultPanel({ content, classification, onScanAnother }: Props) {
  const conf = classification?.confidence ?? 0.7;
  const summary =
    classification?.summary ??
    "Typical supply chain narrative for this category — illustrative, not verified for your specific item.";

  return (
    <div className="space-y-8 opacity-100 transition-opacity duration-500">
      <header className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-6 shadow-xl backdrop-blur-md md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Likely product category
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-50 md:text-3xl">
            {content.title}
          </h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-zinc-400">
            {content.summary}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-200">
            Confidence: {confidenceLabel(conf)}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
            Score {(conf * 100).toFixed(0)}% (mock)
          </span>
        </div>
      </header>

      <section className="rounded-2xl border border-white/10 bg-zinc-950/40 p-6 shadow-lg">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Demo read on your scan
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">{summary}</p>
      </section>

      <section>
        <h3 className="mb-4 text-lg font-semibold text-zinc-100">
          Likely supply chain timeline
        </h3>
        <SupplyChainTimeline steps={content.timeline} />
      </section>

      <section>
        <h3 className="mb-4 text-lg font-semibold text-zinc-100">
          Typical journey (illustrative map)
        </h3>
        <SupplyChainMap nodes={content.mapNodes} />
      </section>

      <section>
        <h3 className="mb-4 text-lg font-semibold text-zinc-100">
          Systems behind the shelf
        </h3>
        <InsightCards
          likelyOrigins={content.likelyOrigins}
          dependencies={content.dependencies}
          fragilityPoints={content.fragilityPoints}
          calgaryTitle={content.calgaryEndpoint.title}
          calgaryDescription={content.calgaryEndpoint.description}
        />
      </section>

      <div className="flex justify-center pb-2">
        <button
          type="button"
          onClick={onScanAnother}
          className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 shadow-lg transition hover:border-emerald-500/40 hover:bg-emerald-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          Scan another object
        </button>
      </div>
    </div>
  );
}
