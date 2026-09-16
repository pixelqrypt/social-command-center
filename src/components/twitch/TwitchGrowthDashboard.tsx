import { useMemo, useState } from 'react';
import { Radio, Users, Target, Smartphone, KanbanSquare, MousePointerClick } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  approveClipCandidate,
  createMockTwitchGrowthState,
  launchCampaign,
  promoteIdeaToBacklog,
  rejectClipCandidate,
} from '@/lib/twitch-growth/mockTwitchGrowthService';
import { TwitchClipReviewPanel } from './TwitchClipReviewPanel';

export function TwitchGrowthDashboard() {
  const [state, setState] = useState(createMockTwitchGrowthState);

  const activeCampaign = useMemo(
    () => state.campaigns.find((campaign) => campaign.status === 'live') ?? state.campaigns[0],
    [state.campaigns],
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">Twitch Growth OS</h2>
          <p className="text-muted-foreground">
            Guide live streams, move viewers into `pixelqrypt.com`, and turn chat into build momentum.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <MetricCard label="Active viewers" value={state.session.activeViewerCount.toString()} icon={Users} />
          <MetricCard label="Click-through" value={state.session.clickThroughRate} icon={MousePointerClick} />
          <MetricCard label="Live session" value={state.session.status} icon={Radio} />
        </div>
      </div>

      <Tabs defaultValue="host" className="w-full">
        <TabsList className="grid h-auto w-full grid-cols-2 gap-2 md:grid-cols-5">
          <TabsTrigger value="host">Host Mode</TabsTrigger>
          <TabsTrigger value="community">Community Build</TabsTrigger>
          <TabsTrigger value="funnel">Funnel Console</TabsTrigger>
          <TabsTrigger value="clips">Quantum Clip Review</TabsTrigger>
          <TabsTrigger value="mobile">Mobile Control</TabsTrigger>
        </TabsList>

        <TabsContent value="host" className="space-y-6">
          <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Live Host Mode</CardTitle>
                <CardDescription>{state.session.title}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <p className="text-sm font-medium text-foreground">Current theme</p>
                  <p className="text-sm text-muted-foreground">{state.session.theme}</p>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-medium text-foreground">Session goals</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {state.session.goals.map((goal) => (
                      <li key={goal} className="rounded-md border border-border/70 bg-muted/40 px-3 py-2">
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {state.campaigns.map((campaign) => (
                    <Button
                      key={campaign.id}
                      onClick={() => setState((current) => launchCampaign(current, campaign.id))}
                    >
                      {`Launch ${campaign.name}`}
                    </Button>
                  ))}
                </div>
                <div className="rounded-lg border border-border/70 bg-muted/30 p-4">
                  <p className="text-sm font-medium text-foreground">Community quick action</p>
                  <p className="mt-1 font-medium">{state.ideas[0].title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{state.ideas[0].summary}</p>
                  <div className="mt-3">
                    {state.ideas[0].promotedBacklogItemId ? (
                      <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
                        Promoted to backlog
                      </span>
                    ) : (
                      <Button
                        variant="outline"
                        onClick={() => setState((current) => promoteIdeaToBacklog(current, state.ideas[0].id))}
                      >
                        Promote Gallery Filters
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Recent timeline</CardTitle>
                <CardDescription>Keep the stream moving with visible next steps.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {state.session.timeline.map((event) => (
                  <div key={event.id} className="rounded-md border border-border/70 bg-background px-3 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium">{event.label}</p>
                      <span className="text-xs uppercase tracking-wide text-muted-foreground">
                        {event.timestampLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{event.detail}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </TabsContent>

        <TabsContent value="community" className="space-y-6">
          <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Community Build Room</CardTitle>
                <CardDescription>Capture website-building ideas from chat and promote the best ones.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {state.ideas.map((idea) => (
                  <div key={idea.id} className="rounded-lg border border-border/70 bg-muted/30 p-4">
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div className="space-y-1">
                        <p className="font-medium">{idea.title}</p>
                        <p className="text-sm text-muted-foreground">{idea.summary}</p>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">
                          {idea.voteCount} votes
                        </p>
                      </div>
                      {idea.promotedBacklogItemId ? (
                        <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
                          Promoted to backlog
                        </span>
                      ) : (
                        <Button
                          variant="outline"
                          onClick={() => setState((current) => promoteIdeaToBacklog(current, idea.id))}
                        >
                          {idea.id === 'idea-gallery-filters' ? 'Promote Gallery Filters' : 'Promote Idea'}
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Backlog queue</CardTitle>
                <CardDescription>Show chat that ideas become real work items.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {state.backlog.map((item) => (
                  <div key={item.id} className="rounded-md border border-border/70 bg-background px-3 py-3">
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">
                      Status: {item.status.replace('_', ' ')}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </TabsContent>

        <TabsContent value="funnel" className="space-y-6">
          <section className="grid gap-4 md:grid-cols-2">
            {state.campaigns.map((campaign) => (
              <Card key={campaign.id} className="border-primary/20">
                <CardHeader>
                  <CardTitle>{campaign.name}</CardTitle>
                  <CardDescription>{campaign.destinationLabel}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <p>{campaign.destinationUrl}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <StatTile label="Launches" value={campaign.launchCount.toString()} />
                    <StatTile label="Clicks" value={campaign.clickCount.toString()} />
                  </div>
                  <p>{campaign.conversionNote}</p>
                </CardContent>
              </Card>
            ))}
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle>Active CTA focus</CardTitle>
                <CardDescription>Keep the next destination aligned with the live segment.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm font-medium">{activeCampaign.name}</p>
                <p className="text-sm text-muted-foreground">
                  Destination: {activeCampaign.destinationLabel}
                </p>
                <p className="text-sm text-muted-foreground">
                  Best use: {activeCampaign.conversionNote}
                </p>
              </CardContent>
            </Card>
          </section>
        </TabsContent>

        <TabsContent value="clips" className="space-y-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle>Quantum Clip Review</CardTitle>
              <CardDescription>
                AI-assisted breakthrough detection with host-reviewed publishing and explainable quantum impact scoring.
              </CardDescription>
            </CardHeader>
          </Card>

          <TwitchClipReviewPanel
            queuedClipCandidates={state.queuedClipCandidates}
            onApprove={(clipId) => setState((current) => approveClipCandidate(current, clipId))}
            onReject={(clipId) => setState((current) => rejectClipCandidate(current, clipId))}
          />
        </TabsContent>

        <TabsContent value="mobile" className="space-y-6">
          <section className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Mobile Control View</CardTitle>
                <CardDescription>Fast actions for a phone-sized screen during live streams.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {state.mobileQuickActions.map((action) => (
                  <div key={action.id} className="rounded-lg border border-border/70 bg-background p-4">
                    <p className="font-medium">{action.label}</p>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Phone-first checklist</CardTitle>
                <CardDescription>Keep the most important controls visible without deep navigation.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                <ChecklistTile
                  icon={Target}
                  title="Next CTA ready"
                  detail={`${activeCampaign.name} is prepared for the next prompt.`}
                />
                <ChecklistTile
                  icon={KanbanSquare}
                  title="Backlog capture"
                  detail="Promoted ideas stay visible so chat sees progress."
                />
                <ChecklistTile
                  icon={Users}
                  title="Viewer feedback"
                  detail="Use quick actions to capture ideas before momentum fades."
                />
                <ChecklistTile
                  icon={Smartphone}
                  title="Responsive layout"
                  detail="Large tap targets keep the host flow usable on mobile."
                />
              </CardContent>
            </Card>
          </section>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MetricCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof Users;
}) {
  return (
    <div className="rounded-lg border border-border/70 bg-card px-4 py-3 shadow-sm">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span className="text-xs uppercase tracking-wide">{label}</span>
      </div>
      <p className="mt-2 text-xl font-semibold capitalize">{value}</p>
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border/70 bg-background px-3 py-3">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-2 text-lg font-semibold text-foreground">{value}</p>
    </div>
  );
}

function ChecklistTile({
  icon: Icon,
  title,
  detail,
}: {
  icon: typeof Users;
  title: string;
  detail: string;
}) {
  return (
    <div className="rounded-lg border border-border/70 bg-background p-4">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-primary" />
        <p className="font-medium">{title}</p>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
    </div>
  );
}
