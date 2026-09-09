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
    expect(result[0]?.impact.topObservedSignal).toBe('cta_response_rate');
    expect(result[0]?.impact.baselineRank).toBe(2);
    expect(result[0]?.impact.optimizedRank).toBe(1);
    expect(result[0]?.impact.explanation).toContain('moved from baseline rank 2 to optimized rank 1');
    expect(result[0]?.impact.explanation).toContain('Top observed signal was cta response rate');
  });

  it('uses a baseline-only ranking run when any candidate lacks optimization output', () => {
    const result = compareQuantumRanking([
      {
        id: 'clip-a',
        headline: 'A',
        baselineScore: 0.83,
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
        baselineScore: 0.91,
        optimizedScore: 0.11,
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
      {
        id: 'clip-c',
        headline: 'C',
        baselineScore: 0.72,
        optimizedScore: 0.99,
        signals: [
          {
            name: 'viewer_retention',
            value: 7,
            weight: 0.6,
            direction: 'up',
            explanation: 'viewers stayed through the payoff',
          },
        ],
      },
    ]);

    expect(result.map((item) => item.candidateId)).toEqual(['clip-b', 'clip-a', 'clip-c']);
    expect(result.map((item) => item.impact.baselineRank)).toEqual([1, 2, 3]);
    expect(result.map((item) => item.impact.optimizedRank)).toEqual([1, 2, 3]);
    expect(result.every((item) => item.impact.topObservedSignal === 'baseline_score')).toBe(true);
    expect(result[0]?.impact.explanation).toContain('Quantum Impact unavailable');
    expect(result[0]?.impact.explanation).toContain('baseline rank 1');
    expect(result[0]?.impact.explanation).toContain('Top observed signal');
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
    expect(result[0]?.impact.topObservedSignal).toBe('viewer_retention');
    expect(result[0]?.impact.explanation).toContain('moved from baseline rank 2 to optimized rank 1');
    expect(result[0]?.impact.explanation).toContain('Top observed signal was viewer retention');
    expect(result[0]?.impact.explanation).toContain('decreased');
    expect(result[0]?.impact.explanation).toContain('retention dipped after the CTA reset');
  });
});
