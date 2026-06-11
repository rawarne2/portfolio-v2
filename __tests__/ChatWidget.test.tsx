import React from 'react';
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ChatWidget from '../app/components/chat/ChatWidget';
import { SUGGESTED_QUESTIONS } from '../app/components/chat/ChatPanel';

const sendMessage = jest.fn();
let mockMessages: unknown[] = [];
let mockStatus = 'ready';

jest.mock('@ai-sdk/react', () => ({
  useChat: () => ({
    messages: mockMessages,
    sendMessage,
    status: mockStatus,
  }),
}));

jest.mock('ai', () => ({
  DefaultChatTransport: jest.fn(),
}));

describe('ChatWidget', () => {
  beforeEach(() => {
    mockMessages = [];
    mockStatus = 'ready';
  });

  it('opens and closes the chat panel from the floating button', async () => {
    const user = userEvent.setup();
    render(<ChatWidget />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open AI assistant' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close chat' }));
    // AnimatePresence keeps the panel mounted until the exit animation ends
    await waitForElementToBeRemoved(() => screen.queryByRole('dialog'));
  });

  it('shows suggested question chips and sends one on click', async () => {
    const user = userEvent.setup();
    render(<ChatWidget />);
    await user.click(screen.getByRole('button', { name: 'Open AI assistant' }));

    for (const question of SUGGESTED_QUESTIONS) {
      expect(screen.getByText(question)).toBeInTheDocument();
    }

    await user.click(screen.getByText(SUGGESTED_QUESTIONS[0]));
    expect(sendMessage).toHaveBeenCalledWith({
      text: SUGGESTED_QUESTIONS[0],
    });
  });

  it('sends typed input and clears the field', async () => {
    const user = userEvent.setup();
    render(<ChatWidget />);
    await user.click(screen.getByRole('button', { name: 'Open AI assistant' }));

    const input = screen.getByLabelText('Chat message');
    await user.type(input, 'Does Rashaun know Python?');
    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(sendMessage).toHaveBeenCalledWith({
      text: 'Does Rashaun know Python?',
    });
    expect(input).toHaveValue('');
  });

  it('renders messages from the chat history', async () => {
    mockMessages = [
      {
        id: '1',
        role: 'user',
        parts: [{ type: 'text', text: 'What did Rashaun do at iFIT?' }],
      },
      {
        id: '2',
        role: 'assistant',
        parts: [{ type: 'text', text: 'He worked on an app with 6M+ users.' }],
      },
    ];
    const user = userEvent.setup();
    render(<ChatWidget />);
    await user.click(screen.getByRole('button', { name: 'Open AI assistant' }));

    expect(
      screen.getByText('What did Rashaun do at iFIT?')
    ).toBeInTheDocument();
    expect(
      screen.getByText('He worked on an app with 6M+ users.')
    ).toBeInTheDocument();
  });
});
