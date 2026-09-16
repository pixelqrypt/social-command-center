import { describe, expect, it } from 'vitest';

import type {
  ClipCandidate,
  ClipDraft,
  ClipQueueStatus,
  ClipReviewDecision,
  ClipLifecycleStatus,
  ClipReviewStatus,
  ClipSourceType,
  CompoundClipSegment,
  QuantumImpactSummary,
  TwitchGrowthState,
} from '@/types/twitch-growth';

type Assert<T extends true> = T;
type IsExact<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2)
    ? ((<T>() => T extends B ? 1 : 2) extends (<T>() => T extends A ? 1 : 2) ? true : false)
    : false;

describe('twitch clip domain types', () => {
  it('exposes the expected clip lifecycle unions', () => {
    const reviewStatusContract: Assert<
      IsExact<ClipReviewStatus, 'pending_review' | 'approved' | 'rejected' | 'needs_edit'>
    > = true;

    const lifecycleStatusContract: Assert<
      IsExact<ClipLifecycleStatus, 'draft' | 'ready_for_review' | 'scheduled' | 'published'>
    > = true;

    const sourceTypeContract: Assert<
      IsExact<
        ClipSourceType,
        'chat_spike' | 'sentiment_shift' | 'viewer_spike' | 'cta_burst' | 'compound_story'
      >
    > = true;

    const reviewDecisionContract: Assert<
      IsExact<ClipReviewDecision, 'approve' | 'reject' | 'needs_edit'>
    > = true;

    const queueStatusContract: Assert<
      IsExact<ClipQueueStatus, 'queued' | 'in_review' | 'reviewed'>
    > = true;

    expect(reviewStatusContract).toBe(true);
    expect(lifecycleStatusContract).toBe(true);
    expect(sourceTypeContract).toBe(true);
    expect(reviewDecisionContract).toBe(true);
    expect(queueStatusContract).toBe(true);
  });

  it('allows clip candidates to represent unavailable optimization output', () => {
    const optimizedScoreContract: Assert<IsExact<ClipCandidate['optimizedScore'], number | null>> =
      true;

    expect(optimizedScoreContract).toBe(true);
  });

  it('adds queued clip candidates onto the shared Twitch growth state contract', () => {
    const clipsContract: Assert<
      IsExact<TwitchGrowthState['queuedClipCandidates'], ClipCandidate[]>
    > = true;

    expect(clipsContract).toBe(true);
  });

  it('supports a clip candidate, draft, and quantum impact summary shape', () => {
    const candidate = {
      id: 'clip-1',
      timestampStartSec: 120,
      timestampEndSec: 156,
      sourceType: 'chat_spike',
      baselineScore: 0.71,
      optimizedScore: null,
      confidence: 0.78,
      headline: 'Chat exploded when checkout copy was rewritten',
      reasonSummary: 'Viewer hype and CTA replies spiked together.',
      transcriptExcerpt: 'We changed the checkout copy and chat instantly noticed the lift.',
      queueStatus: 'queued',
      reviewStatus: 'pending_review',
      signals: [
        {
          name: 'chat_velocity',
          value: 92,
          weight: 0.44,
          direction: 'up',
          explanation: 'Message volume held above the session baseline.',
        },
      ],
    } satisfies ClipCandidate;

    const compoundSegment = {
      candidateId: candidate.id,
      sequence: 1,
      timestampStartSec: 120,
      timestampEndSec: 156,
      headline: candidate.headline,
      excerpt: candidate.transcriptExcerpt,
    } satisfies CompoundClipSegment;

    const draft = {
      id: 'draft-1',
      candidateIds: [candidate.id],
      title: 'Chat Reacts To The Checkout Rewrite',
      caption: 'The stream found the copy hook live.',
      ctaText: 'See the updated flow on PixelQrypt.',
      isCompound: false,
      estimatedDurationSec: 36,
      lifecycleStatus: 'ready_for_review',
    } satisfies ClipDraft;

    const compoundDraft = {
      id: 'draft-compound-1',
      candidateIds: [candidate.id],
      title: 'Checkout Rewrite Story Arc',
      caption: 'Setup and payoff moments are stitched into a single mocked draft.',
      ctaText: 'See the updated flow on PixelQrypt.',
      isCompound: true,
      compoundSegments: [compoundSegment],
      estimatedDurationSec: 36,
      lifecycleStatus: 'draft',
    } satisfies ClipDraft;

    const impact = {
      baselineRank: 4,
      optimizedRank: 1,
      delta: 3,
      topObservedSignal: 'cta_response_rate',
      explanation: 'Candidate moved from baseline rank 4 to optimized rank 1. Top observed signal was cta response rate.',
    } satisfies QuantumImpactSummary;

    expect(candidate.reviewStatus).toBe('pending_review');
    expect(candidate.queueStatus).toBe('queued');
    expect(candidate.transcriptExcerpt).toContain('checkout copy');
    expect(candidate.optimizedScore).toBeNull();
    expect(compoundSegment.sequence).toBe(1);
    expect(draft.lifecycleStatus).toBe('ready_for_review');
    expect(compoundDraft.compoundSegments?.[0]?.excerpt).toContain('checkout copy');
    expect(compoundDraft.estimatedDurationSec).toBe(36);
    expect(impact.delta).toBe(3);
  });
});
