import { execFileSync } from 'node:child_process';

import { describe, expect, it } from 'vitest';

import type {
  ClipCandidate,
  ClipDraft,
  ClipPublishStatus,
  ClipReviewStatus,
  ClipSourceType,
  QuantumImpactSummary,
} from '@/types/twitch-growth';

type Assert<T extends true> = T;
type IsExact<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2)
    ? ((<T>() => T extends B ? 1 : 2) extends (<T>() => T extends A ? 1 : 2) ? true : false)
    : false;

describe('twitch clip domain types', () => {
  it('keeps review, publish, and source unions aligned with the Task 1 contract', () => {
    const reviewStatusContract: Assert<
      IsExact<ClipReviewStatus, 'pending_review' | 'approved' | 'rejected' | 'needs_edit'>
    > = true;

    const publishStatusContract: Assert<IsExact<ClipPublishStatus, 'draft' | 'approved' | 'rejected'>> =
      true;

    const sourceTypeContract: Assert<
      IsExact<
        ClipSourceType,
        'chat_spike' | 'sentiment_shift' | 'viewer_spike' | 'cta_burst' | 'compound_story'
      >
    > = true;

    expect(reviewStatusContract).toBe(true);
    expect(publishStatusContract).toBe(true);
    expect(sourceTypeContract).toBe(true);
  });

  it('supports a linked clip candidate, draft, and quantum impact summary shape', () => {
    const candidate = {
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

    const draft = {
      id: 'draft-1',
      candidateIds: [candidate.id],
      title: 'Chat Reacts To The Checkout Rewrite',
      caption: 'The stream found the copy hook live.',
      ctaText: 'See the updated flow on PixelQrypt.',
      isCompound: false,
      publishStatus: 'draft',
    } satisfies ClipDraft;

    const impact = {
      baselineRank: 4,
      optimizedRank: 1,
      delta: 3,
      primaryDriver: 'cta_response_rate',
      explanation: 'Optimization favored sustained CTA momentum over raw chat burst.',
    } satisfies QuantumImpactSummary;

    expect(candidate.signals[0]).toMatchObject({
      name: 'chat_velocity',
      direction: 'up',
    });
    expect(draft.candidateIds).toContain(candidate.id);
    expect(draft.publishStatus).toBe('draft');
    expect(impact.optimizedRank).toBeLessThan(impact.baselineRank);
    expect(impact.delta).toBe(3);
  });

  it('type-checks against the current Task 1 contract', () => {
    expect(() =>
      execFileSync('npx', ['tsc', '--noEmit', '--pretty', 'false'], {
        cwd: process.cwd(),
        stdio: 'pipe',
        encoding: 'utf8',
      }),
    ).not.toThrow();
  });
});
