import { describe, expect, it } from 'vitest';

import { buildClipDrafts } from './clipperService';
import { createMockTwitchGrowthState } from './mockTwitchGrowthService';

describe('buildClipDrafts', () => {
  it('builds single-candidate drafts from mocked clip review candidates', () => {
    const state = createMockTwitchGrowthState();

    const drafts = buildClipDrafts(state.clips.slice(0, 1));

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

    const drafts = buildClipDrafts(state.clips.slice(0, 2));
    const compoundDraft = drafts.find((draft) => draft.isCompound);

    expect(compoundDraft).toMatchObject({
      id: 'draft-compound-story',
      candidateIds: ['clip-breakthrough-checkout', 'clip-chat-hype-burst'],
      isCompound: true,
      lifecycleStatus: 'draft',
    });
    expect(compoundDraft?.title).toContain('Breakthrough');
  });
});
