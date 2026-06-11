'use client';

import React, { useState } from 'react';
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
      <div className='mb-8 flex flex-wrap justify-center gap-2'>
        {Object.keys(SKILL_CATEGORIES).map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105',
              activeCategory === category
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_0_18px_-4px_rgba(34,211,238,0.7)]'
                : 'border border-blue-400/30 text-slate-300 hover:bg-blue-500/10 hover:text-white'
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <ul className='flex flex-wrap justify-center gap-2'>
        {SKILL_CATEGORIES[
          activeCategory as keyof typeof SKILL_CATEGORIES
        ].map((skill, index) => (
          <li key={`${skill}-${index}`}>
            <TechPill label={skill} size='md' />
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
