'use client';

import React, { useState } from 'react';
import Reveal from './Reveal';
import SectionShell from './SectionShell';
import TechPill from './TechPill';
import { validatedData } from '../lib/data';
import { cn } from '../lib/cn';

const SKILL_CATEGORIES = validatedData.skillsData;

export default function Skills({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLDivElement>;
}) {
  const [activeCategory, setActiveCategory] = useState('Frontend Development');

  return (
    <SectionShell id='skills' title='Skills' sectionRef={sectionRef}>
      <Reveal>
        <div
          className='mb-8 flex flex-wrap justify-center gap-2'
          role='group'
          aria-label='Skill categories'
        >
          {Object.keys(SKILL_CATEGORIES).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={cn(
                'btn px-4 py-2 text-sm',
                activeCategory === category
                  ? 'border border-link/60 bg-cobalt text-white shadow-[0_0_18px_-4px_rgb(var(--color-link)/0.56)]'
                  : 'border border-link/30 text-fg/80 hover:border-link/60 hover:bg-cobalt/10 hover:text-fg',
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </Reveal>

      <ul className='flex flex-wrap justify-center gap-2'>
        {SKILL_CATEGORIES[activeCategory as keyof typeof SKILL_CATEGORIES].map(
          (skill, index) => (
            <Reveal as='li' key={`${activeCategory}-${skill}-${index}`}>
              <TechPill label={skill} size='md' />
            </Reveal>
          ),
        )}
      </ul>
    </SectionShell>
  );
}
