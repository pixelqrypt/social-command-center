import type { ClipCandidate, ClipDraft, CompoundClipSegment } from '@/types/twitch-growth';

function getCandidateExcerpt(candidate: ClipCandidate): string {
  return candidate.transcriptExcerpt ?? candidate.chatExcerpt ?? candidate.reasonSummary;
}

function getDraftDurationSec(candidate: ClipCandidate): number {
  return candidate.timestampEndSec - candidate.timestampStartSec;
}

function createSingleDraft(candidate: ClipCandidate): ClipDraft {
  return {
    id: `draft-${candidate.id}`,
    candidateIds: [candidate.id],
    title: candidate.headline,
    caption: candidate.reasonSummary,
    ctaText: 'Watch the full build on PixelQrypt.',
    isCompound: false,
    estimatedDurationSec: getDraftDurationSec(candidate),
    lifecycleStatus: 'draft',
  };
}

function getCompoundSelectionScore(candidate: ClipCandidate): number {
  return candidate.optimizedScore ?? candidate.baselineScore;
}

function selectCompoundCandidates(candidates: ClipCandidate[]): ClipCandidate[] {
  return [...candidates]
    .sort((left, right) => {
      const scoreDelta = getCompoundSelectionScore(right) - getCompoundSelectionScore(left);
      if (scoreDelta !== 0) {
        return scoreDelta;
      }

      const baselineDelta = right.baselineScore - left.baselineScore;
      if (baselineDelta !== 0) {
        return baselineDelta;
      }

      return left.timestampStartSec - right.timestampStartSec;
    })
    .slice(0, 2);
}

function orderCompoundNarrative(selectedPair: ClipCandidate[]): ClipCandidate[] {
  return [...selectedPair].sort((left, right) => left.timestampStartSec - right.timestampStartSec);
}

function buildCompoundTitle(selectedPair: ClipCandidate[]): string {
  return `${selectedPair[0].headline} + ${selectedPair[1].headline}`;
}

function buildCompoundCaption(selectedPair: ClipCandidate[]): string {
  return `Stitches ${selectedPair[0].headline.toLowerCase()} into ${selectedPair[1].headline.toLowerCase()} for a stronger payoff arc.`;
}

function createCompoundSegments(selectedPair: ClipCandidate[]): CompoundClipSegment[] {
  return selectedPair.map((candidate, index) => ({
    candidateId: candidate.id,
    sequence: index + 1,
    timestampStartSec: candidate.timestampStartSec,
    timestampEndSec: candidate.timestampEndSec,
    headline: candidate.headline,
    excerpt: getCandidateExcerpt(candidate),
  }));
}

export function buildClipDrafts(candidates: ClipCandidate[]): ClipDraft[] {
  const singleDrafts = candidates.map(createSingleDraft);

  if (candidates.length < 2) {
    return singleDrafts;
  }

  const selectedPair = orderCompoundNarrative(selectCompoundCandidates(candidates));
  const compoundSegments = createCompoundSegments(selectedPair);

  return [
    ...singleDrafts,
    {
      id: 'draft-compound-story',
      candidateIds: selectedPair.map((candidate) => candidate.id),
      title: buildCompoundTitle(selectedPair),
      caption: buildCompoundCaption(selectedPair),
      ctaText: 'Catch the full live build sequence on PixelQrypt.',
      isCompound: true,
      compoundSegments,
      estimatedDurationSec: selectedPair.reduce(
        (totalDuration, candidate) => totalDuration + getDraftDurationSec(candidate),
        0,
      ),
      lifecycleStatus: 'draft',
    },
  ];
}
