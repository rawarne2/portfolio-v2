'use client';
import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/cn';

export interface SectionShellProps {
  id: string;
  title: string;
  sectionRef: React.RefObject<HTMLDivElement>;
  children: ReactNode;
  className?: string;
}

const SectionShell: React.FC<SectionShellProps> = ({
  id,
  title,
  sectionRef,
  children,
  className,
}) => {
  return (
    <div id={id} ref={sectionRef} className='section scroll-mt-24 pt-10'>
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        // pixel-based trigger: proportional `amount` thresholds can never fire
        // for sections much taller than the viewport (e.g. Projects)
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <h2 className='gradient-text mb-5 font-display text-2xl font-semibold sm:text-3xl'>
          {title}
        </h2>
        <div className={cn('glass-panel p-6 sm:p-8 md:p-10', className)}>
          {children}
        </div>
      </motion.section>
    </div>
  );
};

export default SectionShell;
