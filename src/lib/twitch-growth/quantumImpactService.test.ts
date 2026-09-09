import { describe, expect, it } from 'vitest';

import { compareQuantumRanking } from './quantumImpactService';

describe('compareQuantumRanking', () => {
  it('reorders candidates by optimized score and explains the driver', () => {
    const result = compareQuantumRanking([
      {
        id: 'clip-a',
        headline: 'A',
        baselineScore: 0.9,
        optimizedScore: 0.7,
        signals: [
          {
            name: 'chat_velocity',
            value: 8,
            weight: 0.5,
            direction: 'up',
            explanation: 'burst',
          },
        ],
      },
      {
        id: 'clip-b',
        headline: 'B',
        baselineScore: 0.6,
        optimizedScore: 0.95,
        signals: [
          {
            name: 'cta_response_rate',
            value: 9,
            weight: 0.8,
            direction: 'up',
            explanation: 'buyers clicked',
          },
        ],
      },
    ]);

    expect(result[0]?.candidateId).toBe('clip-b');
    expect(result[0]?.impact.primaryDriver).toBe('cta_response_rate');
    expect(result[0]?.impact.baselineRank).toBe(2);
    expect(result[0]?.impact.optimizedRank).toBe(1);
  });
});
