Build a polished MVP web app called "Behind the Barcode" using Next.js, TypeScript, and Tailwind.

Goal:
Use the laptop webcam to loosely scan an everyday object, infer its likely product category, and reveal the hidden global supply chain behind it, ending at the consumer in Calgary.

This is a buildathon prototype. Prioritize demo quality, clean visuals, and reliability over perfect technical accuracy.

Core user flow:

1. User opens the app and sees a live webcam preview
2. User clicks "Scan Object"
3. App captures a frame from the webcam
4. App classifies the object into one of these supported categories:
   - coffee
   - chocolate
   - banana
   - sneakers
   - smartphone
   - tshirt
   - unknown
5. If classification is unknown, show a fallback category picker and demo product chips
6. Show a polished result view containing:
   - detected product/category title
   - confidence badge
   - short summary
   - supply chain journey timeline
   - map with key nodes and route arcs
   - likely origin regions
   - key dependencies
   - fragility points
   - Calgary-local endpoint such as a cafe, store, or consumer

Implementation requirements:

- Use a single-page app structure
- Use browser webcam APIs for laptop camera support
- Capture a still frame from the webcam
- Keep the classification layer pluggable:
  - start with a mock classifier or simple demo logic
  - structure it so a vision model can be swapped in later
- Do not depend on barcode scanning or exact SKU lookup
- Use a local category dataset in code for supply chain content
- Keep the map illustrative, not geographically exact

Map requirements:

- Use a static SVG world map or stylized map background
- Plot 2 to 5 key nodes for each product
- Draw curved route lines between nodes
- Always terminate the journey in Calgary
- Differentiate node types visually: origin, processing, shipping, distribution, retail, consumer

Required categories:

- coffee
- chocolate
- banana
- sneakers
- smartphone
- tshirt

Design direction:

- polished, modern, demo-friendly
- dark or muted theme
- rounded cards
- soft shadows
- subtle motion if helpful
- visually emphasize the "hidden systems" story

Code organization:

- components/CameraScanner.tsx
- components/ResultPanel.tsx
- components/SupplyChainTimeline.tsx
- components/SupplyChainMap.tsx
- components/InsightCards.tsx
- components/CategoryFallback.tsx
- components/DemoProductChips.tsx
- lib/types.ts
- lib/categories.ts
- lib/classifier.ts

Behavior requirements:

- Never let the user get stuck
- If webcam permission fails, offer demo product chips and optional upload fallback
- If classification fails, show category picker
- If scan succeeds, show results immediately
- Add a "Scan Another Object" button to reset the flow

Content requirements:

- Use language like "likely supply chain", "typical journey", and "common dependencies"
- Do not imply exact verified provenance
- Every category should have a believable global chain ending in Calgary

Please generate all initial files and implement a polished MVP, not just a scaffold.
