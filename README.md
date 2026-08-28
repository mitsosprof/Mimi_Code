# Mimi Code

A real coding AI (Qwen2.5-Coder-1.5B-Instruct) with a clean chat interface,
running **entirely on your phone** via WebGPU — no server, no API key, no
per-message cost. Nothing was trained by us here; this is a genuine, capable
open-source model, wrapped in an app I built for you.

## Be aware before you start
- **I could not test this end-to-end myself** — I don't have a browser/WebGPU
  environment available where I built this. The code follows WebLLM's
  officially documented pattern closely, but you may be the first real test
  of this exact combination. If something breaks, tell me the exact error
  text and I'll fix it.
- **First launch downloads ~1.1GB** (the model weights) — do this on WiFi.
  After that first download, it's cached on your device and works fully
  offline, airplane mode included.
- **Needs WebGPU** — most recent Chrome/Edge on Android supports this by
  default. If you get a "WebGPU not supported" message, update Chrome first.
- **Needs a reasonably modern phone** — roughly 6GB+ RAM recommended for a
  1.5B model to run smoothly. If it's very slow or crashes, see "if it's too
  heavy" below.

## Step 1 — test in your phone browser first
Host this folder somewhere reachable by your phone (see Step 2), open the URL
in Chrome, and confirm: it downloads the model, shows "ready", and you can
actually chat with it. Don't skip to APK packaging until this works.

## Step 2 — host it
Same method as your other projects:
1. Push this folder to a GitHub repo
2. Enable GitHub Pages (Settings → Pages → deploy from main branch)
3. Open the resulting URL on your phone

## Step 3 — wrap it into an APK
1. Go to **pwabuilder.com**
2. Paste your GitHub Pages URL, let it scan
3. Choose **Android** → download the APK
4. Install on your phone (allow "install from unknown sources" if asked)

## If it's too heavy for your phone
Swap `MODEL_ID` in `index.html` to a smaller variant — edit this line:
```js
const MODEL_ID = "Qwen2.5-Coder-1.5B-Instruct-q4f16_1-MLC";
```
to:
```js
const MODEL_ID = "Qwen2.5-Coder-0.5B-Instruct-q4f16_1-MLC";
```
Smaller download (~600MB), faster, but noticeably weaker at coding.

## What it can and can't do
- ✅ Simple functions, small scripts, explaining code, fixing obvious bugs
- ❌ Large multi-file projects, subtle bugs, anything needing real reasoning
  depth — same honest ceiling as any 1.5B model, cloud or local
- No training/fine-tuning here (as discussed) — this is inference-only,
  same as the earlier PocketPal AI route, just with a custom interface

## Files
- `index.html` — the whole app (UI + model loading + chat logic)
- `manifest.json` / `service-worker.js` — PWA plumbing for offline app-shell
  loading (does not cache the model itself — that's handled separately by
  the model runtime, and correctly persists across sessions on its own)
- `icon-192.png` / `icon-512.png` — app icons
