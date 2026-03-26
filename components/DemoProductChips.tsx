"use client";

import type { CategoryId } from "@/lib/types";
import { SUPPORTED_CATEGORY_IDS } from "@/lib/categories";

const LABELS: Record<Exclude<CategoryId, "unknown">, string> = {
  coffee: "Coffee",
  chocolate: "Chocolate",
  banana: "Banana",
  sneakers: "Sneakers",
  smartphone: "Smartphone",
  tshirt: "T-shirt",
};

type Props = {
  onSelect: (id: Exclude<CategoryId, "unknown">) => void;
  disabled?: boolean;
};

export function DemoProductChips({ onSelect, disabled }: Props) {
  return (
    <div className="flex flex-wrap gap-2" role="list">
      {SUPPORTED_CATEGORY_IDS.map((id) => (
        <button
          key={id}
          type="button"
          role="listitem"
          disabled={disabled}
          onClick={() => onSelect(id)}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-200 shadow-sm transition hover:border-emerald-500/40 hover:bg-emerald-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 disabled:opacity-50"
        >
          {LABELS[id]}
        </button>
      ))}
    </div>
  );
}
