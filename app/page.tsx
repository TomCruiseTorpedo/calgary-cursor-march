"use client";

import { useCallback, useState } from "react";
import { CameraScanner } from "@/components/CameraScanner";
import { CategoryFallback } from "@/components/CategoryFallback";
import { NoCameraPanel } from "@/components/NoCameraPanel";
import { ResultPanel } from "@/components/ResultPanel";
import { getCategoryContent } from "@/lib/categories";
import { useScanFlow } from "@/lib/useScanFlow";

export default function Home() {
  const [resetKey, setResetKey] = useState(0);
  const {
    phase,
    webcamError,
    setWebcamError,
    classification,
    resolvedCategory,
    previewUrl,
    resetFlow,
    retryScan,
    runClassification,
    pickCategory,
  } = useScanFlow();

  const handleScanAnother = useCallback(() => {
    resetFlow();
    setResetKey((k) => k + 1);
  }, [resetFlow]);

  const handleRetryScan = useCallback(() => {
    retryScan();
    setResetKey((k) => k + 1);
  }, [retryScan]);

  const handleCapture = useCallback(
    (dataUrl: string) => {
      void runClassification(dataUrl);
    },
    [runClassification],
  );

  const handleStreamError = useCallback(
    (message: string) => {
      setWebcamError(message);
    },
    [setWebcamError],
  );

  const showResult =
    phase === "result" &&
    resolvedCategory !== null &&
    resolvedCategory !== "unknown";

  const content =
    showResult && resolvedCategory
      ? getCategoryContent(resolvedCategory)
      : null;

  const showIdleCamera = phase === "idle" && !webcamError;
  const showIdleNoCamera = phase === "idle" && webcamError;

  return (
    <div className="relative flex min-h-full flex-1 flex-col bg-[radial-gradient(ellipse_at_top,_#0f172a_0%,_#020617_55%,_#020617_100%)]">
      {phase === "classifying" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm"
          role="status"
          aria-live="polite"
        >
          <div className="rounded-2xl border border-white/10 bg-zinc-900/90 px-8 py-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-emerald-400 border-t-transparent" />
            <p className="text-sm font-semibold text-zinc-100">
              Reading the frame…
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Demo classifier — swap for a vision model later.
            </p>
          </div>
        </div>
      )}

      <header className="border-b border-white/5 bg-zinc-950/40 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400/90">
            Buildathon prototype
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Behind the Barcode
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Point your laptop camera at an everyday object. We infer a likely
            product category and sketch a{" "}
            <span className="text-zinc-200">typical global supply chain</span>{" "}
            that ends with you in Calgary — illustrative, not verified
            provenance.
          </p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6">
        {showResult && content ? (
          <ResultPanel
            content={content}
            classification={classification}
            onScanAnother={handleScanAnother}
          />
        ) : (
          <>
            {phase === "awaiting_category" && (
              <div className="space-y-6">
                {previewUrl ? (
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewUrl}
                      alt="Captured scan preview"
                      className="max-h-56 w-full object-cover object-center"
                    />
                  </div>
                ) : null}
                <CategoryFallback
                  message={classification?.summary}
                  onSelectCategory={pickCategory}
                  onRetryScan={handleRetryScan}
                />
              </div>
            )}

            {showIdleCamera && (
              <CameraScanner
                key={resetKey}
                resetToken={resetKey}
                onCapture={handleCapture}
                onStreamError={handleStreamError}
              />
            )}

            {showIdleNoCamera && (
              <NoCameraPanel
                message={
                  webcamError ??
                  "Camera unavailable — continue with a demo category or upload."
                }
                onSelectChip={pickCategory}
                onUpload={handleCapture}
              />
            )}
          </>
        )}
      </main>

      <footer className="mt-auto border-t border-white/5 py-6 text-center text-xs text-zinc-600">
        Likely supply chains are generic narratives for demo purposes — not exact
        tracking of your item.
      </footer>
    </div>
  );
}
