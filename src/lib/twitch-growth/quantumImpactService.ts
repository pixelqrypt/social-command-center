import type { ClipCandidate, QuantumImpactSummary } from '@/types/twitch-growth';

export interface RankedQuantumCandidate {
  candidateId: string;
  headline: string;
  impact: QuantumImpactSummary;
}

type QuantumRankingCandidate = Pick<
  ClipCandidate,
  'id' | 'headline' | 'baselineScore' | 'signals'
> & {
  optimizedScore?: number | null;
};

function getComparableOptimizedScore(candidate: QuantumRankingCandidate): number {
  return typeof candidate.optimizedScore === 'number'
    ? candidate.optimizedScore
    : candidate.baselineScore;
}

function formatSignalName(name: string): string {
  return name.replaceAll('_', ' ');
}

function describePrimarySignal(candidate: QuantumRankingCandidate): {
  primaryDriver: string;
  explanation: string;
} {
  const primarySignal = [...candidate.signals].sort((a, b) => b.weight - a.weight)[0];

  if (typeof candidate.optimizedScore !== 'number') {
    const fallbackExplanation = primarySignal
      ? `Observed ${formatSignalName(primarySignal.name)} ${
          primarySignal.direction === 'up' ? 'increased' : 'decreased'
        }: ${primarySignal.explanation}`
      : 'No ranked signal details were available.';

    return {
      primaryDriver: 'baseline_score',
      explanation: `Optimization data was unavailable, so baseline score determined the ranking. ${fallbackExplanation}`,
    };
  }

  if (!primarySignal) {
    return {
      primaryDriver: 'baseline_score',
      explanation: 'Optimization matched the available score inputs without a ranked supporting signal.',
    };
  }

  return {
    primaryDriver: primarySignal.name,
    explanation: `${formatSignalName(primarySignal.name)} ${
      primarySignal.direction === 'up' ? 'increased' : 'decreased'
    }: ${primarySignal.explanation}`,
  };
}

export function compareQuantumRanking(
  candidates: QuantumRankingCandidate[],
): RankedQuantumCandidate[] {
  const baselineOrder = [...candidates].sort((a, b) => b.baselineScore - a.baselineScore);
  const optimizedOrder = [...candidates].sort(
    (a, b) => getComparableOptimizedScore(b) - getComparableOptimizedScore(a),
  );

  return optimizedOrder.map((candidate, optimizedIndex) => {
    const baselineIndex = baselineOrder.findIndex((item) => item.id === candidate.id);
    const impactDetails = describePrimarySignal(candidate);

    return {
      candidateId: candidate.id,
      headline: candidate.headline,
      impact: {
        baselineRank: baselineIndex + 1,
        optimizedRank: optimizedIndex + 1,
        delta: baselineIndex - optimizedIndex,
        primaryDriver: impactDetails.primaryDriver,
        explanation: impactDetails.explanation,
      },
    };
  });
}
