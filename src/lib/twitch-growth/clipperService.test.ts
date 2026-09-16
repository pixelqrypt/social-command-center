import { describe, expect, it } from 'vitest';

import type { ClipCandidate } from '@/types/twitch-growth';

import { buildClipDrafts } from './clipperService';
import { createMockTwitchGrowthState } from './mockTwitchGrowthService';

describe('buildClipDrafts', () => {
  it('builds single-candidate drafts from mocked clip review candidates', () => {
    const state = createMockTwitchGrowthState();

    const drafts = buildClipDrafts(state.queuedClipCandidates.slice(0, 1));

    expect(drafts).toHaveLength(1);
    expect(drafts[0]).toMatchObject({
      id: 'draft-clip-breakthrough-checkout',
      candidateIds: ['clip-breakthrough-checkout'],
      isCompound: false,
      estimatedDurationSec: 36,
      lifecycleStatus: 'draft',
    });
  });

  it('derives a compound clip draft when two candidates are passed in', () => {
    const state = createMockTwitchGrowthState();

    const drafts = buildClipDrafts(state.queuedClipCandidates.slice(0, 2));
    const compoundDraft = drafts.find((draft) => draft.isCompound);

    expect(compoundDraft).toMatchObject({
      id: 'draft-compound-story',
      candidateIds: ['clip-breakthrough-checkout', 'clip-chat-hype-burst'],
      isCompound: true,
      estimatedDurationSec: 69,
      lifecycleStatus: 'draft',
    });
    expect(compoundDraft?.title).toBe(
      'Checkout copy breakthrough + Chat hype burst after demo reveal',
    );
    expect(compoundDraft?.caption).toBe(
      'Stitches checkout copy breakthrough into chat hype burst after demo reveal for a stronger payoff arc.',
    );
    expect(compoundDraft?.compoundSegments).toEqual([
      {
        candidateId: 'clip-breakthrough-checkout',
        sequence: 1,
        timestampStartSec: 512,
        timestampEndSec: 548,
        headline: 'Checkout copy breakthrough',
        excerpt: 'We swapped the checkout copy and the click-through rate jumped in real time.',
      },
      {
        candidateId: 'clip-chat-hype-burst',
        sequence: 2,
        timestampStartSec: 603,
        timestampEndSec: 636,
        headline: 'Chat hype burst after demo reveal',
        excerpt: 'CHAT: this reveal finally clicks, ship this version now',
      },
    ]);
  });

  it('selects the best two candidates explicitly for a compound draft when three or more are available', () => {
    const state = createMockTwitchGrowthState();
    const thirdCandidate: ClipCandidate = {
      ...state.queuedClipCandidates[1],
      id: 'clip-closing-offer-surge',
      headline: 'Closing offer surge',
      reasonSummary: 'A late CTA push outperformed the earlier reaction moment.',
      optimizedScore: 0.99,
      baselineScore: 0.68,
    };

    const drafts = buildClipDrafts([
      state.queuedClipCandidates[1],
      state.queuedClipCandidates[0],
      thirdCandidate,
    ]);
    const compoundDraft = drafts.find((draft) => draft.isCompound);

    expect(compoundDraft?.candidateIds).toEqual([
      'clip-breakthrough-checkout',
      'clip-closing-offer-surge',
    ]);
    expect(compoundDraft?.candidateIds).not.toEqual([
      'clip-chat-hype-burst',
      'clip-breakthrough-checkout',
    ]);
    expect(compoundDraft?.title).toBe(
      'Checkout copy breakthrough + Closing offer surge',
    );
    expect(compoundDraft?.caption).toBe(
      'Stitches checkout copy breakthrough into closing offer surge for a stronger payoff arc.',
    );
  });

  it('falls back to baselineScore when optimizedScore is unavailable during compound pair selection', () => {
    const state = createMockTwitchGrowthState();
    const fallbackCandidate: ClipCandidate = {
      ...state.queuedClipCandidates[1],
      id: 'clip-baseline-only-surge',
      headline: 'Baseline only surge',
      reasonSummary: 'Baseline score alone should keep this candidate in the pair.',
      optimizedScore: null,
      baselineScore: 0.91,
      timestampStartSec: 660,
      timestampEndSec: 690,
    };

    const drafts = buildClipDrafts([
      state.queuedClipCandidates[1],
      state.queuedClipCandidates[0],
      fallbackCandidate,
    ]);
    const compoundDraft = drafts.find((draft) => draft.isCompound);

    expect(compoundDraft?.candidateIds).toEqual([
      'clip-breakthrough-checkout',
      'clip-baseline-only-surge',
    ]);
  });
});
