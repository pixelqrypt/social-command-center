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

export interface TwitchGrowthState {
  session: StreamSession;
  campaigns: CtaCampaign[];
  ideas: CommunityIdea[];
  backlog: BacklogItem[];
  mobileQuickActions: MobileQuickAction[];
}
