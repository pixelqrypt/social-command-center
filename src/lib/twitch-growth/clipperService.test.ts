import { describe, expect, it } from 'vitest';

import type { ClipCandidate, ClipDraft, QuantumImpactSummary } from '@/types/twitch-growth';

describe('twitch clip domain types', () => {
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
      publishStatus: 'draft',
    };

    const impact: QuantumImpactSummary = {
      baselineRank: 4,
      optimizedRank: 1,
      delta: 3,
      primaryDriver: 'cta_response_rate',
      explanation: 'Optimization favored sustained CTA momentum over raw chat burst.',
    };

    expect(candidate.reviewStatus).toBe('pending_review');
    expect(draft.publishStatus).toBe('draft');
    expect(impact.delta).toBe(3);
  });
});
