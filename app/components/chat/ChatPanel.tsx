'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Send, Sparkles, X } from 'lucide-react';
import type { UIMessage } from 'ai';
import MessageBubble, { TypingIndicator } from './MessageBubble';

export const SUGGESTED_QUESTIONS = [
  'What did Rashaun do at iFIT?',
  'Explain the Dynasty Dashboard architecture.',
  "What is Rashaun's experience with Python?",
  'Tell me about his dog, Nala.',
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
      className='fixed bottom-24 right-4 z-[70] flex h-[min(32rem,calc(100dvh-7.5rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-blue-500/25 bg-[rgba(2,6,23,0.92)] shadow-[0_0_60px_-12px_rgba(34,211,238,0.45)] backdrop-blur-xl sm:right-5'
      role='dialog'
      aria-label='AI assistant chat'
    >
      <div className='flex items-center justify-between border-b border-blue-500/15 px-4 py-3'>
        <div className='flex items-center gap-2.5'>
          <span className='flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500'>
            <Sparkles className='h-4 w-4 text-white' aria-hidden />
          </span>
          <div>
            <p className='font-display text-sm font-semibold text-slate-100'>
              Ask me about Rashaun
            </p>
            <p className='font-mono text-[10px] uppercase tracking-wider text-cyan-400/80'>
              AI assistant · Gemini
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label='Close chat'
          className='rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-blue-500/10 hover:text-white'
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
            <p className='text-sm leading-relaxed text-slate-300'>
              Hi! I&apos;m Rashaun&apos;s AI assistant. Ask me anything about
              his experience, projects, or skills — or try one of these:
            </p>
            <div className='flex flex-col gap-2'>
              {SUGGESTED_QUESTIONS.map((question) => (
                <button
                  key={question}
                  onClick={() => onSend(question)}
                  className='rounded-xl border border-blue-400/25 bg-blue-500/[0.08] px-3.5 py-2.5 text-left text-sm text-blue-100 transition-all duration-200 hover:border-cyan-400/40 hover:bg-blue-500/15'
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
              <p className='rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-200'>
                Something went wrong. Please try again.
              </p>
            )}
          </>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className='flex items-center gap-2 border-t border-blue-500/15 p-3'
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder='Ask a question...'
          aria-label='Chat message'
          className='grow rounded-xl border border-blue-500/20 bg-blue-500/[0.06] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none'
        />
        <button
          type='submit'
          disabled={isBusy || !input.trim()}
          aria-label='Send message'
          className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white transition-all duration-200 enabled:hover:scale-105 disabled:opacity-40'
        >
          <Send className='h-4 w-4' aria-hidden />
        </button>
      </form>
    </motion.div>
  );
};

export default ChatPanel;
