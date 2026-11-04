import React from 'react';
import { render, screen } from '@testing-library/react';
import Reveal, { STAGGER, claimDelay } from '../app/components/Reveal';

describe('Reveal', () => {
  it('renders eager (above-the-fold) content visible from the start', () => {
    render(<Reveal eager>hello</Reveal>);
    expect(screen.getByText('hello')).not.toHaveStyle({ opacity: '0' });
  });

  it('starts other content hidden until it scrolls into view', () => {
    render(<Reveal>later</Reveal>);
    expect(screen.getByText('later')).toHaveStyle({ opacity: '0' });
  });

  it('renders as a list item when asked', () => {
    render(
      <ul>
        <Reveal as='li'>item</Reveal>
      </ul>
    );
    expect(screen.getByText('item').tagName).toBe('LI');
  });

  it('staggers items that enter together and caps the wait', () => {
    const t = 1000;
    expect(claimDelay(t)).toBe(0);
    expect(claimDelay(t)).toBeCloseTo(STAGGER);
    expect(claimDelay(t)).toBeCloseTo(STAGGER * 2);
    for (let i = 0; i < 20; i++) claimDelay(t);
    expect(claimDelay(t)).toBeLessThanOrEqual(0.35 + 1e-9);
    // an item entering on its own later gets no delay
    expect(claimDelay(t + 10)).toBe(0);
  });
});
