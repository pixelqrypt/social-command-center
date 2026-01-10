import { render, screen } from '@testing-library/react';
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
});
