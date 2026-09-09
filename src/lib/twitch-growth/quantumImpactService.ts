import type { ClipCandidate, QuantumImpactSummary } from '@/types/twitch-growth';

export interface RankedQuantumCandidate {
  candidateId: string;
  headline: string;
  impact: QuantumImpactSummary;
}

type QuantumRankingCandidate = Pick<
  ClipCandidate,
  'id' | 'headline' | 'baselineScore' | 'optimizedScore' | 'signals'
>;

function formatSignalName(name: string): string {
  return name.replaceAll('_', ' ');
}

function describeObservedSignal(candidate: QuantumRankingCandidate): string {
  const primarySignal = [...candidate.signals].sort((a, b) => b.weight - a.weight)[0];

  if (!primarySignal) {
    return 'No ranked signal details were available.';
  }

  return `Top observed signal was ${formatSignalName(primarySignal.name)} ${
    primarySignal.direction === 'up' ? 'increased' : 'decreased'
  }: ${primarySignal.explanation}`;
}

function getPrimarySignalName(candidate: QuantumRankingCandidate): string | null {
  return [...candidate.signals].sort((a, b) => b.weight - a.weight)[0]?.name ?? null;
}

function describePrimarySignal(
  candidate: QuantumRankingCandidate,
  baselineRank: number,
  optimizedRank: number,
  isBaselineOnlyRun: boolean,
): {
  topObservedSignal: string;
  explanation: string;
} {
  if (isBaselineOnlyRun) {
    return {
      topObservedSignal: 'baseline_score',
      explanation: `Quantum Impact unavailable. Baseline fallback kept this candidate at baseline rank ${baselineRank}.`,
    };
  }

  const topObservedSignal = getPrimarySignalName(candidate) ?? 'baseline_score';
  const movementExplanation =
    optimizedRank === baselineRank
      ? `Candidate stayed at rank ${baselineRank} in both baseline and optimized orderings.`
      : `Candidate moved from baseline rank ${baselineRank} to optimized rank ${optimizedRank}.`;

  return {
    topObservedSignal,
    explanation: `${movementExplanation} ${describeObservedSignal(candidate)}`,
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
    const baselineRank = baselineIndex + 1;
    const optimizedRank = optimizedIndex + 1;
    const impactDetails = describePrimarySignal(
      candidate,
      baselineRank,
      optimizedRank,
      isBaselineOnlyRun,
    );

    return {
      candidateId: candidate.id,
      headline: candidate.headline,
      impact: {
        baselineRank,
        optimizedRank,
        delta: baselineIndex - optimizedIndex,
        topObservedSignal: impactDetails.topObservedSignal,
        explanation: isBaselineOnlyRun
          ? `${impactDetails.explanation} ${describeObservedSignal(candidate)}`
          : impactDetails.explanation,
      },
    };
  });
}
