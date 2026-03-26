"use client";

type Props = {
  likelyOrigins: string[];
  dependencies: string[];
  fragilityPoints: string[];
  calgaryTitle: string;
  calgaryDescription: string;
};

export function InsightCards({
  likelyOrigins,
  dependencies,
  fragilityPoints,
  calgaryTitle,
  calgaryDescription,
}: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <section className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 shadow-lg backdrop-blur-sm">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
          Likely origin regions
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-zinc-200">
          {likelyOrigins.map((o) => (
            <li key={o} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 shadow-lg backdrop-blur-sm">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
          Common dependencies
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-zinc-200">
          {dependencies.map((d) => (
            <li key={d} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 shadow-lg backdrop-blur-sm md:col-span-2">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
          Fragility points
        </h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {fragilityPoints.map((f) => (
            <li
              key={f}
              className="flex gap-2 rounded-xl border border-rose-500/15 bg-rose-500/5 px-3 py-2 text-sm text-rose-100/90"
            >
              <span className="mt-0.5 text-rose-300" aria-hidden>
                !
              </span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 shadow-lg shadow-emerald-900/20 md:col-span-2">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-200">
          Calgary-local endpoint
        </h3>
        <p className="mt-1 text-base font-semibold text-emerald-50">{calgaryTitle}</p>
        <p className="mt-2 text-sm leading-relaxed text-emerald-100/85">
          {calgaryDescription}
        </p>
      </section>
    </div>
  );
}
