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

  it('keeps candidates with unavailable optimization output ranked by baseline score', () => {
    const result = compareQuantumRanking([
      {
        id: 'clip-a',
        headline: 'A',
        baselineScore: 0.92,
        optimizedScore: null,
        signals: [
          {
            name: 'chat_velocity',
            value: 8,
            weight: 0.5,
            direction: 'up',
            explanation: 'chat stayed elevated after the reveal',
          },
        ],
      },
      {
        id: 'clip-b',
        headline: 'B',
        baselineScore: 0.6,
        optimizedScore: 0.7,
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

    expect(result.map((item) => item.candidateId)).toEqual(['clip-a', 'clip-b']);
    expect(result[0]?.impact.baselineRank).toBe(1);
    expect(result[0]?.impact.optimizedRank).toBe(1);
    expect(result[0]?.impact.primaryDriver).toBe('baseline_score');
    expect(result[0]?.impact.explanation).toMatch(/optimization data was unavailable/i);
  });

  it('uses signal direction and explanation for more honest ranking copy', () => {
    const result = compareQuantumRanking([
      {
        id: 'clip-a',
        headline: 'A',
        baselineScore: 0.61,
        optimizedScore: 0.88,
        signals: [
          {
            name: 'viewer_retention',
            value: 5,
            weight: 0.9,
            direction: 'down',
            explanation: 'retention dipped after the CTA reset',
          },
        ],
      },
      {
        id: 'clip-b',
        headline: 'B',
        baselineScore: 0.7,
        optimizedScore: 0.72,
        signals: [
          {
            name: 'chat_velocity',
            value: 9,
            weight: 0.4,
            direction: 'up',
            explanation: 'chat stayed loud',
          },
        ],
      },
    ]);

    expect(result[0]?.candidateId).toBe('clip-a');
    expect(result[0]?.impact.primaryDriver).toBe('viewer_retention');
    expect(result[0]?.impact.explanation).toContain('viewer retention');
    expect(result[0]?.impact.explanation).toContain('decreased');
    expect(result[0]?.impact.explanation).toContain('retention dipped after the CTA reset');
  });
});
