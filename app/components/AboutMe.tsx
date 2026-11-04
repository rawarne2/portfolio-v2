'use client';

import React from 'react';
import Image from 'next/image';
import { Download, MapPin } from 'lucide-react';
import { SiGithub, SiLinkedin, SiMedium } from 'react-icons/si';
import Reveal from './Reveal';
import SectionShell from './SectionShell';
import { validatedData } from '../lib/data';

const linkClass = 'btn-outline px-4 py-2 text-sm';

export default function AboutMe({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLDivElement>;
}) {
  const { name, urls, aboutMeData } = validatedData;

  return (
    <SectionShell id='about-me' title='About Me' sectionRef={sectionRef}>
      <div className='flex flex-col items-center gap-10 md:flex-row md:items-start'>
        <Reveal eager className='flex shrink-0 flex-col items-center gap-3'>
          {urls.profilePic && (
            <div className='mb-1 rounded-[20px] border-2 border-link/60 p-0.5 shadow-[0_0_40px_-8px_rgb(var(--color-link)/0.39)]'>
              <Image
                unoptimized={true}
                src={urls.profilePic}
                alt={`${name} profile picture`}
                width={240}
                height={240}
                className='h-60 w-60 rounded-2xl object-cover'
                priority
              />
            </div>
          )}
          <p className='flex items-center gap-1.5 text-sm text-muted'>
            <MapPin className='h-4 w-4 text-link' aria-hidden />
            Cincinnati, Ohio
          </p>
          <p className='eyebrow text-link'>Software Engineer</p>
        </Reveal>

        <div className='flex flex-col gap-5'>
          <Reveal eager>
            <h3 className='heading-glow font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl'>
              {name}
            </h3>
          </Reveal>

          <div className='space-y-4 leading-relaxed text-fg/85'>
            {aboutMeData.map((paragraph, idx) => (
              <Reveal key={idx} eager>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal eager className='mt-1 flex flex-wrap gap-3'>
            {urls.resume && (
              <a
                href={urls.resume}
                target='_blank'
                rel='noopener noreferrer'
                download='RashaunWarnerResume.pdf'
                className='btn-signal group px-4 py-2 text-sm'
              >
                <Download
                  className='h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5'
                  aria-hidden
                />
                Resumé
              </a>
            )}
            <a
              href={urls.github}
              target='_blank'
              rel='noopener noreferrer'
              className={linkClass}
            >
              <SiGithub className='h-4 w-4' aria-hidden />
              GitHub
            </a>
            <a
              href={urls.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className={linkClass}
            >
              <SiLinkedin className='h-4 w-4' aria-hidden />
              LinkedIn
            </a>
            {urls.medium && (
              <a
                href={urls.medium}
                target='_blank'
                rel='noopener noreferrer'
                className={linkClass}
              >
                <SiMedium className='h-4 w-4' aria-hidden />
                Medium
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
