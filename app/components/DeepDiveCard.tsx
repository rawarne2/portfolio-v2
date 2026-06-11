'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Database,
  FlaskConical,
  Plus,
  Sparkles,
  Workflow,
} from 'lucide-react';
import TechPill from './TechPill';
import { ProjectImages, ProjectLinks } from './ProjectCard';
import { DeepDiveType, ProjectType } from '../lib/schema';

const architectureIcons = [Workflow, Database, FlaskConical];

const DeepDiveCard: React.FC<{
  project: ProjectType & { deepDive: DeepDiveType };
}> = ({ project }) => {
  const [open, setOpen] = useState(false);
  const { deepDive } = project;

  return (
    <article className='rounded-2xl border border-cyan-400/30 bg-[rgba(2,6,23,0.55)] p-6 shadow-[0_0_50px_-12px_rgba(34,211,238,0.35)] sm:p-8'>
      <div className='mb-4 flex items-center gap-2'>
        <span className='inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1 text-xs font-semibold text-white'>
          <Sparkles className='h-3.5 w-3.5' aria-hidden />
          Featured Project
        </span>
      </div>

      <div className='mb-3 flex flex-wrap items-center justify-between gap-3'>
        <h3 className='font-display text-2xl font-semibold'>
          <span className='gradient-text'>{project.title}</span>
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

      <button
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-expanded={open}
        className='mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 text-sm font-semibold text-cyan-200 transition-colors duration-200 hover:bg-cyan-500/20'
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
            key='deep-dive-panel'
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className='overflow-hidden'
          >
            <div className='flex flex-col gap-8 pt-8'>
              <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
                {deepDive.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className='rounded-xl border border-blue-500/20 bg-blue-500/[0.07] p-5 text-center'
                  >
                    <p className='font-display text-3xl font-semibold'>
                      <span className='gradient-text'>{metric.value}</span>
                    </p>
                    <p className='mt-1.5 font-mono text-xs uppercase tracking-wider text-slate-400'>
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className='mb-3 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-cyan-300'>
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
                        className='flex items-start gap-3 text-sm leading-relaxed text-slate-300'
                      >
                        <span className='mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-blue-400/25 bg-blue-500/10'>
                          <Icon className='h-3.5 w-3.5 text-blue-300' aria-hidden />
                        </span>
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className='rounded-xl border border-cyan-400/20 bg-gradient-to-br from-blue-500/10 to-cyan-500/[0.07] p-5'>
                <h4 className='mb-2 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-cyan-300'>
                  <Sparkles className='h-4 w-4' aria-hidden />
                  Gemini AI Integration
                </h4>
                <p className='text-sm leading-relaxed text-slate-300'>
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
