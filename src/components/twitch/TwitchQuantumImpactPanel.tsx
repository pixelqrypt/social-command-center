import type { RankedQuantumCandidate } from '@/lib/twitch-growth/quantumImpactService';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

function formatSignalName(signalName: string): string {
  return signalName.replace(/_/g, ' ');
}

function usesFallbackSignal(signalName: string): boolean {
  return signalName === 'baseline_score';
}

interface TwitchQuantumImpactPanelProps {
  rankings: RankedQuantumCandidate[];
}

export function TwitchQuantumImpactPanel({ rankings }: TwitchQuantumImpactPanelProps) {
  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle>Quantum Impact</CardTitle>
        <CardDescription>
          Baseline versus optimized rankings with explanation-led fallback handling.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {rankings.map((ranking) => (
          <div
            key={ranking.candidateId}
            className="rounded-md border border-border/70 bg-background px-4 py-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-medium">{ranking.headline}</p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Baseline #{ranking.impact.baselineRank} to optimized #{ranking.impact.optimizedRank}
              </p>
            </div>
            {!usesFallbackSignal(ranking.impact.topObservedSignal) ? (
              <p className="mt-2 text-sm text-muted-foreground">
                Top observed signal: {formatSignalName(ranking.impact.topObservedSignal)}
              </p>
            ) : null}
            <p className="mt-1 text-sm text-muted-foreground">{ranking.impact.explanation}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
