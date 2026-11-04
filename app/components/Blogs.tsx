'use client';

import React from 'react';
import Reveal from './Reveal';
import SectionShell from './SectionShell';
import { VisitLink } from './ProjectCard';
import { validatedData } from '../lib/data';

export const Blogs = ({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLDivElement>;
}) => {
  return (
    <SectionShell id='blogs' title='Blogs' sectionRef={sectionRef}>
      <ul className='flex flex-col gap-4'>
        {validatedData.blogsData.map((blog) => (
          <Reveal
            as='li'
            key={blog.id}
            className='card p-5 hover:border-link/35 sm:p-6'
          >
            <div className='flex flex-wrap items-start justify-between gap-x-4 gap-y-3'>
              <h3 className='font-display text-lg font-semibold tracking-tight text-fg'>
                {blog.title}
              </h3>
              <VisitLink
                href={blog.url}
                label={`Visit ${blog.title} on Medium`}
              />
            </div>
            <p className='mt-2 text-sm leading-relaxed text-fg/80'>
              {blog.overview}
            </p>
            <p className='eyebrow mt-3 text-link'>Medium</p>
          </Reveal>
        ))}
      </ul>
    </SectionShell>
  );
};
