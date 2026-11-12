'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import TechPill from './TechPill';
import { cn } from '../lib/cn';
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

const imageFrameClass =
  'relative aspect-[4/5] max-w-56 overflow-hidden rounded-xl border border-link/20 bg-ink shadow-lg shadow-black/40 transition-[border-color,box-shadow] duration-300 hover:border-link/50 hover:shadow-[0_0_28px_-8px_rgb(var(--color-link)/0.42)] md:h-72';

export const ProjectImages: React.FC<{ project: ProjectType }> = ({
  project,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const images = project.images.slice(0, 3);
  const carousel = images.length > 1;

  useEffect(() => {
    if (!carousel) return;
    const media = window.matchMedia('(min-width: 768px)');
    const reset = () => {
      if (!media.matches || !scrollerRef.current) return;
      scrollerRef.current.scrollLeft = 0;
      setActiveIndex(0);
    };
    media.addEventListener('change', reset);
    return () => {
      media.removeEventListener('change', reset);
      cancelAnimationFrame(scrollFrame.current);
    };
  }, [carousel]);

  if (images.length === 0) return null;

  const syncActiveIndex = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const slides = el.querySelectorAll<HTMLElement>('[data-slide]');
    let closest = 0;
    let best = Infinity;
    slides.forEach((slide, index) => {
      const distance = Math.abs(slide.offsetLeft - el.scrollLeft);
      if (distance < best) {
        best = distance;
        closest = index;
      }
    });
    setActiveIndex((current) => (current === closest ? current : closest));
  };

  const scrollToIndex = (index: number) => {
    const el = scrollerRef.current;
    const slide = el?.querySelectorAll<HTMLElement>('[data-slide]')[index];
    if (!el || !slide) return;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    el.scrollTo({
      left: slide.offsetLeft,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    scrollToIndex(
      Math.min(images.length - 1, Math.max(0, activeIndex + delta)),
    );
  };

  return (
    <div className='py-4'>
      <div
        ref={scrollerRef}
        onScroll={
          carousel
            ? () => {
                cancelAnimationFrame(scrollFrame.current);
                scrollFrame.current = requestAnimationFrame(syncActiveIndex);
              }
            : undefined
        }
        onKeyDown={carousel ? onKeyDown : undefined}
        tabIndex={carousel ? 0 : undefined}
        role={carousel ? 'region' : undefined}
        aria-roledescription={carousel ? 'carousel' : undefined}
        aria-label={carousel ? `${project.title} screenshots` : undefined}
        className={cn(
          'flex items-center justify-center',
          carousel
            ? 'w-full min-w-0 snap-x snap-mandatory justify-start gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:snap-none md:justify-center md:gap-5 md:overflow-visible [&::-webkit-scrollbar]:hidden'
            : 'gap-6 sm:gap-5',
        )}
      >
        {images.map((img, index) => (
          <div
            key={index}
            data-slide={carousel ? '' : undefined}
            className={cn(
              imageFrameClass,
              carousel
                ? 'w-[82%] shrink-0 snap-start md:w-auto md:shrink md:snap-align-none'
                : 'h-72',
            )}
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
        {carousel && (
          <div
            aria-hidden
            className='shrink-0 md:hidden'
            style={{ width: 'max(18%, calc(100% - 14rem))' }}
          />
        )}
      </div>
      {carousel && (
        <div className='mt-3 flex items-center justify-center md:hidden'>
          {images.map((_, index) => (
            <button
              key={index}
              type='button'
              aria-label={`Show screenshot ${index + 1} of ${images.length}`}
              aria-current={activeIndex === index ? 'true' : undefined}
              onClick={() => scrollToIndex(index)}
              className='flex h-6 w-6 items-center justify-center'
            >
              <span
                aria-hidden
                className={cn(
                  'h-1.5 rounded-full transition-[width,background-color] duration-200',
                  activeIndex === index ? 'w-5 bg-signal' : 'w-1.5 bg-subtle',
                )}
              />
            </button>
          ))}
        </div>
      )}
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
