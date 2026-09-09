# Quantum Clip Review Design

## Status

- Date: 2026-08-02
- Project: Social Command Center
- Topic: Quantum Clip Review for the Twitch development tool
- Design status: Approved in conversation, written for implementation planning

## Summary

This design adds a new `Quantum Clip Review` slice to the existing `Twitch Growth OS` dashboard. The feature helps the host discover likely high-engagement moments from live streams, draft short-form clips, explain why a moment was selected, and safely prepare clips for Twitch-facing review and later publishing.

The first production version must stay cheap and review-safe:

- no paid IBM quantum runtime in the initial milestone
- no full autonomous publishing
- no hard claims that the system can literally know the future
- no expensive always-on video processing pipeline

Instead, the first version uses AI-assisted and heuristic multi-signal scoring, a Qiskit-inspired `Quantum Impact` panel for explainable ranking comparisons, and a host-controlled review queue. This shows the impact of quantum-style optimization without making unverifiable product claims during Twitch developer review.

## Goals

- Add a Twitch-native clip review workflow to the existing dashboard.
- Surface likely breakthrough moments from chat, sentiment, and viewer behavior signals.
- Show a credible `Quantum Impact` story inside the product without requiring expensive production quantum execution.
- Generate draft clip recommendations, captions, titles, and compound clip suggestions.
- Keep the host in control of review and publishing decisions.
- Stay realistic for Twitch review and cheap enough for a first production milestone.

## Non-Goals

- Claiming guaranteed future prediction or deterministic trend forecasting.
- Full autonomous clip publishing in the first release.
- Zero-cost final video rendering for every candidate in the first release.
- Production IBM quantum hardware execution as a required runtime dependency.
- Replacing the broader Twitch Growth OS with a separate product.

## Product Positioning

### Twitch Review-Facing Positioning

The Twitch-facing framing should stay grounded in verifiable behavior:

- `AI-assisted breakthrough detection`
- `predictive trend scoring`
- `multi-signal highlight ranking`
- `compound clip recommendations`
- `host-reviewed publishing`

The Twitch-facing copy should avoid claims like:

- `capture clips before they happen`
- `editing time to zero`
- `guaranteed trending prediction`

### In-Product Quantum Positioning

The product may still highlight the quantum angle inside the UI through a dedicated `Quantum Impact` panel. That panel explains:

- baseline ranking score
- optimized ranking score
- which signal weights changed
- whether the quantum-inspired layer raised or lowered confidence
- why a candidate moved up or down in the queue

This keeps the quantum story visible while staying safer for review.

## Existing Codebase Fit

The current repository already has a mocked Twitch module inside the main React/Vite dashboard:

- `src/App.tsx`
- `src/components/twitch/TwitchGrowthDashboard.tsx`
- `src/lib/twitch-growth/mockTwitchGrowthService.ts`
- `src/types/twitch-growth.ts`

`Quantum Clip Review` should extend that system instead of branching into a separate dashboard. The new feature should appear as a new Twitch dashboard tab or panel group and reuse the existing cards, tabs, and mocked-service approach.

Recommended additions:

- `src/components/twitch/TwitchClipReviewPanel.tsx`
- `src/components/twitch/TwitchQuantumImpactPanel.tsx`
- `src/components/twitch/TwitchClipCandidateCard.tsx`
- `src/lib/twitch-growth/clipperService.ts`
- `src/lib/twitch-growth/quantumImpactService.ts`
- `src/types/twitch-growth.ts` additions for clip and analytics entities

## User Experience

### Main Surfaces

The feature has three connected surfaces inside the Twitch tool:

1. `Breakthrough Detector`
2. `Clip Studio`
3. `Quantum Impact`

### Breakthrough Detector

This surface shows likely clip-worthy moments scored from multiple signals:

- chat velocity spike
- sentiment shift
- repeat-message burst
- viewer count movement
- conversion CTA activity
- moderator or host markers

Each candidate should show:

- timestamp
- score
- short explanation
- transcript excerpt or chat excerpt
- clip type
- review status

### Clip Studio

This surface turns candidates into draft clips and recommendations:

- single-moment clip draft
- compound clip draft combining multiple moments
- suggested title
- suggested caption
- suggested CTA copy
- suggested tags

The first milestone may keep the media handling lightweight:

- metadata-first drafts
- mocked or placeholder preview references
- structured clip review rows without requiring a full production render stack

### Quantum Impact

This surface explains the optimization story:

- baseline score versus optimized score
- key contributing signals
- confidence band
- why a clip moved in ranking
- whether the optimization favored short burst, sustained momentum, or multi-moment composition

This panel should feel analytical and explainable, not mystical.

## Core Data Model

Add the following frontend domain types in `src/types/twitch-growth.ts`:

- `ClipCandidate`
- `ClipCandidateSignal`
- `ClipDraft`
- `CompoundClipSegment`
- `ClipReviewDecision`
- `QuantumImpactSummary`
- `ClipQueueStatus`

Suggested fields:

### ClipCandidate

- `id`
- `timestampStartSec`
- `timestampEndSec`
- `sourceType`
- `baselineScore`
- `optimizedScore`
- `confidence`
- `headline`
- `reasonSummary`
- `reviewStatus`

### ClipCandidateSignal

- `name`
- `value`
- `weight`
- `direction`
- `explanation`

### ClipDraft

- `id`
- `candidateIds`
- `title`
- `caption`
- `ctaText`
- `isCompound`
- `publishStatus`

### QuantumImpactSummary

- `baselineRank`
- `optimizedRank`
- `delta`
- `topObservedSignal`
- `explanation`

## Service Design

The first implementation remains frontend-first and mocked, but the boundaries should look production-ready.

### clipperService

Responsibilities:

- create mocked breakthrough candidates
- derive clip drafts
- generate compound draft suggestions
- expose review queue data

### quantumImpactService

Responsibilities:

- compare baseline and optimized scores
- provide explainable weight shifts
- return human-readable impact summaries
- simulate Qiskit-style optimization output without needing paid runtime

### reviewService

Responsibilities:

- mark approved
- mark rejected
- mark needs edit
- keep the host as final decision-maker

## Scoring Model

The first production-safe scoring model should be hybrid:

- deterministic heuristics for signal collection
- lightweight AI-style ranking or summarization behavior
- quantum-inspired optimization layer for reordering and explanation

Suggested signal families:

- chat velocity
- sentiment polarity change
- viewer retention change
- hype keyword density
- emoji burst density
- CTA response rate
- moderation event markers
- streamer action markers

The optimized layer may start as:

- simulated annealing style comparison
- combinatorial segment ranking
- Qiskit-inspired weight optimization abstraction

This is sufficient for `Quantum Impact` storytelling without making the system financially heavy.

## Compound Clip Design

Compound clips combine multiple moments into one draft when the system detects a stronger narrative by stitching:

- setup moment
- reaction moment
- payoff moment

The first release should support:

- compound recommendation metadata
- ordered segment list
- narrative reason
- estimated total duration

It does not need full production-grade timeline rendering in the first milestone.

## Review And Safety

This feature must stay safe for Twitch review:

- clips are suggestions, not silent autonomous outputs
- the host must approve publish actions in the first release
- review queue clearly labels generated versus approved content
- quantum messaging remains analytical, not deceptive
- predictive language must stay probabilistic and explainable

## Error Handling

- If signal input is incomplete, show lower confidence instead of failing hard.
- If optimization output is unavailable, fall back to baseline ranking and show `Quantum Impact unavailable`.
- If caption generation fails, preserve the candidate and show plain fallback metadata.
- If compound clip generation fails, keep the original single-moment candidates intact.

## Testing Strategy

Add focused tests for:

- baseline versus optimized ranking transforms
- signal explanation output
- compound clip recommendation logic
- review queue state changes
- safe fallback behavior when optimization data is missing

Add UI tests for:

- `Breakthrough Detector` rendering
- `Quantum Impact` explanation panel
- approval and rejection controls
- clear distinction between baseline and optimized scores

## Rollout Plan

### Milestone 1

- Add mocked clip candidates and review queue UI.
- Add `Quantum Impact` comparison panel.
- Add safe submission-facing copy in the Twitch tool.
- Keep publishing manual.

### Milestone 2

- Add lightweight draft captioning and compound clip metadata.
- Add better ranking explanations and queue filtering.

### Milestone 3

- Add backend-ready service interfaces.
- Evaluate optional real Qiskit experiments behind internal or beta labeling.
- Add richer media pipeline only after cost and review risk are acceptable.

## Cost Controls

To avoid using too much money in the first production version:

- do not require IBM paid runtime
- do not build always-on render workers yet
- do not pre-render all candidate clips
- prefer metadata-first review flows
- gate expensive steps behind explicit host action

## Done Definition

This feature is ready for implementation planning when:

- the Twitch tool has a clear `Quantum Clip Review` surface
- the product language is Twitch-review-safe
- the quantum story is visible without unverifiable claims
- the first milestone can ship with low infrastructure cost
- the architecture leaves room for real backend and media upgrades later
