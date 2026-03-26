"use client";

import type { CategoryId } from "@/lib/types";
import { DemoProductChips } from "./DemoProductChips";

type Props = {
  onSelectCategory: (id: Exclude<CategoryId, "unknown">) => void;
  /** Go back to camera / upload to capture another frame */
  onRetryScan?: () => void;
  message?: string;
};

export function CategoryFallback({
  onSelectCategory,
  onRetryScan,
  message,
}: Props) {
  return (
    <div
      className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-6 shadow-lg backdrop-blur-sm"
      role="region"
      aria-label="Pick a product category"
    >
      <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-amber-200/90">
        Match not confident
      </p>
      <p className="mb-4 text-sm leading-relaxed text-zinc-300">
        {message ??
          "We use a demo classifier — choose a likely category to explore a typical supply chain story."}
      </p>
      {onRetryScan ? (
        <div className="mb-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onRetryScan}
            className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-500/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            Try scanning again
          </button>
          <span className="self-center text-xs text-zinc-500">
            Or pick a category below
          </span>
        </div>
      ) : null}
      <DemoProductChips onSelect={onSelectCategory} />
    </div>
  );
}
