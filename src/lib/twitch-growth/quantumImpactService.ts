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

function formatSignalName(name: string): string {
  return name.replaceAll('_', ' ');
}

function describePrimarySignal(
  candidate: QuantumRankingCandidate,
  isBaselineOnlyRun: boolean,
): {
  primaryDriver: string;
  explanation: string;
} {
  const primarySignal = [...candidate.signals].sort((a, b) => b.weight - a.weight)[0];

  if (isBaselineOnlyRun) {
    const fallbackExplanation = primarySignal
      ? `Observed ${formatSignalName(primarySignal.name)} ${
          primarySignal.direction === 'up' ? 'increased' : 'decreased'
        }: ${primarySignal.explanation}`
      : 'No ranked signal details were available.';

    return {
      primaryDriver: 'baseline_score',
      explanation: `Quantum Impact unavailable. Baseline score determined the ranking. ${fallbackExplanation}`,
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
  const isBaselineOnlyRun = candidates.some(
    (candidate) => typeof candidate.optimizedScore !== 'number',
  );
  const baselineOrder = [...candidates].sort((a, b) => b.baselineScore - a.baselineScore);
  const rankedOrder = isBaselineOnlyRun
    ? baselineOrder
    : [...candidates].sort((a, b) => (b.optimizedScore ?? 0) - (a.optimizedScore ?? 0));

  return rankedOrder.map((candidate, optimizedIndex) => {
    const baselineIndex = baselineOrder.findIndex((item) => item.id === candidate.id);
    const impactDetails = describePrimarySignal(candidate, isBaselineOnlyRun);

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
