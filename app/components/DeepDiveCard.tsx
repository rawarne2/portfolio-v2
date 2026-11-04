'use client';

import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Database, FlaskConical, Plus, Sparkles, Workflow } from 'lucide-react';
import TechPill from './TechPill';
import { ProjectImages, ProjectLinks } from './ProjectCard';
import { DeepDiveType, ProjectType } from '../lib/schema';

const architectureIcons = [Workflow, Database, FlaskConical];

const DeepDiveCard: React.FC<{
  project: ProjectType & { deepDive: DeepDiveType };
}> = ({ project }) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const { deepDive } = project;

  return (
    <article className='card p-6 hover:border-link/35 sm:p-8'>
      {/* Featured Project badge hidden for now; restore by uncommenting:
      <div className='mb-4 flex items-center gap-2'>
        <span className='inline-flex items-center gap-1.5 rounded-full bg-cobalt px-3 py-1 text-xs font-semibold text-white shadow-[0_0_16px_-4px_rgb(var(--color-link)/0.56)]'>
          <Sparkles className='h-3.5 w-3.5' aria-hidden />
          Featured Project
        </span>
      </div>
      */}

      <div className='mb-3 flex flex-wrap items-center justify-between gap-3'>
        <h3 className='heading-glow font-display text-2xl font-semibold tracking-tight text-fg'>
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

      <button
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-expanded={open}
        aria-controls={panelId}
        className='mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-link/35 bg-cobalt/10 px-4 py-3 text-sm font-semibold text-link-soft shadow-[0_0_14px_-6px_rgb(var(--color-link)/0.49)] transition-colors duration-200 hover:border-link/70 hover:bg-cobalt/20 hover:text-fg'
      >
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className='inline-flex'
        >
          <Plus className='h-4 w-4' aria-hidden />
        </motion.span>
        {open ? 'Hide Architecture & Specs' : deepDive.toggleLabel}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key='deep-dive-panel'
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className='overflow-hidden'
          >
            <div className='flex flex-col gap-8 pt-8'>
              <div>
                <h4 className='mb-3 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-link'>
                  <Workflow className='h-4 w-4' aria-hidden />
                  Architecture
                </h4>
                <ul className='flex flex-col gap-3'>
                  {deepDive.architecture.map((item, index) => {
                    const Icon =
                      architectureIcons[index % architectureIcons.length];
                    return (
                      <li
                        key={index}
                        className='flex items-start gap-3 text-sm leading-relaxed text-fg/85'
                      >
                        <span className='mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-link/30 bg-cobalt/15 shadow-[0_0_10px_-4px_rgb(var(--color-link)/0.56)]'>
                          <Icon className='h-3.5 w-3.5 text-link' aria-hidden />
                        </span>
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className='rounded-xl border border-cobalt-deep bg-navy p-5'>
                <h4 className='mb-2 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-link'>
                  <Sparkles className='h-4 w-4' aria-hidden />
                  Gemini AI Integration
                </h4>
                <p className='text-sm leading-relaxed text-fg/90'>
                  {deepDive.aiIntegration}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};

export default DeepDiveCard;
