import { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type SessionStatus = 'Ready' | 'Live';

const COMMUNITY_QUEUE = [
  'Homepage poll: choose the next gallery refresh',
  'Chat idea: add custom creator packs to pixelqrypt.com',
];

const CTA_LIBRARY = [
  'Start Creating',
  'Browse Gallery',
  'Join the build waitlist',
];

const MOBILE_ACTIONS = [
  'Launch CTA',
  'Open poll',
  'Capture idea',
];

export function TwitchGrowthOS() {
  const [status, setStatus] = useState<SessionStatus>('Ready');
  const [ctaLaunches, setCtaLaunches] = useState(0);

  const nextAction = useMemo(() => {
    if (status === 'Live') {
      return 'Guide viewers to the current CTA and capture one idea before the next segment.';
    }

    return 'Load the stream plan, confirm your CTA, and start when the chat is ready.';
  }, [status]);

  const handleStartSession = () => {
    setStatus('Live');
    setCtaLaunches(1);
  };

  return (
    <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight">Twitch Growth OS</h2>
        <p className="text-muted-foreground">
          Combined host, community, funnel, and mobile controls for authentic stream growth.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-primary/20 shadow-lg">
          <CardHeader>
            <CardTitle>Live Host Mode</CardTitle>
            <CardDescription>Run the stream with one clear action path and visible CTA momentum.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-muted/30 p-4 text-sm">
              <p className="font-medium">Status: {status}</p>
              <p className="mt-2 text-muted-foreground">CTA launches: {ctaLaunches}</p>
            </div>
            <p className="text-sm text-muted-foreground">{nextAction}</p>
            <Button onClick={handleStartSession} disabled={status === 'Live'}>
              Start Session
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Community Build Room</CardTitle>
            <CardDescription>Organize chat ideas into a build-ready queue during live sessions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            {COMMUNITY_QUEUE.map((idea) => (
              <div key={idea} className="rounded-lg border bg-background p-3">
                {idea}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Funnel Console</CardTitle>
            <CardDescription>Keep pixelqrypt.com destinations ready for live call-to-action moments.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            {CTA_LIBRARY.map((cta) => (
              <div key={cta} className="rounded-lg border bg-background p-3">
                {cta}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mobile Control View</CardTitle>
            <CardDescription>Expose the highest-priority stream controls for a quick phone workflow.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-3">
            {MOBILE_ACTIONS.map((action) => (
              <div key={action} className="rounded-lg border bg-background p-3 text-sm font-medium">
                {action}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
