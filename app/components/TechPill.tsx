import React from 'react';
import { cn } from '../lib/cn';

// A static label, not a control: it glows but has no hover state, so it never
// pretends to be clickable.
const TechPill: React.FC<{ label: string; size?: 'sm' | 'md' }> = ({
  label,
  size = 'sm',
}) => {
  return (
    <span
      className={cn(
        'pill',
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      )}
    >
      {label}
    </span>
  );
};

export default TechPill;
