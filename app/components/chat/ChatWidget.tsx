'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BotMessageSquare, X } from 'lucide-react';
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
    <>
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

      <motion.button
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
        aria-expanded={open}
        whileTap={{ scale: 0.92 }}
        className='fixed bottom-5 right-4 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-[0_0_28px_-4px_rgba(34,211,238,0.6)] transition-shadow duration-200 hover:shadow-[0_0_36px_-2px_rgba(34,211,238,0.8)] sm:right-5'
      >
        <AnimatePresence mode='wait' initial={false}>
          <motion.span
            key={open ? 'close' : 'open'}
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 45 }}
            transition={{ duration: 0.15 }}
            className='inline-flex items-center justify-center'
          >
            {open ? (
              <X className='h-6 w-6' aria-hidden />
            ) : (
              <BotMessageSquare className='h-6 w-6' aria-hidden />
            )}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </>
  );
}
