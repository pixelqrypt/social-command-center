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
    const approvedCandidate = nextState.queuedClipCandidates.find(
      (candidate) => candidate.id === 'clip-breakthrough-checkout',
    );
    const untouchedCandidate = nextState.queuedClipCandidates.find(
      (candidate) => candidate.id === 'clip-chat-hype-burst',
    );

    expect(approvedCandidate?.reviewStatus).toBe('approved');
    expect(untouchedCandidate?.reviewStatus).toBe('pending_review');
  });

  it('marks a clip candidate as rejected', () => {
    const state = createMockTwitchGrowthState();

    const nextState = rejectClipCandidate(state, 'clip-chat-hype-burst');
    const rejectedCandidate = nextState.queuedClipCandidates.find(
      (candidate) => candidate.id === 'clip-chat-hype-burst',
    );
    const untouchedCandidate = nextState.queuedClipCandidates.find(
      (candidate) => candidate.id === 'clip-breakthrough-checkout',
    );

    expect(rejectedCandidate?.reviewStatus).toBe('rejected');
    expect(untouchedCandidate?.reviewStatus).toBe('pending_review');
  });

  it('deep-clones queued candidate signals for each mocked state snapshot', () => {
    const initialState = createMockTwitchGrowthState();
    const initialCandidate = initialState.queuedClipCandidates.find(
      (candidate) => candidate.id === 'clip-breakthrough-checkout',
    );

    initialCandidate?.signals[0] && (initialCandidate.signals[0].explanation = 'mutated in test');

    const freshState = createMockTwitchGrowthState();
    const freshCandidate = freshState.queuedClipCandidates.find(
      (candidate) => candidate.id === 'clip-breakthrough-checkout',
    );

    expect(freshCandidate?.signals[0]?.explanation).toBe('click activity surged');
  });

  it('returns fresh campaign snapshots for each mocked state', () => {
    const initialState = createMockTwitchGrowthState();
    const initialCampaign = initialState.campaigns.find(
      (campaign) => campaign.id === 'cta-start-creating',
    );

    if (!initialCampaign) {
      throw new Error('Expected cta-start-creating campaign to exist');
    }

    initialCampaign.status = 'live';
    initialCampaign.launchCount = 99;

    const freshState = createMockTwitchGrowthState();
    const freshCampaign = freshState.campaigns.find(
      (campaign) => campaign.id === 'cta-start-creating',
    );

    expect(freshCampaign).toMatchObject({
      status: 'ready',
      launchCount: 0,
    });
  });
});
