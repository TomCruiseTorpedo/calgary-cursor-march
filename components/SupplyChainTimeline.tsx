"use client";

import type { TimelineStep } from "@/lib/types";

type Props = {
  steps: TimelineStep[];
};

export function SupplyChainTimeline({ steps }: Props) {
  return (
    <ol className="relative space-y-0 border-l border-white/10 pl-6">
      {steps.map((step, i) => (
        <li key={step.title} className="relative pb-8 last:pb-0">
          <span
            className="absolute -left-[9px] top-1.5 h-3 w-3 rounded-full border-2 border-emerald-400/80 bg-zinc-950 shadow-[0_0_12px_rgba(52,211,153,0.45)]"
            aria-hidden
          />
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300/90">
            Step {i + 1}
          </p>
          <h3 className="mt-1 text-base font-semibold text-zinc-100">{step.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-zinc-400">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}
