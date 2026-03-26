"use client";

import { useCallback, useState } from "react";
import type { CategoryId, ClassificationResult, ScanPhase } from "./types";
import { classifyImage } from "./classifier";

export function useScanFlow() {
  const [phase, setPhase] = useState<ScanPhase>("idle");
  const [webcamError, setWebcamError] = useState<string | null>(null);
  const [classification, setClassification] = useState<ClassificationResult | null>(
    null,
  );
  const [resolvedCategory, setResolvedCategory] = useState<CategoryId | null>(
    null,
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const resetFlow = useCallback(() => {
    setPhase("idle");
    setClassification(null);
    setResolvedCategory(null);
    setPreviewUrl(null);
    setWebcamError(null);
  }, []);

  const runClassification = useCallback(async (dataUrl: string) => {
    setPreviewUrl(dataUrl);
    setPhase("classifying");
    try {
      const result = await classifyImage(dataUrl);
      setClassification(result);
      if (result.category === "unknown") {
        setPhase("awaiting_category");
        setResolvedCategory(null);
      } else {
        setResolvedCategory(result.category);
        setPhase("result");
      }
    } catch {
      setClassification({
        category: "unknown",
        confidence: 0,
        summary: "Classification failed — pick a category to continue the demo.",
      });
      setPhase("awaiting_category");
      setResolvedCategory(null);
    }
  }, []);

  const pickCategory = useCallback((id: Exclude<CategoryId, "unknown">) => {
    setResolvedCategory(id);
    setClassification((prev) => ({
      category: id,
      confidence: prev?.category === "unknown" ? 0.74 : 0.82,
      summary:
        prev?.category === "unknown"
          ? "You chose a category after an uncertain read — the story below is a typical, illustrative chain."
          : "Demo category selected — illustrative supply chain below.",
    }));
    setPhase("result");
  }, []);

  /** Go back to scan/upload after an uncertain read (unknown) without picking a category */
  const retryScan = useCallback(() => {
    setPhase("idle");
    setClassification(null);
    setResolvedCategory(null);
    setPreviewUrl(null);
  }, []);

  return {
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
  };
}
