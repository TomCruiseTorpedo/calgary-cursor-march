"use client";

import type { CategoryId } from "@/lib/types";
import { DemoProductChips } from "./DemoProductChips";

type Props = {
  onSelectCategory: (id: Exclude<CategoryId, "unknown">) => void;
  message?: string;
};

export function CategoryFallback({ onSelectCategory, message }: Props) {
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
      <DemoProductChips onSelect={onSelectCategory} />
    </div>
  );
}
