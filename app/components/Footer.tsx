'use client';

import React from 'react';
import { SiGithub, SiLinkedin, SiMedium } from 'react-icons/si';
import { validatedData } from '../lib/data';

const iconLinkClass =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/25 bg-blue-500/10 text-slate-300 transition-all duration-200 hover:scale-110 hover:bg-blue-500/20 hover:text-cyan-300';

export default function Footer() {
  const { name, urls } = validatedData;

  return (
    <footer className='mt-16 flex w-full flex-col items-center gap-4 border-t border-blue-500/10 py-10'>
      <div className='flex items-center gap-4'>
        {urls.github && (
          <a
            href={urls.github}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='GitHub'
            className={iconLinkClass}
          >
            <SiGithub className='h-5 w-5' aria-hidden />
          </a>
        )}
        {urls.linkedin && (
          <a
            href={urls.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='LinkedIn'
            className={iconLinkClass}
          >
            <SiLinkedin className='h-5 w-5' aria-hidden />
          </a>
        )}
        {urls.medium && (
          <a
            href={urls.medium}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Medium'
            className={iconLinkClass}
          >
            <SiMedium className='h-5 w-5' aria-hidden />
          </a>
        )}
      </div>
      <p className='font-mono text-xs text-slate-500'>
        © {new Date().getFullYear()} {name} · Built with Next.js
      </p>
    </footer>
  );
}
