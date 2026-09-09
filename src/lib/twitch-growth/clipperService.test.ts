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
      lifecycleStatus: 'draft',
    });
    expect(compoundDraft?.title).toContain('Breakthrough');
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
      'clip-closing-offer-surge',
      'clip-breakthrough-checkout',
    ]);
    expect(compoundDraft?.candidateIds).not.toEqual([
      'clip-chat-hype-burst',
      'clip-breakthrough-checkout',
    ]);
  });
});
