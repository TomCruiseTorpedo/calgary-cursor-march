import type { CategoryId, ClassificationResult } from "./types";

export type ClassifierFn = (
  imageDataUrl: string,
) => Promise<ClassificationResult>;

const KNOWN: Exclude<CategoryId, "unknown">[] = [
  "coffee",
  "chocolate",
  "banana",
  "sneakers",
  "smartphone",
  "tshirt",
];

/** Deterministic hash from image payload for repeatable demos */
function hashDataUrl(dataUrl: string): number {
  const slice = dataUrl.slice(Math.max(0, dataUrl.length - 400));
  let h = 2166136261;
  for (let i = 0; i < slice.length; i++) {
    h ^= slice.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Pluggable mock classifier. Swap this function for a vision API later.
 * ~10% of inputs resolve to `unknown` so the fallback UI can be exercised.
 */
export const mockClassifier: ClassifierFn = async (imageDataUrl) => {
  await new Promise((r) => setTimeout(r, 420));
  const h = hashDataUrl(imageDataUrl);
  if (h % 10 === 0) {
    return {
      category: "unknown",
      confidence: 0.18 + (h % 12) / 100,
      summary:
        "We could not confidently match this object to a demo category from the image alone.",
    };
  }
  const cat = KNOWN[h % KNOWN.length];
  const confidence = 0.62 + (h % 33) / 100;
  return {
    category: cat,
    confidence,
    summary: `Likely resembles a typical ${labelFor(cat)} based on coarse visual cues (demo heuristic).`,
  };
};

function labelFor(c: Exclude<CategoryId, "unknown">): string {
  const labels: Record<typeof c, string> = {
    coffee: "coffee or mug context",
    chocolate: "chocolate bar or treat",
    banana: "banana or fresh produce",
    sneakers: "sneaker or athletic shoe",
    smartphone: "phone-like handheld device",
    tshirt: "t-shirt or apparel",
  };
  return labels[c];
}

/** Active classifier — replace assignment to integrate a vision model */
export let classifyImage: ClassifierFn = mockClassifier;

export function setClassifier(fn: ClassifierFn): void {
  classifyImage = fn;
}
