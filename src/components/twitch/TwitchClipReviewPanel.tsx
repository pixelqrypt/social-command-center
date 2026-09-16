import { buildClipDrafts } from '@/lib/twitch-growth/clipperService';
import { compareQuantumRanking } from '@/lib/twitch-growth/quantumImpactService';
import type { ClipCandidate } from '@/types/twitch-growth';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TwitchClipCandidateCard } from './TwitchClipCandidateCard';
import { TwitchQuantumImpactPanel } from './TwitchQuantumImpactPanel';

interface TwitchClipReviewPanelProps {
  queuedClipCandidates: ClipCandidate[];
  onApprove: (candidateId: string) => void;
  onReject: (candidateId: string) => void;
}

export function TwitchClipReviewPanel({
  queuedClipCandidates,
  onApprove,
  onReject,
}: TwitchClipReviewPanelProps) {
  const reviewableCandidates = queuedClipCandidates.filter(
    (candidate) => candidate.reviewStatus !== 'rejected',
  );
  const quantumRankings = compareQuantumRanking(reviewableCandidates);
  const clipDrafts = buildClipDrafts(reviewableCandidates);

  return (
    <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-4">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Breakthrough Detector</CardTitle>
            <CardDescription>
              Review queued candidates surfaced from the current mocked stream session and keep their final decision visible.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {queuedClipCandidates.map((candidate) => (
              <TwitchClipCandidateCard
                key={candidate.id}
                candidate={candidate}
                onApprove={onApprove}
                onReject={onReject}
              />
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <TwitchQuantumImpactPanel rankings={quantumRankings} />
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Clip Studio Summary</CardTitle>
            <CardDescription>Draft shells stay mocked and review-only for this frontend slice.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {clipDrafts.map((draft) => (
              <div
                key={draft.id}
                className="rounded-md border border-border/70 bg-background px-4 py-3"
              >
                <p className="font-medium">{draft.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{draft.caption}</p>
                <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
                  Estimated duration {draft.estimatedDurationSec}s
                </p>
                {draft.compoundSegments?.length ? (
                  <div className="mt-3 space-y-2">
                    {draft.compoundSegments.map((segment) => (
                      <div
                        key={`${draft.id}-${segment.candidateId}`}
                        className="rounded-md border border-border/60 bg-muted/30 px-3 py-2"
                      >
                        <p className="text-sm font-medium">{`Segment ${segment.sequence}: ${segment.headline}`}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{segment.excerpt}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
