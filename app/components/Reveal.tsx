'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';

// Hidden states always move *away* from the viewport edge the item left
// through. The observer watches this same (transformed) element, so nudging
// it back toward the viewport would re-trigger enter and make it flicker.
const variants = {
  below: { opacity: 0, y: 20 },
  above: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
};
type HiddenVariant = 'below' | 'above';

export const STAGGER = 0.05;
const MAX_DELAY = 0.35;

// Shared stagger clock: items that enter view together (same scroll frame)
// take consecutive slots, so they fade in one after another; an item that
// enters on its own gets no delay.
let nextSlot = 0;
export function claimDelay(now = performance.now() / 1000) {
  const start = Math.min(Math.max(now, nextSlot), now + MAX_DELAY);
  nextSlot = start + STAGGER;
  return start - now;
}

export interface RevealProps {
  children: React.ReactNode;
  /**
   * Above-the-fold content: rendered visible in the server HTML (no LCP
   * delay) and only starts fading out/in after it has scrolled away once.
   */
  eager?: boolean;
  as?: 'div' | 'li';
  className?: string;
}

/**
 * Fades and lifts its children in whenever they scroll into view and back out
 * when they leave, so the effect repeats every time you scroll past. Under
 * prefers-reduced-motion the page's MotionConfig drops the lift and keeps only
 * the fade.
 */
export default function Reveal({
  children,
  eager = false,
  as = 'div',
  className,
}: RevealProps) {
  const [shown, setShown] = useState(eager);
  const [hiddenAs, setHiddenAs] = useState<HiddenVariant>('below');
  const [delay, setDelay] = useState(0);
  const Component = as === 'li' ? motion.li : motion.div;

  return (
    <Component
      className={className}
      variants={variants}
      initial={eager ? false : 'below'}
      animate={shown ? 'visible' : hiddenAs}
      transition={{ duration: 0.3, ease: 'easeOut', delay }}
      viewport={{ margin: '0px 0px -60px 0px' }}
      onViewportEnter={() => {
        setDelay(claimDelay());
        setShown(true);
      }}
      // motion only reports a leave after an enter, so eager content is
      // never hidden before it has actually been on screen
      onViewportLeave={(entry) => {
        setHiddenAs(
          entry && entry.boundingClientRect.top < 0 ? 'above' : 'below',
        );
        setDelay(0);
        setShown(false);
      }}
    >
      {children}
    </Component>
  );
}
