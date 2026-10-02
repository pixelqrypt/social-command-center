# Twitch Extension Submission Kit

## Recommended Listing Setup

- **Extension name:** `Streaming Station: Quantum Clip Review`
- **Short summary:** `A Twitch-first command center that helps streamers review high-engagement clip moments, compare baseline vs Quantum Impact rankings, and prepare host-approved clip drafts.`
- **Public positioning:** `Assistive review workflow for stream highlights. Hosts stay in control of approvals and publishing.`
- **Avoid in public copy:** `predicts the future`, `publishes automatically`, `guaranteed viral`, `fully autonomous`, `uses IBM quantum hardware live for every clip`

## Required Submission Links

Fill these in before you click **Submit for Review**.

- **Review channel URL:** `https://www.twitch.tv/<your-review-channel>`
- **Review channel name:** `<your-review-channel>`
- **Hosted test channel URL:** `https://www.twitch.tv/<your-review-channel>`
- **Privacy policy URL:** `https://pixelqrypt.com/privacy`
- **Terms / legal URL:** `https://pixelqrypt.com/terms`
- **Support URL:** `https://pixelqrypt.com/support`
- **Support email:** `support@pixelqrypt.com`
- **Product page:** `https://stream.pixelqrypt.com`
- **Walkthrough video URL:** `<unlisted-youtube-or-loom-link>`
- **Optional public explainer page:** `https://stream.pixelqrypt.com/streaming-station`

## Review Channel Name

Use a dedicated channel you control and can keep live during review.

- **Best pattern:** `pixelqryptreview`
- **Other safe options:** `pixelqrypt_stream_review`, `forevertech_review`, `streamingstationreview`
- **Do not use:** a partner/client channel you do not fully control, a channel that rarely goes live, or a channel with unrelated content that makes review harder

## Pre-Submit Steps

1. Move the extension version from Local Test to Hosted Test.
2. Confirm the hosted assets load on the review channel for every enabled surface you are submitting.
3. Make the review channel live and keep it easy to test during the review window.
4. Verify the extension config page saves successfully from the creator dashboard.
5. Verify the panel, overlay, component, and mobile surfaces only if those surfaces are actually enabled for this version.
6. Check every external domain used by the extension is allowlisted in the Twitch extension metadata and CSP-related fields.
7. Remove any review-risk copy that sounds like impossible guarantees or fully autonomous publishing.
8. Confirm the extension works without private staff intervention or hidden setup steps.
9. Prepare reviewer notes with exact clicks, expected results, and fallback behavior.
10. Submit only when the hosted test version matches the notes exactly, because re-submitting resets your place in the queue.

## Twitch Review Notes

Paste a version of this into the review instructions field.

```md
Review channel name: <your-review-channel>
Review channel URL: https://www.twitch.tv/<your-review-channel>
Primary product URL: https://stream.pixelqrypt.com
Support URL: https://pixelqrypt.com/support
Support email: support@pixelqrypt.com

What this extension does:
Streaming Station: Quantum Clip Review helps streamers review high-engagement clip moments from stream activity, compare baseline and optimized ranking explanations, and manually approve or reject clip suggestions before any downstream publishing workflow.

What the reviewer should test:
1. Install and activate the extension on the review channel.
2. Open the extension configuration view and confirm settings load and save.
3. Open the viewer-facing surface and confirm the Twitch Growth dashboard loads.
4. Open the "Quantum Clip Review" tab.
5. Review the queued clip candidates.
6. Approve one candidate and verify the card updates to a reviewed state.
7. Reject one candidate and verify it remains visible in queue history but is excluded from suggested draft output.
8. Confirm the Quantum Impact panel shows baseline vs optimized ranking language without making autonomous or guaranteed outcome claims.
9. Confirm compound draft suggestions only use non-rejected moments.

Expected behavior:
- The extension loads without crashing on the enabled surfaces.
- The config page saves successfully.
- Review actions update the visible queue state.
- Rejected moments do not appear in suggested clips.
- Publishing remains host-controlled.

Important review note:
This version uses a review-safe, assistive workflow. It does not claim guaranteed performance, does not require autonomous publishing, and keeps the broadcaster in control of approval actions.
```

## Walkthrough Guide

Record a short unlisted video and match this sequence exactly.

1. Start on the Twitch creator dashboard for the review channel.
2. Show the extension is installed and activated.
3. Open the configuration page.
4. Save settings once so the reviewer sees config persistence works.
5. Open the live review channel.
6. Show the extension loaded on the intended surface.
7. Open `Quantum Clip Review`.
8. Click into the queued clip candidates.
9. Approve one candidate.
10. Reject one candidate.
11. Point out that rejected items are excluded from generated suggestions.
12. Point out the `Quantum Impact` explanation panel and say it is an assistive ranking explanation, not an autonomous prediction guarantee.
13. Show the suggested clip draft or compound draft output.
14. End on the statement: `Hosts stay in control of review and publishing.`

## Reviewer Script

Use this exact wording in your video or written notes.

```text
This extension is called Streaming Station: Quantum Clip Review. It helps streamers review candidate clip moments, compare baseline and optimized ranking explanations, and manually approve or reject suggestions. The broadcaster remains in control of all review decisions. This version does not auto-publish clips and does not make guaranteed future-performance claims. For review, please use the channel listed in the review notes, open the Quantum Clip Review tab, and test approve and reject actions in the queue.
```

## Changelog Template

Paste this into the version notes / changelog field and edit the version number.

```md
Version: 0.1.0

Initial review submission for Streaming Station: Quantum Clip Review.

Included in this version:
- Added a dedicated Quantum Clip Review dashboard tab.
- Added queued clip candidate cards with approve and reject review actions.
- Added baseline vs optimized Quantum Impact comparison summaries.
- Added review-safe explanation language for ranking impact.
- Added compound clip draft suggestions built only from eligible moments.
- Kept publishing host-controlled and excluded rejected candidates from suggestions.

Reviewer-facing notes:
- This is a guided review workflow, not autonomous publishing.
- This version is designed for manual host approval before any downstream clip action.
```

## Submission Checklist

- Review channel is live.
- Hosted test version is the exact build you want reviewed.
- Config page saves successfully.
- Every enabled surface loads.
- Review notes include the channel name and direct channel URL.
- Walkthrough video link works without login friction.
- Privacy policy and support links are live.
- CSP allowlist domains are complete.
- No impossible marketing claims remain in the metadata.
- The version notes match the actual behavior.

## Go-Live After Approval

1. Release the approved extension version.
2. Put the product page live at `https://stream.pixelqrypt.com`.
3. Publish a support page with setup steps, pricing, and contact details.
4. Offer a free trial or starter tier so streamers can activate quickly.
5. Add clear upgrade paths for advanced clip workflows, analytics, or managed services.
6. Track installs, active channels, approved clip actions, and conversion from extension CTA clicks.
7. Keep a lightweight changelog for each version so future Twitch reviews are faster.

## Recommended Monetization Path

- **Starter:** free install with manual review queue and basic clip suggestions
- **Pro:** paid analytics, saved review history, richer draft workflows, and multi-session insight views
- **Agency / managed:** done-for-you setup for creators, teams, or brands
- **Site conversion path:** send interested creators from the extension or support flow to `https://stream.pixelqrypt.com`

## Final Copy-Paste Block

Use this when you are entering the final review packet.

```text
Extension Name: Streaming Station: Quantum Clip Review
Review Channel Name: <your-review-channel>
Review Channel URL: https://www.twitch.tv/<your-review-channel>
Product URL: https://stream.pixelqrypt.com
Privacy Policy: https://pixelqrypt.com/privacy
Terms: https://pixelqrypt.com/terms
Support: https://pixelqrypt.com/support
Support Email: support@pixelqrypt.com
Walkthrough Video: <unlisted-youtube-or-loom-link>

Reviewer Notes:
Please install and test on the review channel above. Open the Quantum Clip Review tab, review the queued clip candidates, approve one candidate, reject one candidate, and confirm that rejected candidates are excluded from draft suggestions. The Quantum Impact panel is an assistive comparison view. Publishing remains host-controlled.
```
