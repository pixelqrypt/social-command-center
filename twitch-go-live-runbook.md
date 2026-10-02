# Twitch Go-Live Runbook

## What Exists Right Now

- This repository is a Vite React app.
- The app entry HTML is `index.html`.
- The browser entry script is `src/main.tsx`.
- The main app shell is `src/App.tsx`.
- The Twitch review feature lives inside the app under `src/components/twitch/`.
- The mocked Twitch clip review data and logic live under `src/lib/twitch-growth/` and `src/types/twitch-growth.ts`.
- There are currently no dedicated Twitch Extension surface files like `config.html`, `panel.html`, `mobile.html`, `video_component.html`, or `video_overlay.html` in this repo.

## Where The Code Lives

- App shell: `src/App.tsx`
- App bootstrap: `src/main.tsx`
- Root HTML: `index.html`
- Twitch dashboard container: `src/components/twitch/TwitchGrowthDashboard.tsx`
- Quantum clip review panel: `src/components/twitch/TwitchClipReviewPanel.tsx`
- Mock review state: `src/lib/twitch-growth/mockTwitchGrowthService.ts`
- Quantum ranking logic: `src/lib/twitch-growth/quantumImpactService.ts`
- Clip draft builder: `src/lib/twitch-growth/clipperService.ts`
- Clip types: `src/types/twitch-growth.ts`

## Where It Runs From

### Local development host

- Command: `npm run dev`
- Default host: local Vite dev server
- Typical URL: `http://localhost:5173`
- Source of that host:
  - HTML entry: `index.html`
  - Script entry: `src/main.tsx`
  - App root: `src/App.tsx`

### Production build host

- Command: `npm run build`
- Output directory: `dist/`
- Static files in `dist/` are what you deploy to a web host like Vercel, Netlify, Cloudflare Pages, or a static bucket

## Current Twitch Review Reality

- The `Quantum Clip Review` experience is implemented as part of the React app.
- It is reviewable as product UI logic today.
- It is not yet packaged in this repo as a Twitch Extension asset set because the required Twitch surface HTML files are not present.
- That means:
  - you can run and demo the app now
  - you can host the app now
  - you can prepare the review channel and reviewer notes now
  - but for actual Twitch Extension submission, you still need the extension surface files and hosted asset wiring

## Step By Step From Start To Finish

### 1. Open the repo

```bash
cd /workspace
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the app locally

```bash
npm run dev -- --host 0.0.0.0 --port 4173
```

### 4. Open the local app

Use this URL in your browser:

```text
http://localhost:4173
```

### 5. Find the Twitch feature in the UI

In the app:

1. Open `Producer Tools`
2. Click `Twitch Growth OS`
3. Click `Quantum Clip Review`

### 6. Confirm the feature path in code

- Main app mounts Twitch tab in `src/App.tsx`
- Dashboard tab wiring lives in `src/components/twitch/TwitchGrowthDashboard.tsx`
- Review queue and summary logic live in `src/components/twitch/TwitchClipReviewPanel.tsx`
- Mock data for candidates lives in `src/lib/twitch-growth/mockTwitchGrowthService.ts`
- Ranking explanation logic lives in `src/lib/twitch-growth/quantumImpactService.ts`
- Compound draft generation lives in `src/lib/twitch-growth/clipperService.ts`

### 7. Test the app before hosting

Run tests:

```bash
npm test -- --run
```

Build production files:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview -- --host 0.0.0.0 --port 4174
```

Open:

```text
http://localhost:4174
```

### 8. Host the app publicly

Fastest path with Vercel:

```bash
npm install -g vercel
vercel --prod
```

If you use GitHub + Vercel:

1. Push the repo to GitHub
2. Import the repo into Vercel
3. Framework preset: `Vite`
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy

### 9. Put the public app on your domain

Recommended public app URL:

```text
https://stream.pixelqrypt.com
```

DNS / domain flow:

1. Create the deployment in Vercel
2. Add custom domain `stream.pixelqrypt.com`
3. Point DNS records from your domain provider to Vercel
4. Wait for SSL to issue
5. Confirm the site loads over HTTPS

### 10. Prepare the Twitch review channel

Recommended channel:

```text
pixelqryptreview
```

Make sure:

1. The channel is yours
2. It can stay live during review
3. The stream title clearly says it is a review/testing channel

Suggested title:

```text
Streaming Station Extension Review Channel
```

### 11. Go live for review

Use OBS or your streaming tool and start a simple stream.

On-screen text:

```text
Streaming Station Review Channel
Quantum Clip Review test is active
Reviewer notes are in the Twitch submission form
```

### 12. Prepare reviewer notes

Copy and paste this:

```text
Extension Name: Streaming Station: Quantum Clip Review
Review Channel Name: pixelqryptreview
Review Channel URL: https://www.twitch.tv/pixelqryptreview
Product URL: https://stream.pixelqrypt.com
Privacy Policy: https://pixelqrypt.com/privacy
Terms: https://pixelqrypt.com/terms
Support URL: https://pixelqrypt.com/support
Support Email: support@pixelqrypt.com

Reviewer steps:
1. Open the live review channel.
2. Open the extension and confirm it loads.
3. Open the Quantum Clip Review area.
4. Review the queued clip candidates.
5. Approve one candidate.
6. Reject one candidate.
7. Confirm rejected candidates are excluded from suggested draft output.
8. Confirm the Quantum Impact panel shows assistive ranking explanation language.
9. Confirm publishing remains host-controlled.
```

### 13. Add a walkthrough video

Record an unlisted Loom or YouTube video and paste its link into the review notes.

Suggested narration:

```text
This extension is called Streaming Station: Quantum Clip Review. It helps streamers review candidate clip moments, compare baseline and optimized ranking explanations, and manually approve or reject suggestions. The broadcaster stays in control of all review decisions. This version does not auto-publish clips and does not make guaranteed future-performance claims.
```

### 14. Add version notes / changelog

Copy and paste this:

```text
Version 0.1.0

Initial review submission for Streaming Station: Quantum Clip Review.

Included:
- Added a Quantum Clip Review dashboard tab.
- Added queued clip candidate cards with approve and reject actions.
- Added baseline vs optimized Quantum Impact summaries.
- Added review-safe explanation language.
- Added compound clip draft suggestions from eligible moments.
- Kept publishing host-controlled.
```

### 15. Important gap before Twitch Hosted Test submission

You still need Twitch Extension surface files in this repo or in a packaging repo:

- `config.html`
- `panel.html`
- `mobile.html`
- `video_component.html`
- `video_overlay.html`

Without those, you have a hosted web app, but not a complete Twitch Extension asset package.

### 16. Finish the Twitch Extension packaging

Minimum next implementation step:

1. Decide which Twitch surfaces you are actually submitting
2. Create the corresponding HTML entry files
3. Load the built React bundle into those surfaces
4. Add Twitch Extension helper integration
5. Upload the assets to Hosted Test
6. Activate on the live review channel
7. Submit for review

## Copy-Paste Commands

### Local dev

```bash
cd /workspace
npm install
npm run dev -- --host 0.0.0.0 --port 4173
```

### Test and build

```bash
cd /workspace
npm test -- --run
npm run build
npm run preview -- --host 0.0.0.0 --port 4174
```

### Vercel deploy

```bash
cd /workspace
npm install -g vercel
vercel --prod
```

## Plain-English Map

- `Local host` runs from the Vite dev server and serves `index.html`
- `App code` starts in `src/main.tsx`
- `Twitch feature UI` is mounted from `src/App.tsx`
- `Quantum Clip Review` is rendered by `src/components/twitch/TwitchGrowthDashboard.tsx`
- `Public production host` should serve the `dist/` folder after `npm run build`
- `Twitch review host` still needs actual extension surface assets

## Recommended Next Move

The fastest path is:

1. Host the app publicly at `https://stream.pixelqrypt.com`
2. Keep the review channel live
3. Use the current app as your demo and walkthrough source
4. Add the missing Twitch Extension surface files next
5. Submit only after Hosted Test is wired
