# ADHD-Friendly Twitch Launch Checklist

This is the exact order to follow.

Do not skip ahead.

If a step says `STOP`, do not continue until that step is finished.

---

## Goal

Get your current Twitch review app:

1. built correctly
2. hosted online
3. connected to the right public links
4. ready for Twitch review notes
5. prepared for the final Twitch Extension packaging step

---

## What You Have Right Now

- The app code is in `/workspace`
- The app builds successfully now
- The tests pass now
- The correct deployable zip already exists at:
  - `/workspace/deploy-dist.zip`
- The old zip is **not** the one to use:
  - `/workspace/.trae-html-share-packages/index.html.zip`

---

## Your Most Important Links

Use these exact links:

- Product app:
  - `https://stream.pixelqrypt.com`
- Main site:
  - `https://www.pixelqrypt.com`
- Privacy policy:
  - `https://www.pixelqrypt.com/privacy-policy`
- Terms:
  - `https://pixelqrypt.com/terms`
- Support:
  - `https://pixelqrypt.com/support`
- Suggested review channel:
  - `https://www.twitch.tv/pixelqryptreview`

---

## Step 1: Find The Correct File

You need the correct deploy file first.

Use this file:

- `/workspace/deploy-dist.zip`

Do **not** use this file:

- `/workspace/.trae-html-share-packages/index.html.zip`

Why:

- `deploy-dist.zip` = built site files that can be hosted
- `index.html.zip` = source code snapshot, not the hosted app

STOP here until you confirm you know which zip is correct.

---

## Step 2: Know Which Files Matter

These are the main files for your Twitch feature.

### App entry files

- `/workspace/index.html`
- `/workspace/src/main.tsx`
- `/workspace/src/App.tsx`

### Twitch feature files

- `/workspace/src/components/twitch/TwitchGrowthDashboard.tsx`
- `/workspace/src/components/twitch/TwitchClipReviewPanel.tsx`
- `/workspace/src/components/twitch/TwitchClipCandidateCard.tsx`
- `/workspace/src/components/twitch/TwitchQuantumImpactPanel.tsx`

### Logic files

- `/workspace/src/lib/twitch-growth/mockTwitchGrowthService.ts`
- `/workspace/src/lib/twitch-growth/clipperService.ts`
- `/workspace/src/lib/twitch-growth/quantumImpactService.ts`
- `/workspace/src/types/twitch-growth.ts`

### Build/config files

- `/workspace/package.json`
- `/workspace/vite.config.ts`
- `/workspace/tsconfig.json`

---

## Step 3: Know Which Functions Matter

These are the important functions already in the code.

### In `/workspace/src/components/twitch/TwitchGrowthDashboard.tsx`

- `TwitchGrowthDashboard()`

This is the main Twitch dashboard UI.

### In `/workspace/src/components/twitch/TwitchClipReviewPanel.tsx`

- `TwitchClipReviewPanel(...)`

This shows the clip review queue and summary panels.

### In `/workspace/src/lib/twitch-growth/mockTwitchGrowthService.ts`

- `createMockTwitchGrowthState()`
- `launchCampaign(...)`
- `promoteIdeaToBacklog(...)`
- `approveClipCandidate(...)`
- `rejectClipCandidate(...)`

These control the mocked Twitch state and review actions.

### In `/workspace/src/lib/twitch-growth/quantumImpactService.ts`

- `compareQuantumRanking(...)`

This calculates the review-safe ranking explanations.

### In `/workspace/src/lib/twitch-growth/clipperService.ts`

- `buildClipDrafts(...)`

This creates the mocked clip draft suggestions.

STOP here until you understand that these functions already exist and do not need to be rewritten first.

---

## Step 4: Put The App Online

You need the app online before Twitch can review anything useful.

### Easiest option: Vercel

Go here:

- [https://vercel.com](https://vercel.com)

### What to do

1. Sign in to Vercel
2. Click `Add New Project`
3. Import your GitHub repo if it is connected there
4. If you are uploading manually, use the built output workflow supported by your host
5. Set:
   - Framework: `Vite`
   - Build command: `npm run build`
   - Output directory: `dist`
6. Deploy

### Success result

You should get a live URL like:

- `https://your-project-name.vercel.app`

STOP here until the live URL opens in your browser.

---

## Step 5: Connect Your Real Domain

You want this exact app URL:

- `https://stream.pixelqrypt.com`

### What to do

1. In Vercel, open your project
2. Go to `Settings`
3. Go to `Domains`
4. Add:
   - `stream.pixelqrypt.com`
5. Follow the DNS instructions Vercel gives you
6. Wait until SSL finishes

### Success result

This URL must open:

- `https://stream.pixelqrypt.com`

STOP here until that exact URL works.

---

## Step 6: Fix Your Review Links

Use these exact links in Twitch.

### Correct links

- Product:
  - `https://stream.pixelqrypt.com`
- Privacy:
  - `https://www.pixelqrypt.com/privacy-policy`
- Terms:
  - `https://pixelqrypt.com/terms`
- Support:
  - `https://pixelqrypt.com/support`
- Support email:
  - `support@forevertech.tech`

### Important

Do **not** use:

- `https://pixelqrypt.com/privacy`

That is the wrong privacy URL.

---

## Step 7: Set Up The Twitch Review Channel

You need a Twitch channel that Twitch reviewers can actually open.

### Recommended channel

- `pixelqryptreview`

### Channel URL

- `https://www.twitch.tv/pixelqryptreview`

### What to do

1. Log into Twitch
2. Create the channel if it does not exist
3. Set the stream title to:
   - `Streaming Station Extension Review Channel`
4. Make sure you can go live on it

STOP here until the channel URL loads publicly.

---

## Step 8: Go Live For Review

Twitch requires the review channel to be live during review.

### What to do

1. Open the Twitch mobile app or your streaming tool
2. Log into `pixelqryptreview`
3. Start a live stream
4. Keep the stream running during the review period

### On-screen text you can use

```text
Streaming Station Review Channel
Quantum Clip Review is active
Reviewer instructions are in the Twitch submission notes
```

STOP here until the review channel is live.

---

## Step 9: Use The Correct Reviewer Notes

Copy and paste this exactly:

```text
Extension Name: Streaming Station: Quantum Clip Review
Review Channel Name: pixelqryptreview
Review Channel URL: https://www.twitch.tv/pixelqryptreview
Product URL: https://stream.pixelqrypt.com
Privacy Policy: https://www.pixelqrypt.com/privacy-policy
Terms: https://pixelqrypt.com/terms
Support URL: https://pixelqrypt.com/support
Support Email: support@forevertech.tech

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

---

## Step 10: Use The Correct Changelog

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

---

## Step 11: Understand The Last Missing Technical Step

Your app is now in a good state as a hosted web app.

But Twitch Extension review still needs actual extension surface files.

These files do **not** exist yet in this repo:

- `config.html`
- `panel.html`
- `mobile.html`
- `video_component.html`
- `video_overlay.html`

That means:

- the app works as a web app
- the code is real
- the review flow content is real
- but the full Twitch Extension packaging still needs to be created

STOP here and do not assume the hosted app alone finishes the Twitch Extension submission.

---

## Step 12: Files That Still Need To Be Created For Twitch Extension Packaging

These are the next files that need to be added for a true Twitch Extension package:

- `/workspace/public/config.html`
- `/workspace/public/panel.html`
- `/workspace/public/mobile.html`
- `/workspace/public/video_component.html`
- `/workspace/public/video_overlay.html`

You will also need Twitch helper wiring in the frontend for those surfaces.

---

## Step 13: What Success Looks Like

You are successful when all of these are true:

1. `https://stream.pixelqrypt.com` opens
2. `https://www.twitch.tv/pixelqryptreview` opens
3. the review channel is live
4. your privacy/support/terms links all work
5. reviewer notes are pasted correctly
6. changelog is pasted correctly
7. Twitch extension surface files are created
8. the extension is uploaded to Hosted Test
9. the extension is activated on the live review channel
10. then you submit for Twitch review

---

## Very Short Version

If you get overwhelmed, only do these first:

1. Use `/workspace/deploy-dist.zip`
2. Put it online
3. Make `https://stream.pixelqrypt.com` work
4. Make `https://www.twitch.tv/pixelqryptreview` exist
5. Go live on that Twitch channel
6. Use the corrected privacy/support/terms links
7. Then do the final Twitch Extension packaging step

---

## What I Should Do Next

If you want me to continue, the next best task is:

`Create the missing Twitch Extension surface files and wire this repo for Hosted Test packaging.`
