'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import TechPill from './TechPill';
import { ProjectType } from '../lib/schema';
import { cn } from '../lib/cn';

const ghLinkClass =
  'inline-flex items-center gap-1.5 rounded-lg border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-100 transition-all duration-200 hover:scale-105 hover:bg-blue-500/20';
const liveLinkClass =
  'inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_0_14px_-4px_rgba(34,211,238,0.7)] transition-transform duration-200 hover:scale-105';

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
        className={ghLinkClass}
      >
        <SiGithub className='h-3.5 w-3.5' aria-hidden />
        GitHub
      </a>
    ))}
    {project.link && (
      <a
        href={project.link}
        target='_blank'
        rel='noopener noreferrer'
        className={liveLinkClass}
      >
        Live
        <ExternalLink className='h-3.5 w-3.5' aria-hidden />
      </a>
    )}
  </div>
);

export const ProjectImages: React.FC<{ project: ProjectType }> = ({
  project,
}) => {
  if (project.images.length === 0) return null;
  return (
    <div className='flex flex-col items-center justify-around gap-6 py-4 sm:flex-row sm:gap-4'>
      {project.images.slice(0, 3).map((img, index) => (
        <div
          key={index}
          className='relative aspect-[4/5] h-72 max-w-56 overflow-hidden rounded-xl border border-blue-500/20 shadow-lg shadow-black/40 transition-transform duration-300 hover:scale-[1.03]'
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
      <article className='rounded-2xl border border-blue-500/15 bg-blue-500/[0.06] p-6 transition-colors duration-200 hover:border-blue-400/30 sm:p-8'>
        <div className='mb-3 flex flex-wrap items-center justify-between gap-3'>
          <h3 className='font-display text-xl font-semibold text-slate-100'>
            {project.title}
          </h3>
          <ProjectLinks project={project} />
        </div>
        <p className='mb-4 leading-relaxed text-slate-300'>
          {project.description}
        </p>
        <ProjectImages project={project} />
        <div className='mt-4 flex flex-wrap gap-1.5'>
          {project.technologies.map((tech) => (
            <TechPill key={tech} label={tech} />
          ))}
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        'flex h-full flex-col overflow-hidden rounded-2xl border border-blue-500/15 bg-blue-500/[0.06]',
        'transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/30'
      )}
    >
      {project.images.length > 0 && (
        <div className='relative h-44 w-full'>
          <Image
            unoptimized={true}
            src={project.images[0]}
            alt={`${project.title} screenshot`}
            className='object-cover'
            fill
          />
          <div className='absolute inset-0 bg-gradient-to-t from-[#02040A]/70 to-transparent' />
        </div>
      )}
      <div className='flex grow flex-col gap-3 p-5'>
        <div className='flex flex-wrap items-center justify-between gap-2'>
          <h4 className='font-display text-lg font-semibold text-slate-100'>
            {project.title}
          </h4>
          <ProjectLinks project={project} />
        </div>
        <p className='grow text-sm leading-relaxed text-slate-400'>
          {project.description}
        </p>
        <div className='flex flex-wrap gap-1.5'>
          {project.technologies.map((tech) => (
            <TechPill key={tech} label={tech} />
          ))}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
