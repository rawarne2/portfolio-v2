'use client';

import React from 'react';
import { SiGithub, SiLinkedin, SiMedium } from 'react-icons/si';
import { validatedData } from '../lib/data';

const iconLinkClass =
  'btn-outline h-10 w-10 justify-center p-0 text-fg/85';

export default function Footer() {
  const { name, urls } = validatedData;

  return (
    <footer className='mt-12 flex w-full flex-col items-center gap-4 border-t border-link/10 pb-28 pt-10 sm:pb-12'>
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
      <p className='font-mono text-xs text-muted'>
        © {new Date().getFullYear()} {name} · Built with Next.js
      </p>
    </footer>
  );
}
