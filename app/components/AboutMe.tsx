'use client';

import React from 'react';
import Image from 'next/image';
import { Download, MapPin } from 'lucide-react';
import { SiGithub, SiLinkedin, SiMedium } from 'react-icons/si';
import SectionShell from './SectionShell';
import { validatedData } from '../lib/data';

const linkClass =
  'inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-100 transition-all duration-200 hover:scale-105 hover:bg-blue-500/20';

export default function AboutMe({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLDivElement>;
}) {
  const { name, urls, aboutMeData } = validatedData;

  return (
    <SectionShell id='about-me' title='About Me' sectionRef={sectionRef}>
      <div className='flex flex-col items-center gap-10 md:flex-row md:items-start'>
        <div className='flex shrink-0 flex-col items-center gap-4'>
          {urls.profilePic && (
            <div className='rounded-[20px] bg-gradient-to-br from-blue-500 via-sky-400 to-cyan-400 p-[2px] shadow-[0_0_40px_-8px_rgba(56,189,248,0.5)]'>
              <Image
                unoptimized={true}
                src={urls.profilePic}
                alt={`${name} profile picture`}
                width={240}
                height={240}
                className='h-60 w-60 rounded-[18px] object-cover'
                priority
              />
            </div>
          )}
          <p className='flex items-center gap-1.5 text-sm text-slate-400'>
            <MapPin className='h-4 w-4 text-cyan-400' aria-hidden />
            Cincinnati, Ohio · Remote
          </p>
        </div>

        <div className='flex flex-col gap-5'>
          <div>
            <p className='font-mono text-xs uppercase tracking-[0.25em] text-cyan-400'>
              Software Engineer
            </p>
            <h3 className='mt-2 font-display text-3xl font-semibold sm:text-4xl'>
              <span className='gradient-text'>{name}</span>
            </h3>
          </div>

          <div className='space-y-4 leading-relaxed text-slate-300'>
            {aboutMeData.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className='mt-1 flex flex-wrap gap-3'>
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
            {urls.resume && (
              <a
                href={urls.resume}
                target='_blank'
                rel='noopener noreferrer'
                download='RashaunWarnerResume.pdf'
                className='inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_18px_-4px_rgba(34,211,238,0.7)] transition-transform duration-200 hover:scale-105'
              >
                <Download className='h-4 w-4' aria-hidden />
                Resume
              </a>
            )}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
