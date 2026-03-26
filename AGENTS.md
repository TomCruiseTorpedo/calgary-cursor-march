<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Learned User Preferences

- When implementing work from an attached plan, do not edit the plan file; implement against it only.
- When object recognition is uncertain, provide an explicit way to retry scanning before forcing a manual category pick.

## Learned Workspace Facts

- For local Next.js dev in this repo, prefer `next dev --hostname 127.0.0.1` with an explicit port so the dev server does not rely on enumerating all network interfaces (which can throw or misbehave on some macOS setups); if the browser hangs on port 3000, check for a stale process still bound to that port.
- Open the app at `http://127.0.0.1:<port>` when diagnosing load issues; `localhost` resolution can differ.
- For `SupplyChainMap` and similar SVG maps: wrap the SVG in a container with real height (e.g. aspect-ratio and/or min-height) so flex layouts do not collapse the SVG to zero height; size the SVG to fill the box (`width`/`height` 100%, `preserveAspectRatio`).
- For SVG text labels, prefer explicit attributes (`fill`, `fontSize`, `fontFamily`) instead of Tailwind classes on `<text>`, which often do not apply reliably.
- For curved route paths on the map, prefer solid strokes over gradient strokes on thin paths; default gradient units make strokes on narrow paths effectively invisible or broken in some browsers.
- For Chrome and `getUserMedia`, start the camera from a clear user gesture (e.g. a “Start camera” click), not only from mount effects; React Strict Mode double-mount can also interfere with auto-start streams in development.
