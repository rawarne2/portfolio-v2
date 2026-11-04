'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { externalLinks, sections } from '../lib/schema';
import { validatedData } from '../lib/data';
import { cn } from '../lib/cn';

const NavBar: React.FC<{
  handleHeaderClick: (sectionId: string) => void;
  activeSection: string | null;
}> = ({ handleHeaderClick, activeSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    handleHeaderClick(sectionId);
    setMenuOpen(false);
  };

  return (
    <header className='fixed inset-x-0 top-0 z-50'>
      <nav
        aria-label='Primary'
        className='border-b border-link/10 bg-ink/70 backdrop-blur-lg'
      >
        <div className='mx-auto flex h-16 max-w-screen-lg items-center justify-between px-4 sm:px-6'>
          <Link
            href='#about-me'
            scroll={false}
            onClick={() => handleNavClick('about-me')}
            className='heading-glow font-display text-lg font-semibold tracking-tight text-fg transition-colors hover:text-link'
          >
            {validatedData.name}
          </Link>

          <div className='hidden items-center gap-1 md:flex'>
            {sections.map((section) => (
              <Link
                key={`${section.id}-nav`}
                href={`#${section.id}`}
                scroll={false}
                onClick={() => handleNavClick(section.id)}
                aria-current={activeSection === section.id ? 'true' : undefined}
                className={cn(
                  'relative px-3 py-2 text-sm font-medium transition-colors duration-200',
                  activeSection === section.id
                    ? 'text-link'
                    : 'text-muted hover:text-fg',
                )}
              >
                {section.title}
                {activeSection === section.id && (
                  <motion.span
                    layoutId='nav-underline'
                    className='absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-signal shadow-[0_0_8px_rgb(var(--color-signal)/0.5)]'
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
              </Link>
            ))}
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target='_blank'
                rel='noopener noreferrer'
                className='btn-outline group ml-3 gap-1.5 px-4 py-1.5 text-sm'
              >
                {link.title}
                <ExternalLink
                  className='h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px'
                  aria-hidden
                />
              </a>
            ))}
          </div>

          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className='inline-flex h-10 w-10 items-center justify-center rounded-lg border border-link/25 bg-cobalt/10 text-fg transition-colors hover:bg-cobalt/20 md:hidden'
          >
            {menuOpen ? (
              <X className='h-5 w-5' />
            ) : (
              <Menu className='h-5 w-5' />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label='Mobile'
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className='fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col items-center gap-1 overflow-y-auto bg-ink/95 px-6 pt-10 backdrop-blur-xl md:hidden'
          >
            {sections.map((section) => (
              <Link
                key={`${section.id}-nav-mobile`}
                href={`#${section.id}`}
                scroll={false}
                onClick={() => handleNavClick(section.id)}
                className={cn(
                  'w-full max-w-xs rounded-xl px-6 py-4 text-center font-display text-xl font-semibold transition-colors',
                  activeSection === section.id
                    ? 'bg-cobalt/15 text-link'
                    : 'text-fg hover:bg-cobalt/10',
                )}
              >
                {section.title}
              </Link>
            ))}
            {externalLinks.map((link) => (
              <a
                key={`${link.href}-mobile`}
                href={link.href}
                target='_blank'
                rel='noopener noreferrer'
                onClick={() => setMenuOpen(false)}
                className='btn-outline mt-4 px-8 py-3 font-display text-lg font-semibold'
              >
                {link.title}
                <ExternalLink className='h-4 w-4' aria-hidden />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;
