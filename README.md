# Behind the Barcode

Buildathon MVP: point your laptop camera at an everyday object, get a **likely product category** (demo classifier), and see an **illustrative global supply chain** that ends in **Calgary**. Copy uses hedged language (“likely,” “typical”) — not verified provenance.

## Stack

- **Next.js 16** (App Router) + **TypeScript** + **Tailwind CSS v4**

## Quick start

```bash
npm install
npm run dev
```

Open **http://127.0.0.1:3000** (dev server binds to loopback; use this if `localhost` misbehaves).

If port 3000 is stuck, stop the old process (`lsof -i :3000` then `kill <PID>`) and run `npm run dev` again.

## Usage (demo flow)

1. Allow camera → **Scan object** (captures a frame).
2. Or use **demo product chips** / **upload a photo** if the camera is unavailable.
3. If classification is uncertain, **pick a category** from the fallback UI.
4. Review timeline, map, and insight cards → **Scan another object** to reset.

The classifier is **pluggable** (`lib/classifier.ts`); swap `mockClassifier` for a vision API when ready.

## Production build

```bash
npm run build
npm start
```

## Project layout

| Path | Purpose |
|------|---------|
| `app/page.tsx` | Single-page scan flow |
| `components/CameraScanner.tsx` | Webcam + capture + upload |
| `components/ResultPanel.tsx` | Results shell + “Scan another” |
| `components/SupplyChainMap.tsx` | SVG map + routes |
| `lib/categories.ts` | Per-category copy and map nodes |
| `lib/classifier.ts` | Classification interface + mock |
| `steering.md` | Original build spec |

## License

See [LICENSE](LICENSE) in the repository.
