'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Briefcase } from 'lucide-react';
import TechPill from './TechPill';
import { ExperienceType } from '../lib/schema';

const Timeline: React.FC<{ items: ExperienceType[] }> = ({ items }) => {
  return (
    <ol className='relative flex flex-col gap-10 pl-8 md:pl-10'>
      <div
        aria-hidden
        className='absolute bottom-0 left-3 top-1 w-px bg-gradient-to-b from-blue-500/60 via-cyan-400/40 to-transparent md:left-4'
      />
      {items.map((job, index) => (
        <motion.li
          key={job.id}
          className='relative'
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
        >
          <span
            aria-hidden
            className='absolute -left-[26px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/40 bg-[#02040A] shadow-[0_0_12px_2px_rgba(34,211,238,0.35)] md:-left-[34px]'
          >
            <Briefcase className='h-3 w-3 text-cyan-300' />
          </span>

          <div className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
            <h3 className='font-display text-lg font-semibold text-slate-100'>
              {job.company}
            </h3>
            <p className='font-mono text-xs text-cyan-400/90'>{job.date}</p>
          </div>
          <p className='mt-0.5 text-sm font-medium text-blue-200'>
            {job.jobTitle}
            <span className='text-slate-500'> · {job.location}</span>
          </p>
          <p className='mt-3 text-sm leading-relaxed text-slate-300'>
            {job.description}
          </p>
          {job.tools.length > 0 && (
            <div className='mt-3 flex flex-wrap gap-1.5'>
              {job.tools.map((tool) => (
                <TechPill key={`${job.id}-${tool}`} label={tool} />
              ))}
            </div>
          )}
        </motion.li>
      ))}
    </ol>
  );
};

export default Timeline;
