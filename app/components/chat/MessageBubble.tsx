'use client';

import React from 'react';
import type { UIMessage } from 'ai';
import { cn } from '../../lib/cn';

const MessageBubble: React.FC<{ message: UIMessage }> = ({ message }) => {
  const text = message.parts
    .filter((part) => part.type === 'text')
    .map((part) => part.text)
    .join('');

  if (!text) return null;

  const isUser = message.role === 'user';

  return (
    <div className={cn('flex', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
          isUser
            ? 'rounded-br-md bg-cobalt text-white shadow-[0_0_14px_-6px_rgb(var(--color-link)/0.56)]'
            : 'rounded-bl-md border border-link/20 bg-cobalt/[0.08] text-fg'
        )}
      >
        {text}
      </div>
    </div>
  );
};

export const TypingIndicator = () => (
  <div className='flex justify-start'>
    <div className='flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-link/20 bg-cobalt/[0.08] px-4 py-3'>
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          className='h-1.5 w-1.5 animate-pulse rounded-full bg-link'
          style={{ animationDelay: `${dot * 200}ms` }}
        />
      ))}
    </div>
  </div>
);

export default MessageBubble;
