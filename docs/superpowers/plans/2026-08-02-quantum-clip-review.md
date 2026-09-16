# Quantum Clip Review Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a low-cost, Twitch-review-safe `Quantum Clip Review` slice to the existing Twitch Growth OS with mocked breakthrough candidates, explainable quantum impact comparisons, and host-controlled review actions.

**Architecture:** Extend the current React/Vite Twitch dashboard instead of creating a separate app. Keep milestone 1 frontend-first with typed clip entities, mocked clipper and quantum services, and new Twitch dashboard panels that explain baseline versus optimized rankings while keeping publishing manual.

**Tech Stack:** React 18, TypeScript, Vitest, Testing Library, existing UI card/tabs components, mocked service-layer helpers

---

## File Structure

- Modify: `src/types/twitch-growth.ts`
  - add clip candidate, signal, draft, review status, and quantum impact types
- Modify: `src/lib/twitch-growth/mockTwitchGrowthService.ts`
  - add initial mocked clip candidate data and review mutations
- Create: `src/lib/twitch-growth/clipperService.ts`
  - expose candidate selection and draft-building helpers
- Create: `src/lib/twitch-growth/quantumImpactService.ts`
  - expose baseline versus optimized ranking comparison and summaries
- Create: `src/components/twitch/TwitchClipCandidateCard.tsx`
  - focused card for candidate summary and review actions
- Create: `src/components/twitch/TwitchQuantumImpactPanel.tsx`
  - focused panel for explainable score changes
- Create: `src/components/twitch/TwitchClipReviewPanel.tsx`
  - layout for detector, clip studio summary, and review queue
- Modify: `src/components/twitch/TwitchGrowthDashboard.tsx`
  - add a new `Quantum Clip Review` tab and safe review-facing copy
- Modify: `src/components/twitch/TwitchGrowthDashboard.test.tsx`
  - add UI coverage for the new tab and approval flows
- Create: `src/types/twitch-growth.test.ts`
  - unit coverage for clip-domain type contracts
- Create: `src/lib/twitch-growth/clipperService.test.ts`
  - unit coverage for clip draft generation once the service exists
- Create: `src/lib/twitch-growth/quantumImpactService.test.ts`
  - unit coverage for optimized ranking output
- Modify: `src/lib/twitch-growth/mockTwitchGrowthService.test.ts`
  - add review queue mutation tests

## Task 1: Add Clip Domain Types

**Files:**
- Modify: `src/types/twitch-growth.ts`
- Test: `src/types/twitch-growth.test.ts`

- [ ] **Step 1: Write the failing type-driven test**

```ts
import { describe, expect, it } from 'vitest';

import type {
  ClipCandidate,
  ClipDraft,
  ClipLifecycleStatus,
  ClipReviewStatus,
  ClipSourceType,
  QuantumImpactSummary,
} from '@/types/twitch-growth';

describe('twitch clip domain types', () => {
  it('exposes the expected clip lifecycle unions', () => {
    const reviewStatus: ClipReviewStatus = 'pending_review';
    const lifecycleStatus: ClipLifecycleStatus = 'ready_for_review';
    const sourceType: ClipSourceType = 'chat_spike';

    expect(reviewStatus).toBe('pending_review');
    expect(lifecycleStatus).toBe('ready_for_review');
    expect(sourceType).toBe('chat_spike');
  });

  it('supports a clip candidate, draft, and quantum impact summary shape', () => {
    const candidate: ClipCandidate = {
      id: 'clip-1',
      timestampStartSec: 120,
      timestampEndSec: 156,
      sourceType: 'chat_spike',
      baselineScore: 0.71,
      optimizedScore: 0.83,
      confidence: 0.78,
      headline: 'Chat exploded when checkout copy was rewritten',
      reasonSummary: 'Viewer hype and CTA replies spiked together.',
      reviewStatus: 'pending_review',
      signals: [],
    };

    const draft: ClipDraft = {
      id: 'draft-1',
      candidateIds: ['clip-1'],
      title: 'Chat Reacts To The Checkout Rewrite',
      caption: 'The stream found the copy hook live.',
      ctaText: 'See the updated flow on PixelQrypt.',
      isCompound: false,
      lifecycleStatus: 'ready_for_review',
    };

    const impact: QuantumImpactSummary = {
      baselineRank: 4,
      optimizedRank: 1,
      delta: 3,
      topObservedSignal: 'cta_response_rate',
      explanation: 'Optimization favored sustained CTA momentum over raw chat burst.',
    };

    expect(candidate.reviewStatus).toBe('pending_review');
    expect(draft.publishStatus).toBe('draft');
    expect(impact.delta).toBe(3);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/types/twitch-growth.test.ts`
Expected: FAIL with missing exported types from `src/types/twitch-growth.ts`

- [ ] **Step 3: Write minimal implementation**

```ts
export type ClipReviewStatus = 'pending_review' | 'approved' | 'rejected' | 'needs_edit';
export type ClipLifecycleStatus =
  | 'draft'
  | 'ready_for_review'
  | 'scheduled'
  | 'published';
export type ClipSourceType =
  | 'chat_spike'
  | 'sentiment_shift'
  | 'viewer_spike'
  | 'cta_burst'
  | 'compound_story';

export interface ClipCandidateSignal {
  name: string;
  value: number;
  weight: number;
  direction: 'up' | 'down';
  explanation: string;
}

export interface ClipCandidate {
  id: string;
  timestampStartSec: number;
  timestampEndSec: number;
  sourceType: ClipSourceType;
  baselineScore: number;
  optimizedScore: number;
  confidence: number;
  headline: string;
  reasonSummary: string;
  reviewStatus: ClipReviewStatus;
  signals: ClipCandidateSignal[];
}

export interface ClipDraft {
  id: string;
  candidateIds: string[];
  title: string;
  caption: string;
  ctaText: string;
  isCompound: boolean;
  lifecycleStatus: ClipLifecycleStatus;
}

export interface QuantumImpactSummary {
  baselineRank: number;
  optimizedRank: number;
  delta: number;
  topObservedSignal: string;
  explanation: string;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/types/twitch-growth.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/types/twitch-growth.ts src/types/twitch-growth.test.ts
git commit -m "feat(twitch): add quantum clip domain types"
```

## Task 2: Add Quantum Impact Ranking Helper

**Files:**
- Create: `src/lib/twitch-growth/quantumImpactService.ts`
- Create: `src/lib/twitch-growth/quantumImpactService.test.ts`
- Modify: `src/types/twitch-growth.ts`
- Modify: `src/types/twitch-growth.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest';

import { compareQuantumRanking } from './quantumImpactService';

describe('compareQuantumRanking', () => {
  it('reorders candidates by optimized score and explains the driver', () => {
    const result = compareQuantumRanking([
      {
        id: 'clip-a',
        headline: 'A',
        baselineScore: 0.9,
        optimizedScore: 0.7,
        signals: [{ name: 'chat_velocity', value: 8, weight: 0.5, direction: 'up', explanation: 'burst' }],
      },
      {
        id: 'clip-b',
        headline: 'B',
        baselineScore: 0.6,
        optimizedScore: 0.95,
        signals: [{ name: 'cta_response_rate', value: 9, weight: 0.8, direction: 'up', explanation: 'buyers clicked' }],
      },
    ]);

    expect(result[0]?.candidateId).toBe('clip-b');
    expect(result[0]?.impact.topObservedSignal).toBe('cta_response_rate');
    expect(result[0]?.impact.baselineRank).toBe(2);
    expect(result[0]?.impact.optimizedRank).toBe(1);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/twitch-growth/quantumImpactService.test.ts`
Expected: FAIL with `compareQuantumRanking` not found

- [ ] **Step 3: Write minimal implementation**

```ts
import type { ClipCandidate, QuantumImpactSummary } from '@/types/twitch-growth';

export interface RankedQuantumCandidate {
  candidateId: string;
  headline: string;
  impact: QuantumImpactSummary;
}

export function compareQuantumRanking(candidates: Pick<
  ClipCandidate,
  'id' | 'headline' | 'baselineScore' | 'optimizedScore' | 'signals'
>[]): RankedQuantumCandidate[] {
  const baselineOrder = [...candidates].sort((a, b) => b.baselineScore - a.baselineScore);
  const isBaselineOnlyRun = candidates.some(
    (candidate) => typeof candidate.optimizedScore !== 'number',
  );
  const optimizedOrder = isBaselineOnlyRun
    ? baselineOrder
    : [...candidates].sort((a, b) => b.optimizedScore - a.optimizedScore);

  return optimizedOrder.map((candidate, optimizedIndex) => {
    const baselineIndex = baselineOrder.findIndex((item) => item.id === candidate.id);
    const primarySignal = [...candidate.signals].sort((a, b) => b.weight - a.weight)[0];

    return {
      candidateId: candidate.id,
      headline: candidate.headline,
      impact: {
        baselineRank: baselineIndex + 1,
        optimizedRank: optimizedIndex + 1,
        delta: baselineIndex - optimizedIndex,
        topObservedSignal: primarySignal?.name ?? 'baseline_score',
        explanation: isBaselineOnlyRun
          ? `Quantum Impact unavailable. Baseline score determined the ranking.${primarySignal ? ` Top observed signal: ${primarySignal.name.replaceAll('_', ' ')}.` : ''}`
          : primarySignal
            ? `Optimization changed the ranking. Top observed signal: ${primarySignal.name.replaceAll('_', ' ')}.`
            : 'Optimization matched baseline ranking.',
      },
    };
  });
}
```

```ts
export interface ClipCandidate {
  id: string;
  timestampStartSec: number;
  timestampEndSec: number;
  sourceType: ClipSourceType;
  baselineScore: number;
  optimizedScore: number | null;
  confidence: number;
  headline: string;
  reasonSummary: string;
  reviewStatus: ClipReviewStatus;
  signals: ClipCandidateSignal[];
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/lib/twitch-growth/quantumImpactService.test.ts src/types/twitch-growth.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/lib/twitch-growth/quantumImpactService.ts src/lib/twitch-growth/quantumImpactService.test.ts src/types/twitch-growth.ts src/types/twitch-growth.test.ts
git commit -m "feat(twitch): add quantum impact ranking helper"
```

## Task 3: Add Mocked Clipper And Review Mutations

**Files:**
- Modify: `src/lib/twitch-growth/mockTwitchGrowthService.ts`
- Modify: `src/lib/twitch-growth/mockTwitchGrowthService.test.ts`
- Create: `src/lib/twitch-growth/clipperService.ts`
- Modify: `src/types/twitch-growth.ts`
- Modify: `src/types/twitch-growth.test.ts`

- [ ] **Step 1: Write the failing tests**

```ts
import { describe, expect, it } from 'vitest';

import {
  approveClipCandidate,
  createMockTwitchGrowthState,
  rejectClipCandidate,
} from './mockTwitchGrowthService';
import { buildClipDrafts } from './clipperService';

describe('clip review mutations', () => {
  it('marks a candidate as approved', () => {
    const state = createMockTwitchGrowthState();
    const updated = approveClipCandidate(state, 'clip-breakthrough-checkout');

    const approved = updated.queuedClipCandidates.find((clip) => clip.id === 'clip-breakthrough-checkout');
    expect(approved?.reviewStatus).toBe('approved');
  });

  it('derives a compound clip draft when two candidates are passed in', () => {
    const state = createMockTwitchGrowthState();
    const drafts = buildClipDrafts(state.queuedClipCandidates.slice(0, 2));

    expect(drafts[1]?.isCompound).toBe(true);
    expect(drafts[1]?.candidateIds).toEqual([
      'clip-breakthrough-checkout',
      'clip-chat-hype-burst',
    ]);
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- src/lib/twitch-growth/mockTwitchGrowthService.test.ts src/lib/twitch-growth/clipperService.test.ts`
Expected: FAIL because `queuedClipCandidates`, `approveClipCandidate`, and `buildClipDrafts` do not exist

- [ ] **Step 3: Write minimal implementation**

```ts
const initialClipCandidates: ClipCandidate[] = [
  {
    id: 'clip-breakthrough-checkout',
    timestampStartSec: 512,
    timestampEndSec: 548,
    sourceType: 'cta_burst',
    baselineScore: 0.74,
    optimizedScore: 0.92,
    confidence: 0.81,
    headline: 'Checkout copy breakthrough',
    reasonSummary: 'CTA clicks and repeat hype messages rose together.',
    reviewStatus: 'pending_review',
    signals: [
      { name: 'cta_response_rate', value: 9.1, weight: 0.82, direction: 'up', explanation: 'click activity surged' },
      { name: 'chat_velocity', value: 8.4, weight: 0.58, direction: 'up', explanation: 'chat accelerated' },
    ],
  },
  {
    id: 'clip-chat-hype-burst',
    timestampStartSec: 603,
    timestampEndSec: 636,
    sourceType: 'chat_spike',
    baselineScore: 0.71,
    optimizedScore: 0.88,
    confidence: 0.76,
    headline: 'Chat hype burst after demo reveal',
    reasonSummary: 'Emoji burst and repeat reactions created a second peak.',
    reviewStatus: 'pending_review',
    signals: [
      { name: 'emoji_burst_density', value: 8.8, weight: 0.71, direction: 'up', explanation: 'emoji clusters spiked' },
    ],
  },
];

export function approveClipCandidate(state: TwitchGrowthState, clipId: string): TwitchGrowthState {
  return {
    ...state,
    queuedClipCandidates: state.queuedClipCandidates.map((clip) =>
      clip.id === clipId ? { ...clip, reviewStatus: 'approved' } : clip,
    ),
  };
}

export function rejectClipCandidate(state: TwitchGrowthState, clipId: string): TwitchGrowthState {
  return {
    ...state,
    queuedClipCandidates: state.queuedClipCandidates.map((clip) =>
      clip.id === clipId ? { ...clip, reviewStatus: 'rejected' } : clip,
    ),
  };
}

export function buildClipDrafts(candidates: ClipCandidate[]): ClipDraft[] {
  const singleDrafts = candidates.map((candidate) => ({
    id: `draft-${candidate.id}`,
    candidateIds: [candidate.id],
    title: candidate.headline,
    caption: candidate.reasonSummary,
    ctaText: 'Watch the full build on PixelQrypt.',
    isCompound: false,
    lifecycleStatus: 'draft',
  }));

  if (candidates.length < 2) return singleDrafts;

  const selectedPair = [...candidates]
    .sort(
      (left, right) =>
        (right.optimizedScore ?? right.baselineScore) - (left.optimizedScore ?? left.baselineScore),
    )
    .slice(0, 2)
    .sort((left, right) => left.timestampStartSec - right.timestampStartSec);

  return [
    ...singleDrafts,
    {
      id: 'draft-compound-story',
      candidateIds: selectedPair.map((candidate) => candidate.id),
      title: `${selectedPair[0].headline} + ${selectedPair[1].headline}`,
      caption: `Stitches ${selectedPair[0].headline.toLowerCase()} into ${selectedPair[1].headline.toLowerCase()} for a stronger payoff arc.`,
      ctaText: 'Catch the full live build sequence on PixelQrypt.',
      isCompound: true,
      lifecycleStatus: 'draft',
    },
  ];
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- src/lib/twitch-growth/mockTwitchGrowthService.test.ts src/lib/twitch-growth/clipperService.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/lib/twitch-growth/mockTwitchGrowthService.ts src/lib/twitch-growth/mockTwitchGrowthService.test.ts src/lib/twitch-growth/clipperService.ts src/types/twitch-growth.ts src/types/twitch-growth.test.ts
git commit -m "feat(twitch): add mocked quantum clip review state"
```

## Task 4: Add Focused Clip Review UI Components

**Files:**
- Create: `src/components/twitch/TwitchClipCandidateCard.tsx`
- Create: `src/components/twitch/TwitchQuantumImpactPanel.tsx`
- Create: `src/components/twitch/TwitchClipReviewPanel.tsx`
- Modify: `src/components/twitch/TwitchGrowthDashboard.tsx`
- Test: `src/components/twitch/TwitchGrowthDashboard.test.tsx`

- [ ] **Step 1: Write the failing UI test**

```tsx
it('shows the quantum clip review queue with approve and reject controls', () => {
  render(<TwitchGrowthDashboard />);

  fireEvent.mouseDown(screen.getByRole('tab', { name: /quantum clip review/i }));

  expect(screen.getByText(/checkout copy breakthrough/i)).toBeInTheDocument();
  expect(screen.getByText(/quantum impact/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /approve clip/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /reject clip/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/components/twitch/TwitchGrowthDashboard.test.tsx`
Expected: FAIL because the new tab, mounted panel, and controls do not exist

- [ ] **Step 3: Write minimal implementation**

```tsx
<TabsList className="grid h-auto w-full grid-cols-2 gap-2 md:grid-cols-5">
  <TabsTrigger value="host">Host Mode</TabsTrigger>
  <TabsTrigger value="community">Community Build</TabsTrigger>
  <TabsTrigger value="funnel">Funnel Console</TabsTrigger>
  <TabsTrigger value="clips">Quantum Clip Review</TabsTrigger>
  <TabsTrigger value="mobile">Mobile Control</TabsTrigger>
</TabsList>
```

```tsx
<TabsContent value="clips" className="space-y-6">
  <Card className="border-primary/20 bg-primary/5">
    <CardHeader>
      <CardTitle>Quantum Clip Review</CardTitle>
      <CardDescription>
        Host-reviewed candidate queue with explainable ranking shifts and mocked draft outputs.
      </CardDescription>
    </CardHeader>
  </Card>

  <TwitchClipReviewPanel
    queuedClipCandidates={state.queuedClipCandidates}
    onApprove={() => {}}
    onReject={() => {}}
  />
</TabsContent>
```

```tsx
export function TwitchClipCandidateCard({
  candidate,
  onApprove,
  onReject,
}: {
  candidate: ClipCandidate;
  onApprove: () => void;
  onReject: () => void;
}) {
  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle>{candidate.headline}</CardTitle>
        <CardDescription>{candidate.reasonSummary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          {candidate.timestampStartSec}s - {candidate.timestampEndSec}s
        </p>
        <div className="flex gap-2">
          <Button onClick={onApprove}>Approve Clip</Button>
          <Button variant="outline" onClick={onReject}>Reject Clip</Button>
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx
export function TwitchQuantumImpactPanel({
  rankings,
}: {
  rankings: RankedQuantumCandidate[];
}) {
  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle>Quantum Impact</CardTitle>
        <CardDescription>Baseline versus optimized ranking changes.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {rankings.map((item) => (
          <div key={item.candidateId} className="rounded-md border border-border/70 bg-background p-3">
            <p className="font-medium">{item.headline}</p>
            <p className="text-sm text-muted-foreground">{item.impact.explanation}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/components/twitch/TwitchGrowthDashboard.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/twitch/TwitchClipCandidateCard.tsx src/components/twitch/TwitchQuantumImpactPanel.tsx src/components/twitch/TwitchClipReviewPanel.tsx src/components/twitch/TwitchGrowthDashboard.tsx src/components/twitch/TwitchGrowthDashboard.test.tsx
git commit -m "feat(twitch): add quantum clip review panels"
```

## Task 5: Wire The New Tab Into Twitch Growth Dashboard

**Files:**
- Modify: `src/components/twitch/TwitchGrowthDashboard.tsx`
- Modify: `src/components/twitch/TwitchGrowthDashboard.test.tsx`
- Modify: `src/components/twitch/TwitchClipCandidateCard.tsx`
- Modify: `src/components/twitch/TwitchClipReviewPanel.tsx`
- Modify: `src/components/twitch/TwitchQuantumImpactPanel.tsx`
- Modify: `src/lib/twitch-growth/quantumImpactService.ts`

- [ ] **Step 1: Write the failing integration test**

```tsx
it('updates clip review status when the host approves a suggested clip', () => {
  render(<TwitchGrowthDashboard />);

  fireEvent.mouseDown(screen.getByRole('tab', { name: /quantum clip review/i }));
  fireEvent.click(screen.getAllByRole('button', { name: /approve clip/i })[0]);

  expect(screen.getByText(/approved/i)).toBeInTheDocument();
  expect(
    screen.getByText(/ai-assisted breakthrough detection with host-reviewed publishing/i),
  ).toBeInTheDocument();
});

it('removes rejected candidates from clip studio suggestions while keeping the reviewed card visible', () => {
  render(<TwitchGrowthDashboard />);

  fireEvent.mouseDown(screen.getByRole('tab', { name: /quantum clip review/i }));
  fireEvent.click(screen.getAllByRole('button', { name: /reject clip/i })[0]);

  expect(screen.getByText(/rejected/i)).toBeInTheDocument();
  expect(screen.queryByText(/checkout copy breakthrough \+/i)).not.toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/components/twitch/TwitchGrowthDashboard.test.tsx`
Expected: FAIL because state updates and review-safe copy are not wired

- [ ] **Step 3: Write minimal implementation**

```tsx
<TabsContent value="clips" className="space-y-6">
  <Card className="border-primary/20 bg-primary/5">
    <CardHeader>
      <CardTitle>Quantum Clip Review</CardTitle>
      <CardDescription>
        AI-assisted breakthrough detection with host-reviewed publishing and explainable quantum impact scoring.
      </CardDescription>
    </CardHeader>
  </Card>
  <TwitchClipReviewPanel
    queuedClipCandidates={state.queuedClipCandidates}
    onApprove={(clipId) => setState((current) => approveClipCandidate(current, clipId))}
    onReject={(clipId) => setState((current) => rejectClipCandidate(current, clipId))}
  />
</TabsContent>
```

```tsx
const reviewableCandidates = queuedClipCandidates.filter(
  (candidate) => candidate.reviewStatus !== 'rejected',
);
const quantumRankings = compareQuantumRanking(reviewableCandidates);
const clipDrafts = buildClipDrafts(reviewableCandidates);
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/components/twitch/TwitchGrowthDashboard.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/twitch/TwitchGrowthDashboard.tsx src/components/twitch/TwitchGrowthDashboard.test.tsx src/components/twitch/TwitchClipCandidateCard.tsx src/components/twitch/TwitchClipReviewPanel.tsx src/components/twitch/TwitchQuantumImpactPanel.tsx src/lib/twitch-growth/quantumImpactService.ts
git commit -m "feat(twitch): wire quantum clip review into dashboard"
```

## Task 6: Full Verification And Cleanup

**Files:**
- Verify only

- [ ] **Step 1: Run focused Twitch tests**

Run: `npm test -- src/components/twitch/TwitchGrowthDashboard.test.tsx src/lib/twitch-growth/mockTwitchGrowthService.test.ts src/lib/twitch-growth/clipperService.test.ts src/lib/twitch-growth/quantumImpactService.test.ts src/types/twitch-growth.test.ts`
Expected: PASS

- [ ] **Step 2: Run full test suite**

Run: `npm test`
Expected: PASS

- [ ] **Step 3: Run production build**

Run: `npm run build`
Expected: PASS

- [ ] **Step 4: Commit verification-safe cleanup**

```bash
git add -A
git commit -m "test(twitch): verify quantum clip review slice"
```

## Spec Coverage Check

- `Breakthrough Detector`: covered by Tasks 3, 4, and 5 through mocked clip candidates and review panel UI.
- `Clip Studio`: covered by Task 3 draft generation and Task 4 UI shell.
- `Quantum Impact`: covered by Task 2 service logic and Task 4 explanation panel.
- `Review-safe copy`: covered by Task 5 dashboard wiring.
- `Low-cost production`: preserved by mocked/frontend-first scope and no backend/runtime tasks in this plan.

## Placeholder Scan

- No `TODO`, `TBD`, or “similar to above” references remain.
- Each code-changing step includes concrete code or commands.
- Each verification step names an exact command and expected result.

## Type Consistency Check

- `ClipCandidate.reviewStatus` uses `pending_review | approved | rejected | needs_edit`
- `ClipDraft.lifecycleStatus` uses `draft | ready_for_review | scheduled | published`
- `compareQuantumRanking()` returns `RankedQuantumCandidate`
- UI tasks refer to the same type and function names introduced in earlier tasks
