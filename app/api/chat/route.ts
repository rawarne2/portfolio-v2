import { convertToModelMessages, streamText, type UIMessage } from 'ai';
import { buildSystemPrompt } from '../../lib/chat-context';

export const maxDuration = 30;

const MAX_MESSAGES = 20;
const MAX_BODY_BYTES = 32_000;

export async function POST(req: Request) {
  const body = await req.text();
  if (body.length > MAX_BODY_BYTES) {
    return new Response('Request too large', { status: 413 });
  }

  let messages: UIMessage[];
  try {
    ({ messages } = JSON.parse(body) as { messages: UIMessage[] });
    if (!Array.isArray(messages) || messages.length === 0) {
      throw new Error('messages must be a non-empty array');
    }
  } catch {
    return new Response('Invalid request body', { status: 400 });
  }

  const result = streamText({
    model: 'google/gemini-2.5-flash',
    system: buildSystemPrompt(),
    messages: await convertToModelMessages(messages.slice(-MAX_MESSAGES)),
  });

  return result.toUIMessageStreamResponse();
}
