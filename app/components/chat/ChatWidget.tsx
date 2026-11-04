'use client';

import React, { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BotMessageSquare } from 'lucide-react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import ChatPanel from './ChatPanel';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });

  const handleSend = (text: string) => {
    sendMessage({ text });
  };

  return (
    // mounted in layout.tsx, outside the page's MotionConfig: honour
    // prefers-reduced-motion here as well
    <MotionConfig reducedMotion='user'>
      <AnimatePresence>
        {open && (
          <ChatPanel
            messages={messages}
            input={input}
            setInput={setInput}
            onSend={handleSend}
            status={status}
            onClose={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* the robot stays on the button whether the panel is open or not;
          the panel has its own close button */}
      <motion.button
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-label={open ? 'Close chatbot' : 'Open chatbot'}
        aria-expanded={open}
        whileTap={{ scale: 0.92 }}
        className='fixed bottom-5 right-4 z-[70] flex h-12 items-center justify-center gap-2 rounded-full border border-link/50 bg-cobalt text-white shadow-[0_0_28px_-4px_rgb(var(--color-link)/0.45)] transition-[background-color,box-shadow] duration-200 hover:bg-cobalt-deep hover:shadow-[0_0_36px_-2px_rgb(var(--color-link)/0.59)] sm:right-5 pl-4 pr-5'
      >
        <BotMessageSquare className='h-5 w-5' aria-hidden />
        <span className='text-sm font-semibold'>Chatbot</span>
        <span
          aria-hidden
          className='absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-ink bg-signal shadow-[0_0_8px_1px_rgb(var(--color-signal)/0.49)]'
        />
      </motion.button>
    </MotionConfig>
  );
}
