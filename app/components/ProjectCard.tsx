'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import TechPill from './TechPill';
import { ProjectType } from '../lib/schema';

// arrow nudges toward the corner on hover: says "opens elsewhere"
export const VisitLink: React.FC<{
  href: string;
  /** visible button text */
  text?: string;
  /** accessible name; must start with the visible text */
  label?: string;
  size?: 'sm' | 'md';
}> = ({ href, text = 'Visit', label, size = 'sm' }) => (
  <a
    href={href}
    target='_blank'
    rel='noopener noreferrer'
    aria-label={label}
    className={
      size === 'sm'
        ? 'btn-cobalt group/visit px-3 py-1.5 text-xs'
        : 'btn-cobalt group/visit px-4 py-2 text-sm'
    }
  >
    {text}
    <ArrowUpRight
      className='h-3.5 w-3.5 transition-transform duration-200 group-hover/visit:-translate-y-0.5 group-hover/visit:translate-x-0.5'
      aria-hidden
    />
  </a>
);

export const ProjectLinks: React.FC<{ project: ProjectType }> = ({
  project,
}) => (
  <div className='flex shrink-0 flex-wrap items-center gap-2'>
    {project.github.map((repo) => (
      <a
        key={repo}
        href={repo}
        target='_blank'
        rel='noopener noreferrer'
        className='btn-outline px-3 py-1.5 text-xs'
      >
        <SiGithub className='h-3.5 w-3.5' aria-hidden />
        GitHub
      </a>
    ))}
    {project.link && <VisitLink href={project.link} text={project.linkLabel} />}
  </div>
);

export const ProjectImages: React.FC<{ project: ProjectType }> = ({
  project,
}) => {
  if (project.images.length === 0) return null;
  return (
    <div className='flex flex-col items-center justify-center gap-6 py-4 sm:flex-row sm:gap-5'>
      {project.images.slice(0, 3).map((img, index) => (
        <div
          key={index}
          className='relative aspect-[4/5] h-72 max-w-56 overflow-hidden rounded-xl border border-link/20 bg-ink shadow-lg shadow-black/40 transition-[border-color,box-shadow] duration-300 hover:border-link/50 hover:shadow-[0_0_28px_-8px_rgb(var(--color-link)/0.42)]'
        >
          <Image
            unoptimized={true}
            src={img}
            alt={`${project.title} screenshot ${index + 1}`}
            className='object-cover'
            fill
          />
        </div>
      ))}
    </div>
  );
};

const ProjectCard: React.FC<{ project: ProjectType; featured?: boolean }> = ({
  project,
  featured = false,
}) => {
  if (featured) {
    return (
      <article className='card p-6 hover:border-link/35 sm:p-8'>
        <div className='mb-3 flex flex-wrap items-center justify-between gap-3'>
          <h3 className='font-display text-xl font-semibold tracking-tight text-fg'>
            {project.title}
          </h3>
          <ProjectLinks project={project} />
        </div>
        <p className='mb-4 leading-relaxed text-fg/85'>{project.description}</p>
        <ProjectImages project={project} />
        <div className='mt-4 flex flex-wrap justify-center gap-1.5'>
          {project.technologies.map((tech) => (
            <TechPill key={tech} label={tech} />
          ))}
        </div>
      </article>
    );
  }

  return (
    <article className='card flex h-full flex-col overflow-hidden hover:border-link/35'>
      {project.images.length > 0 && (
        <div className='relative h-44 w-full border-b border-link/15 bg-ink'>
          <Image
            unoptimized={true}
            src={project.images[0]}
            alt={`${project.title} screenshot`}
            className='object-cover'
            fill
          />
        </div>
      )}
      <div className='flex grow flex-col gap-3 p-5'>
        <div className='flex flex-wrap items-center justify-between gap-2'>
          <h4 className='font-display text-lg font-semibold tracking-tight text-fg'>
            {project.title}
          </h4>
          <ProjectLinks project={project} />
        </div>
        <p className='grow text-sm leading-relaxed text-fg/80'>
          {project.description}
        </p>
        <div className='flex flex-wrap justify-center gap-1.5'>
          {project.technologies.map((tech) => (
            <TechPill key={tech} label={tech} />
          ))}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
