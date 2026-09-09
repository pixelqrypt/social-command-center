import { describe, expect, it } from 'vitest';
import {
  approveClipCandidate,
  createMockTwitchGrowthState,
  launchCampaign,
  promoteIdeaToBacklog,
  rejectClipCandidate,
} from './mockTwitchGrowthService';

describe('mockTwitchGrowthService', () => {
  it('launches a CTA campaign and logs it to the active session timeline', () => {
    const state = createMockTwitchGrowthState();

    const nextState = launchCampaign(state, 'cta-start-creating');

    const launchedCampaign = nextState.campaigns.find((campaign) => campaign.id === 'cta-start-creating');
    expect(launchedCampaign?.status).toBe('live');
    expect(launchedCampaign?.launchCount).toBe(1);
    expect(nextState.session.timeline[0]).toMatchObject({
      kind: 'cta_launch',
      label: 'Start Creating',
    });
  });

  it('promotes a community idea into a backlog item', () => {
    const state = createMockTwitchGrowthState();

    const nextState = promoteIdeaToBacklog(state, 'idea-gallery-filters');

    const promotedIdea = nextState.ideas.find((idea) => idea.id === 'idea-gallery-filters');
    expect(promotedIdea?.status).toBe('promoted');
    expect(promotedIdea?.promotedBacklogItemId).toBeDefined();
    expect(nextState.backlog[0]).toMatchObject({
      sourceIdeaId: 'idea-gallery-filters',
      status: 'planned',
    });
  });

  it('marks a clip candidate as approved', () => {
    const state = createMockTwitchGrowthState();

    const nextState = approveClipCandidate(state, 'clip-breakthrough-checkout');

    expect(nextState.queuedClipCandidates[0]?.reviewStatus).toBe('approved');
    expect(nextState.queuedClipCandidates[1]?.reviewStatus).toBe('pending_review');
  });

  it('marks a clip candidate as rejected', () => {
    const state = createMockTwitchGrowthState();

    const nextState = rejectClipCandidate(state, 'clip-chat-hype-burst');

    expect(nextState.queuedClipCandidates[1]?.reviewStatus).toBe('rejected');
    expect(nextState.queuedClipCandidates[0]?.reviewStatus).toBe('pending_review');
  });
});
