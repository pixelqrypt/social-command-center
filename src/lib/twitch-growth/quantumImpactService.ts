import type { ClipCandidate, QuantumImpactSummary } from '@/types/twitch-growth';

export interface RankedQuantumCandidate {
  candidateId: string;
  headline: string;
  impact: QuantumImpactSummary;
}

export function compareQuantumRanking(
  candidates: Pick<
    ClipCandidate,
    'id' | 'headline' | 'baselineScore' | 'optimizedScore' | 'signals'
  >[],
): RankedQuantumCandidate[] {
  const baselineOrder = [...candidates].sort((a, b) => b.baselineScore - a.baselineScore);
  const optimizedOrder = [...candidates].sort((a, b) => b.optimizedScore - a.optimizedScore);

  return optimizedOrder.map((candidate, optimizedIndex) => {
    const baselineIndex = baselineOrder.findIndex((item) => item.id === candidate.id);
    const primarySignal = [...candidate.signals].sort((a, b) => b.weight - a.weight)[0];

    return {
      candidateId: candidate.id,
      headline: candidate.headline,
      impact: {
        baselineRank: baselineIndex + 1,
        optimizedRank: optimizedIndex + 1,
        delta: baselineIndex - optimizedIndex,
        primaryDriver: primarySignal?.name ?? 'baseline_score',
        explanation: primarySignal
          ? `Optimization emphasized ${primarySignal.name.replaceAll('_', ' ')}.`
          : 'Optimization matched baseline ranking.',
      },
    };
  });
}
