'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionShell from './SectionShell';
import { validatedData } from '../lib/data';

export const Blogs = ({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLDivElement>;
}) => {
  return (
    <SectionShell id='blogs' title='Blogs' sectionRef={sectionRef}>
      <div className='flex flex-col gap-4'>
        {validatedData.blogsData.map((blog) => (
          <a
            key={blog.id}
            href={blog.url}
            target='_blank'
            rel='noopener noreferrer'
            className='group rounded-xl border border-blue-500/15 bg-blue-500/[0.06] p-5 transition-all duration-200 hover:border-blue-400/40 hover:bg-blue-500/10'
          >
            <div className='flex items-start justify-between gap-4'>
              <h3 className='font-display text-lg font-semibold text-slate-100 transition-colors duration-200 group-hover:text-cyan-300'>
                {blog.title}
              </h3>
              <ArrowUpRight
                className='h-5 w-5 shrink-0 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300'
                aria-hidden
              />
            </div>
            <p className='mt-2 text-sm leading-relaxed text-slate-400'>
              {blog.overview}
            </p>
            <p className='mt-3 font-mono text-xs text-cyan-400/80'>
              Read on Medium
            </p>
          </a>
        ))}
      </div>
    </SectionShell>
  );
};
