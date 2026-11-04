'use client';
import React, { ReactNode } from 'react';
import Reveal from './Reveal';
import { sections } from '../lib/schema';

export interface SectionShellProps {
  id: string;
  title: string;
  sectionRef: React.RefObject<HTMLDivElement>;
  children: ReactNode;
}

const SectionShell: React.FC<SectionShellProps> = ({
  id,
  title,
  sectionRef,
  children,
}) => {
  // the first section is above the fold: keep it visible in the server HTML
  // instead of fading in after hydration, which would delay LCP
  const isFirst = sections[0]?.id === id;

  return (
    <div id={id} ref={sectionRef} className='section scroll-mt-20 pt-8'>
      <section aria-labelledby={`${id}-heading`}>
        <Reveal eager={isFirst} className='mb-4'>
          <h2
            id={`${id}-heading`}
            className='heading-glow font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl'
          >
            {title}
          </h2>
          <span
            aria-hidden
            className='mt-2 block h-0.5 w-10 rounded-full bg-signal/80'
          />
        </Reveal>
        <Reveal eager={isFirst}>
          {/* data-field-block: the cursor field switches off over panels */}
          <div data-field-block className='panel p-6 sm:p-8 md:p-10'>
            {children}
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default SectionShell;
