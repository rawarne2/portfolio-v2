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
        className='border-b border-blue-500/15 bg-[#02040A]/70 backdrop-blur-lg'
      >
        <div className='mx-auto flex h-16 max-w-screen-lg items-center justify-between px-4 sm:px-6'>
          <Link
            href='#about-me'
            scroll={false}
            onClick={() => handleNavClick('about-me')}
            className='font-display text-lg font-semibold tracking-tight'
          >
            <span className='gradient-text'>{validatedData.name}</span>
          </Link>

          <div className='hidden items-center gap-1 md:flex'>
            {sections.map((section) => (
              <Link
                key={`${section.id}-nav`}
                href={`#${section.id}`}
                scroll={false}
                onClick={() => handleNavClick(section.id)}
                className={cn(
                  'relative px-3 py-2 text-sm font-medium transition-colors duration-200',
                  activeSection === section.id
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:text-white'
                )}
              >
                {section.title}
                {activeSection === section.id && (
                  <motion.span
                    layoutId='nav-underline'
                    className='absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-blue-400 to-cyan-300'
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
                className='ml-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-1.5 text-sm font-semibold text-white shadow-[0_0_18px_-4px_rgba(34,211,238,0.7)] transition-transform duration-200 hover:scale-105'
              >
                {link.title}
                <ExternalLink className='h-3.5 w-3.5' aria-hidden />
              </a>
            ))}
          </div>

          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className='inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-slate-200 transition-colors hover:bg-blue-500/20 md:hidden'
          >
            {menuOpen ? <X className='h-5 w-5' /> : <Menu className='h-5 w-5' />}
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
            className='fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col items-center gap-1 overflow-y-auto bg-[#02040A]/95 px-6 pt-10 backdrop-blur-xl md:hidden'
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
                    ? 'bg-blue-500/15 text-cyan-300'
                    : 'text-slate-200 hover:bg-blue-500/10 hover:text-white'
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
                className='mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-3 font-display text-lg font-semibold text-white shadow-[0_0_24px_-6px_rgba(34,211,238,0.8)]'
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
