import React from 'react';
import { cn } from '../lib/cn';

const TechPill: React.FC<{ label: string; size?: 'sm' | 'md' }> = ({
  label,
  size = 'sm',
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/10 font-medium text-blue-200 shadow-[0_0_12px_-6px_rgba(96,165,250,0.8)] transition-colors duration-200 hover:bg-blue-500/20',
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      )}
    >
      {label}
    </span>
  );
};

export default TechPill;
