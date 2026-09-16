import {
  BacklogItem,
  ClipCandidate,
  ClipReviewDecision,
  CtaCampaign,
  TwitchGrowthState,
} from '@/types/twitch-growth';

const initialCampaigns: CtaCampaign[] = [
  {
    id: 'cta-start-creating',
    name: 'Start Creating',
    destinationLabel: 'Creator Flow',
    destinationUrl: 'https://pixelqrypt.com',
    status: 'ready',
    launchCount: 0,
    clickCount: 18,
    conversionNote: 'Strong during live design prompts',
  },
  {
    id: 'cta-browse-gallery',
    name: 'Browse Gallery',
    destinationLabel: 'Gallery',
    destinationUrl: 'https://pixelqrypt.com',
    status: 'ready',
    launchCount: 0,
    clickCount: 11,
    conversionNote: 'Best after showing recent builds',
  },
];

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
    transcriptExcerpt: 'We swapped the checkout copy and the click-through rate jumped in real time.',
    queueStatus: 'queued',
    reviewStatus: 'pending_review',
    signals: [
      {
        name: 'cta_response_rate',
        value: 9.1,
        weight: 0.82,
        direction: 'up',
        explanation: 'click activity surged',
      },
      {
        name: 'chat_velocity',
        value: 8.4,
        weight: 0.58,
        direction: 'up',
        explanation: 'chat accelerated',
      },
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
    chatExcerpt: 'CHAT: this reveal finally clicks, ship this version now',
    queueStatus: 'queued',
    reviewStatus: 'pending_review',
    signals: [
      {
        name: 'emoji_burst_density',
        value: 8.8,
        weight: 0.71,
        direction: 'up',
        explanation: 'emoji clusters spiked',
      },
    ],
  },
];

function cloneCampaign(campaign: CtaCampaign): CtaCampaign {
  return {
    ...campaign,
  };
}

function cloneClipCandidate(candidate: ClipCandidate): ClipCandidate {
  return {
    ...candidate,
    signals: candidate.signals.map((signal) => ({
      ...signal,
    })),
  };
}

export function createMockTwitchGrowthState(): TwitchGrowthState {
  return {
    session: {
      id: 'session-live-build',
      title: 'PixelQrypt Live Build Sprint',
      theme: 'Designing conversion-friendly merch experiences with chat',
      status: 'live',
      goals: [
        'Launch two site CTAs during the stream',
        'Turn chat feedback into backlog-ready ideas',
        'Keep the mobile control surface ready for host use',
      ],
      activeViewerCount: 124,
      clickThroughRate: '8.4%',
      timeline: [
        {
          id: 'event-1',
          kind: 'poll_opened',
          label: 'Homepage focus poll',
          detail: 'Asked chat whether to prioritize gallery or creator flow',
          timestampLabel: '2m ago',
        },
        {
          id: 'event-2',
          kind: 'idea_captured',
          label: 'Feature request captured',
          detail: 'Added viewer request for guided onboarding copy',
          timestampLabel: '6m ago',
        },
      ],
    },
    campaigns: initialCampaigns.map(cloneCampaign),
    ideas: [
      {
        id: 'idea-gallery-filters',
        title: 'Gallery filters for design exploration',
        summary: 'Let chat help define gallery filter tags so new visitors can find styles faster.',
        voteCount: 27,
        status: 'reviewing',
      },
      {
        id: 'idea-checkout-story',
        title: 'Checkout story panel',
        summary: 'Explain the one-of-one concept near checkout to increase buyer confidence.',
        voteCount: 19,
        status: 'new',
      },
    ],
    backlog: [
      {
        id: 'backlog-hero-proof',
        title: 'Add social proof section to creator flow',
        status: 'in_progress',
        sourceIdeaId: 'idea-archived-proof',
      },
    ],
    queuedClipCandidates: initialClipCandidates.map(cloneClipCandidate),
    mobileQuickActions: [
      {
        id: 'mobile-launch-cta',
        label: 'Launch CTA',
        description: 'Send the next tracked CTA during stream.',
      },
      {
        id: 'mobile-open-poll',
        label: 'Open Poll',
        description: 'Start a quick build vote from your phone.',
      },
      {
        id: 'mobile-capture-idea',
        label: 'Capture Idea',
        description: 'Log a viewer suggestion without leaving the stream flow.',
      },
    ],
  };
}

export function launchCampaign(
  state: TwitchGrowthState,
  campaignId: string,
): TwitchGrowthState {
  const campaign = state.campaigns.find((item) => item.id === campaignId);
  if (!campaign) {
    return state;
  }

  return {
    ...state,
    campaigns: state.campaigns.map((item) =>
      item.id === campaignId
        ? { ...item, status: 'live', launchCount: item.launchCount + 1 }
        : item,
    ),
    session: {
      ...state.session,
      timeline: [
        {
          id: `event-${state.session.timeline.length + 1}`,
          kind: 'cta_launch',
          label: campaign.name,
          detail: `Sent viewers to ${campaign.destinationLabel}.`,
          timestampLabel: 'just now',
        },
        ...state.session.timeline,
      ],
    },
  };
}

export function promoteIdeaToBacklog(
  state: TwitchGrowthState,
  ideaId: string,
): TwitchGrowthState {
  const idea = state.ideas.find((item) => item.id === ideaId);
  if (!idea || idea.promotedBacklogItemId) {
    return state;
  }

  const backlogItem: BacklogItem = {
    id: `backlog-${idea.id}`,
    title: idea.title,
    status: 'planned',
    sourceIdeaId: idea.id,
  };

  return {
    ...state,
    ideas: state.ideas.map((item) =>
      item.id === ideaId
        ? {
            ...item,
            status: 'promoted',
            promotedBacklogItemId: backlogItem.id,
          }
        : item,
    ),
    backlog: [backlogItem, ...state.backlog],
  };
}

function updateClipReviewStatus(
  state: TwitchGrowthState,
  clipId: string,
  decision: ClipReviewDecision,
): TwitchGrowthState {
  const reviewStatusByDecision: Record<ClipReviewDecision, ClipCandidate['reviewStatus']> = {
    approve: 'approved',
    reject: 'rejected',
    needs_edit: 'needs_edit',
  };

  return {
    ...state,
    queuedClipCandidates: state.queuedClipCandidates.map((clip) =>
      clip.id === clipId
        ? {
            ...clip,
            queueStatus: 'reviewed',
            reviewStatus: reviewStatusByDecision[decision],
          }
        : clip,
    ),
  };
}

export function approveClipCandidate(
  state: TwitchGrowthState,
  clipId: string,
): TwitchGrowthState {
  return updateClipReviewStatus(state, clipId, 'approve');
}

export function rejectClipCandidate(
  state: TwitchGrowthState,
  clipId: string,
): TwitchGrowthState {
  return updateClipReviewStatus(state, clipId, 'reject');
}
