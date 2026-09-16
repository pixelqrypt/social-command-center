import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { TwitchQuantumImpactPanel } from './TwitchQuantumImpactPanel';
import { TwitchGrowthDashboard } from './TwitchGrowthDashboard';

describe('TwitchGrowthDashboard', () => {
  it('renders the default Live Host Mode with launch actions', () => {
    render(<TwitchGrowthDashboard />);

    expect(screen.getByRole('heading', { name: 'Twitch Growth OS' })).toBeInTheDocument();
    expect(screen.getByText('Live Host Mode')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /launch start creating/i })).toBeInTheDocument();
  });

  it('lets the host promote a community idea into the backlog', () => {
    render(<TwitchGrowthDashboard />);

    fireEvent.click(screen.getByRole('tab', { name: /community build/i }));
    fireEvent.click(screen.getByRole('button', { name: /promote gallery filters/i }));

    expect(screen.getByText('Promoted to backlog')).toBeInTheDocument();
    expect(screen.getByText('Gallery filters for design exploration')).toBeInTheDocument();
  });

  it('shows the quantum clip review queue with approve and reject controls', () => {
    render(<TwitchGrowthDashboard />);

    fireEvent.mouseDown(screen.getByRole('tab', { name: /quantum clip review/i }));

    expect(screen.getByRole('heading', { name: /checkout copy breakthrough/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /quantum impact/i })).toBeInTheDocument();
    expect(
      screen.getAllByText(/we swapped the checkout copy and the click-through rate jumped in real time/i),
    ).toHaveLength(2);
    expect(screen.getAllByRole('button', { name: /approve clip/i })[0]).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /reject clip/i })[0]).toBeInTheDocument();
  });

  it('updates clip review status when the host approves or rejects queued clips', () => {
    render(<TwitchGrowthDashboard />);

    fireEvent.mouseDown(screen.getByRole('tab', { name: /quantum clip review/i }));
    fireEvent.click(screen.getAllByRole('button', { name: /approve clip/i })[0]);

    expect(
      screen.getByText(/ai-assisted breakthrough detection with host-reviewed publishing/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /checkout copy breakthrough/i })).toBeInTheDocument();
    expect(screen.getAllByText('approved')).toHaveLength(1);
    expect(screen.getAllByRole('button', { name: /approve clip/i })).toHaveLength(1);
    expect(screen.getAllByRole('button', { name: /reject clip/i })).toHaveLength(1);

    fireEvent.click(screen.getByRole('button', { name: /reject clip/i }));

    expect(screen.getByRole('heading', { name: /chat hype burst after demo reveal/i })).toBeInTheDocument();
    expect(screen.getAllByText('rejected')).toHaveLength(1);
    expect(screen.queryByRole('button', { name: /approve clip/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /reject clip/i })).not.toBeInTheDocument();
  });

  it('keeps rejected candidates visible in the queue while excluding them from clip studio suggestions', () => {
    render(<TwitchGrowthDashboard />);

    fireEvent.mouseDown(screen.getByRole('tab', { name: /quantum clip review/i }));
    fireEvent.click(screen.getAllByRole('button', { name: /reject clip/i })[0]);

    expect(screen.getByRole('heading', { name: /checkout copy breakthrough/i })).toBeInTheDocument();
    expect(screen.getAllByText('rejected')).toHaveLength(1);
    expect(screen.getAllByText('Checkout copy breakthrough')).toHaveLength(1);
    expect(
      screen.queryByText(/checkout copy breakthrough \+ chat hype burst after demo reveal/i),
    ).not.toBeInTheDocument();
  });

  it('renders compound draft segment metadata in the clip studio summary', () => {
    render(<TwitchGrowthDashboard />);

    fireEvent.mouseDown(screen.getByRole('tab', { name: /quantum clip review/i }));

    expect(screen.getByText(/estimated duration 69s/i)).toBeInTheDocument();
    expect(screen.getByText(/segment 1: checkout copy breakthrough/i)).toBeInTheDocument();
    expect(screen.getByText(/segment 2: chat hype burst after demo reveal/i)).toBeInTheDocument();
    expect(screen.getAllByText(/chat: this reveal finally clicks, ship this version now/i)).toHaveLength(2);
  });

  it('does not render the baseline fallback sentinel as a real observed signal', () => {
    render(
      <TwitchQuantumImpactPanel
        rankings={[
          {
            candidateId: 'clip-fallback',
            headline: 'Fallback ranking candidate',
            impact: {
              baselineRank: 1,
              optimizedRank: 1,
              delta: 0,
              topObservedSignal: 'baseline_score',
              explanation: 'Quantum Impact unavailable. Baseline fallback kept this candidate at baseline rank 1.',
            },
          },
        ]}
      />,
    );

    const rankingCard = screen.getByText(/fallback ranking candidate/i).closest('div.rounded-md');

    expect(rankingCard).not.toBeNull();
    expect(within(rankingCard as HTMLElement).queryByText(/top observed signal:/i)).not.toBeInTheDocument();
    expect(within(rankingCard as HTMLElement).getByText(/quantum impact unavailable/i)).toBeInTheDocument();
  });
});
