import type { ClipCandidate } from '@/types/twitch-growth';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

function formatSecondsLabel(timestampStartSec: number, timestampEndSec: number): string {
  return `${timestampStartSec}s - ${timestampEndSec}s`;
}

function formatSourceType(sourceType: ClipCandidate['sourceType']): string {
  return sourceType.replace(/_/g, ' ');
}

function getCandidateExcerpt(candidate: ClipCandidate): {
  label: 'Transcript excerpt' | 'Chat excerpt';
  value: string;
} | null {
  if (candidate.transcriptExcerpt) {
    return {
      label: 'Transcript excerpt',
      value: candidate.transcriptExcerpt,
    };
  }

  if (candidate.chatExcerpt) {
    return {
      label: 'Chat excerpt',
      value: candidate.chatExcerpt,
    };
  }

  return null;
}

interface TwitchClipCandidateCardProps {
  candidate: ClipCandidate;
  onApprove: (candidateId: string) => void;
  onReject: (candidateId: string) => void;
}

export function TwitchClipCandidateCard({
  candidate,
  onApprove,
  onReject,
}: TwitchClipCandidateCardProps) {
  const isPendingReview = candidate.reviewStatus === 'pending_review';
  const excerpt = getCandidateExcerpt(candidate);

  return (
    <Card className="border-primary/20">
      <CardHeader className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{formatSourceType(candidate.sourceType)}</Badge>
          <Badge variant="secondary">{candidate.reviewStatus.replace(/_/g, ' ')}</Badge>
        </div>
        <div className="space-y-1">
          <CardTitle>{candidate.headline}</CardTitle>
          <CardDescription>{candidate.reasonSummary}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <MetricTile label="Clip range" value={formatSecondsLabel(candidate.timestampStartSec, candidate.timestampEndSec)} />
          <MetricTile label="Optimized score" value={(candidate.optimizedScore ?? candidate.baselineScore).toFixed(2)} />
          <MetricTile label="Confidence" value={`${Math.round(candidate.confidence * 100)}%`} />
        </div>
        {excerpt ? (
          <div className="rounded-md border border-border/70 bg-muted/30 px-3 py-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{excerpt.label}</p>
            <p className="mt-2 text-sm text-foreground">{excerpt.value}</p>
          </div>
        ) : null}
        {isPendingReview ? (
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => onApprove(candidate.id)}>Approve Clip</Button>
            <Button variant="outline" onClick={() => onReject(candidate.id)}>
              Reject Clip
            </Button>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Review complete. This candidate stays visible for host-safe queue tracking.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function MetricTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border/70 bg-muted/30 px-3 py-3">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-2 text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}
