export type CategoryId =
  | "coffee"
  | "chocolate"
  | "banana"
  | "sneakers"
  | "smartphone"
  | "tshirt"
  | "unknown";

export type NodeType =
  | "origin"
  | "processing"
  | "shipping"
  | "distribution"
  | "retail"
  | "consumer";

export type SupplyChainNode = {
  id: string;
  label: string;
  type: NodeType;
  /** Normalized map coordinates (viewBox 0–1000 × 0–500) */
  x: number;
  y: number;
};

export type TimelineStep = {
  title: string;
  detail: string;
};

export type CategoryContent = {
  id: Exclude<CategoryId, "unknown">;
  title: string;
  summary: string;
  timeline: TimelineStep[];
  mapNodes: SupplyChainNode[];
  likelyOrigins: string[];
  dependencies: string[];
  fragilityPoints: string[];
  calgaryEndpoint: {
    title: string;
    description: string;
  };
};

export type ClassificationResult = {
  category: CategoryId;
  confidence: number;
  /** Optional short model blurb; mock may omit */
  summary?: string;
};

export type ScanPhase =
  | "idle"
  | "capturing"
  | "classifying"
  | "awaiting_category"
  | "result";
