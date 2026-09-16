import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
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
    expect(screen.getAllByRole('button', { name: /approve clip/i })[0]).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /reject clip/i })[0]).toBeInTheDocument();
  });
});
