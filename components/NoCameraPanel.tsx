"use client";

import { useCallback, useRef, type ChangeEvent } from "react";
import type { CategoryId } from "@/lib/types";
import { DemoProductChips } from "./DemoProductChips";

type Props = {
  message: string;
  onSelectChip: (id: Exclude<CategoryId, "unknown">) => void;
  onUpload: (dataUrl: string) => void;
};

export function NoCameraPanel({ message, onSelectChip, onUpload }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const onFile = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        if (typeof result === "string") onUpload(result);
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    },
    [onUpload],
  );

  return (
    <div
      className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6 shadow-xl backdrop-blur-sm"
      role="region"
      aria-label="Camera unavailable"
    >
      <p className="text-sm leading-relaxed text-zinc-300">{message}</p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-zinc-500">
        Pick a demo product
      </p>
      <div className="mt-2">
        <DemoProductChips onSelect={onSelectChip} />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          Upload a photo instead
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onFile}
        />
        <span className="text-xs text-zinc-500">
          Uploads use the same demo classifier as the camera.
        </span>
      </div>
    </div>
  );
}
