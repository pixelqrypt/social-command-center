import type { ClipCandidate, ClipDraft } from '@/types/twitch-growth';

function createSingleDraft(candidate: ClipCandidate): ClipDraft {
  return {
    id: `draft-${candidate.id}`,
    candidateIds: [candidate.id],
    title: candidate.headline,
    caption: candidate.reasonSummary,
    ctaText: 'Watch the full build on PixelQrypt.',
    isCompound: false,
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

export function buildClipDrafts(candidates: ClipCandidate[]): ClipDraft[] {
  const singleDrafts = candidates.map(createSingleDraft);

  if (candidates.length < 2) {
    return singleDrafts;
  }

  return [
    ...singleDrafts,
    {
      id: 'draft-compound-story',
      candidateIds: selectCompoundCandidates(candidates).map((candidate) => candidate.id),
      title: 'Breakthrough To Hype Reaction',
      caption: 'Stitches the setup and payoff moments into one narrative.',
      ctaText: 'Catch the full live build sequence on PixelQrypt.',
      isCompound: true,
      lifecycleStatus: 'draft',
    },
  ];
}
