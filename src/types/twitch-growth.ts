export type SessionTimelineEventKind = 'cta_launch' | 'poll_opened' | 'idea_captured';

export interface SessionTimelineEvent {
  id: string;
  kind: SessionTimelineEventKind;
  label: string;
  detail: string;
  timestampLabel: string;
}

export interface StreamSession {
  id: string;
  title: string;
  theme: string;
  status: 'live' | 'planned';
  goals: string[];
  activeViewerCount: number;
  clickThroughRate: string;
  timeline: SessionTimelineEvent[];
}

export interface CtaCampaign {
  id: string;
  name: string;
  destinationLabel: string;
  destinationUrl: string;
  status: 'ready' | 'live';
  launchCount: number;
  clickCount: number;
  conversionNote: string;
}

export interface CommunityIdea {
  id: string;
  title: string;
  summary: string;
  voteCount: number;
  status: 'new' | 'reviewing' | 'promoted';
  promotedBacklogItemId?: string;
}

export interface BacklogItem {
  id: string;
  title: string;
  status: 'planned' | 'in_progress';
  sourceIdeaId: string;
}

export interface MobileQuickAction {
  id: string;
  label: string;
  description: string;
}

export type ClipReviewStatus = 'pending_review' | 'approved' | 'rejected' | 'needs_edit';

export type ClipLifecycleStatus = 'draft' | 'ready_for_review' | 'scheduled' | 'published';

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
  optimizedScore: number | null;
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

export interface TwitchGrowthState {
  session: StreamSession;
  campaigns: CtaCampaign[];
  ideas: CommunityIdea[];
  backlog: BacklogItem[];
  queuedClipCandidates: ClipCandidate[];
  mobileQuickActions: MobileQuickAction[];
}
