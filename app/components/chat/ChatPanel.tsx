'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { BotMessageSquare, Send, X } from 'lucide-react';
import type { UIMessage } from 'ai';
import MessageBubble, { TypingIndicator } from './MessageBubble';

export const SUGGESTED_QUESTIONS = [
  'What did Rashaun do at iFIT?',
  'Explain the Dynasty Dashboard architecture.',
  "What is Rashaun's experience with Python?",
  'Does Rashaun have any pets?',
];

interface ChatPanelProps {
  messages: UIMessage[];
  input: string;
  setInput: (value: string) => void;
  onSend: (text: string) => void;
  status: 'submitted' | 'streaming' | 'ready' | 'error';
  onClose: () => void;
}

const ChatPanel: React.FC<ChatPanelProps> = ({
  messages,
  input,
  setInput,
  onSend,
  status,
  onClose,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isBusy = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, status]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isBusy) return;
    onSend(trimmed);
    setInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.97 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className='fixed bottom-24 right-4 z-[70] flex h-[min(32rem,calc(100dvh-7.5rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-link/25 bg-surface/95 shadow-[0_0_60px_-12px_rgb(var(--color-link)/0.32)] backdrop-blur-xl sm:right-5'
      role='dialog'
      aria-label='AI assistant chat'
    >
      <div className='flex items-center justify-between border-b border-link/15 px-4 py-3'>
        <div className='flex items-center gap-2.5'>
          <span className='flex h-8 w-8 items-center justify-center rounded-full bg-cobalt shadow-[0_0_14px_-3px_rgb(var(--color-link)/0.56)]'>
            <BotMessageSquare className='h-4 w-4 text-white' aria-hidden />
          </span>
          <div>
            <p className='font-display text-sm font-semibold text-fg'>
              Ask me about Rashaun
            </p>
            <p className='mt-0.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-link'>
              <span
                aria-hidden
                className='h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_6px_1px_rgb(var(--color-signal)/0.49)]'
              />
              AI assistant
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label='Close chat'
          className='rounded-lg p-1.5 text-muted transition-colors hover:bg-cobalt/15 hover:text-fg'
        >
          <X className='h-4 w-4' aria-hidden />
        </button>
      </div>

      <div
        ref={scrollRef}
        className='flex grow flex-col gap-3 overflow-y-auto px-4 py-4'
      >
        {messages.length === 0 ? (
          <div className='flex grow flex-col justify-end gap-4'>
            <p className='text-sm leading-relaxed text-fg/85'>
              Hi! I&apos;m Rashaun&apos;s AI assistant. Ask me anything about
              his experience, projects, or skills, or try one of these:
            </p>
            <div className='flex flex-col gap-2'>
              {SUGGESTED_QUESTIONS.map((question) => (
                <button
                  key={question}
                  onClick={() => onSend(question)}
                  className='rounded-xl border border-link/25 bg-cobalt/[0.08] px-3.5 py-2.5 text-left text-sm text-link-soft shadow-[0_0_12px_-8px_rgb(var(--color-link)/0.63)] transition-colors duration-200 hover:border-link/60 hover:bg-cobalt/15 hover:text-fg'
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {status === 'submitted' && <TypingIndicator />}
            {status === 'error' && (
              <p className='rounded-xl border border-signal-pressed bg-ink/60 px-3.5 py-2.5 text-sm text-fg'>
                Something went wrong. Please try again.
              </p>
            )}
          </>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className='flex items-center gap-2 border-t border-link/15 p-3'
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder='Ask a question...'
          aria-label='Chat message'
          className='grow rounded-xl border border-link/20 bg-ink/60 px-3.5 py-2.5 text-sm text-fg placeholder:text-muted focus:border-link/70 focus:outline-none'
        />
        <button
          type='submit'
          disabled={isBusy || !input.trim()}
          aria-label='Send message'
          className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-signal/60 bg-signal/10 text-signal-hover shadow-[0_0_14px_-6px_rgb(var(--color-signal)/0.45)] transition-colors duration-200 enabled:hover:border-signal enabled:hover:bg-signal/[0.16] disabled:border-hairline disabled:bg-transparent disabled:text-muted disabled:shadow-none'
        >
          <Send className='h-4 w-4' aria-hidden />
        </button>
      </form>
    </motion.div>
  );
};

export default ChatPanel;
