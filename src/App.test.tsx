import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { describe, it, expect } from 'vitest';

describe('App', () => {
  it('renders the Social Command Center title', () => {
    render(<App />);
    expect(screen.getByText('Social Command Center')).toBeDefined();
  });

  it('renders the Social Manager badge', () => {
    render(<App />);
    expect(screen.getByText('Social Manager')).toBeDefined();
  });

  it('renders the Producer Tools section', () => {
    render(<App />);
    expect(screen.getByText('Producer Tools')).toBeDefined();
  });

  it('renders the Twitch Growth OS workspace with combined stream tools', () => {
    render(<App />);

    expect(screen.getByText('Twitch Growth OS')).toBeDefined();
    expect(screen.getByText('Live Host Mode')).toBeDefined();
    expect(screen.getByText('Community Build Room')).toBeDefined();
    expect(screen.getByText('Funnel Console')).toBeDefined();
    expect(screen.getByText('Mobile Control View')).toBeDefined();
  });

  it('starts a live host session from the dashboard', () => {
    render(<App />);

    expect(screen.getByText('Status: Ready')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Start Session' }));

    expect(screen.getByText('Status: Live')).toBeDefined();
    expect(screen.getByText('CTA launches: 1')).toBeDefined();
  });
});
