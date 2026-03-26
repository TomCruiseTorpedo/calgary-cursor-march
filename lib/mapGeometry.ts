/**
 * SVG quadratic curve between two map points for illustrative routes.
 * Coordinates match viewBox 0–1000 × 0–500.
 */
export function curvedRoutePath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  bendFactor = 0.22,
): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * len * bendFactor;
  const cy = my + ny * len * bendFactor;
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}
