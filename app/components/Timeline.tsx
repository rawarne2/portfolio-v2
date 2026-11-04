'use client';

import React from 'react';
import { Briefcase } from 'lucide-react';
import Reveal from './Reveal';
import TechPill from './TechPill';
import { cn } from '../lib/cn';
import { ExperienceType } from '../lib/schema';

// "2024 — Present" means the role is current: mark it with the live dot
const isCurrent = (date: string) => /present/i.test(date);

const Timeline: React.FC<{ items: ExperienceType[] }> = ({ items }) => {
  return (
    <ol className='relative flex flex-col gap-10 pl-8 md:pl-10'>
      <div
        aria-hidden
        className='absolute bottom-0 left-3 top-1 w-px bg-link/30 md:left-4'
      />
      {items.map((job) => (
        <Reveal as='li' key={job.id} className='relative'>
          {/* the current role's node is the orange one */}
          <span
            aria-hidden
            className={cn(
              'absolute -left-[26px] top-1 flex h-6 w-6 items-center justify-center rounded-full border bg-ink md:-left-[34px]',
              isCurrent(job.date)
                ? 'border-signal/70 shadow-[0_0_12px_1px_rgb(var(--color-signal)/0.3)]'
                : 'border-link/50 shadow-[0_0_12px_1px_rgb(var(--color-link)/0.28)]',
            )}
          >
            <Briefcase
              className={cn(
                'h-3 w-3',
                isCurrent(job.date) ? 'text-signal-hover' : 'text-link',
              )}
            />
          </span>

          <div className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
            <h3 className='font-display text-lg font-semibold text-fg'>
              {job.company}
            </h3>
            <p className='font-mono text-xs text-link'>
              {job.date}
              {isCurrent(job.date) && (
                <span className='sr-only'> (current role)</span>
              )}
            </p>
          </div>
          <p className='mt-0.5 text-sm font-medium text-link-soft'>
            {job.jobTitle}
            <span className='text-muted'> · {job.location}</span>
          </p>
          <p className='mt-3 text-sm leading-relaxed text-fg/85'>
            {job.description}
          </p>
          {job.tools.length > 0 && (
            <div className='mt-3 flex flex-wrap gap-1.5'>
              {job.tools.map((tool) => (
                <TechPill key={`${job.id}-${tool}`} label={tool} />
              ))}
            </div>
          )}
        </Reveal>
      ))}
    </ol>
  );
};

export default Timeline;
