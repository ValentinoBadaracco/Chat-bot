import { NextRequest, NextResponse } from 'next/server';

const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 2000;
const MAX_TOTAL_LENGTH = 20000;

function sanitizeText(input: unknown): string {
  if (typeof input !== 'string') return '';
  let s = input.replace(/<[^>]*>/g, '');
  s = s.replace(/[\u0000-\u001F\u007F]/g, '');
  s = s.replace(/\s+/g, ' ').trim();
  if (s.length > MAX_MESSAGE_LENGTH) s = s.slice(0, MAX_MESSAGE_LENGTH);
  return s;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!Array.isArray(messages)) {
      return NextResponse.json({ error: 'messages must be an array' }, { status: 400 });
    }

    if (messages.length > MAX_MESSAGES) {
      return NextResponse.json({ error: `messages exceed max count of ${MAX_MESSAGES}` }, { status: 413 });
    }

    const sanitized: Array<{ role: string; content: string }> = [];
    let totalLength = 0;

    for (const m of messages) {
      if (!m || typeof m !== 'object') {
        return NextResponse.json({ error: 'each message must be an object' }, { status: 400 });
      }
      const role = String(m.role ?? 'user');
      if (role !== 'user' && role !== 'assistant' && role !== 'system') {
        return NextResponse.json({ error: 'invalid role in messages' }, { status: 400 });
      }
      const content = sanitizeText(m.content ?? '');
      totalLength += content.length;
      if (totalLength > MAX_TOTAL_LENGTH) {
        return NextResponse.json({ error: 'messages exceed total allowed length' }, { status: 413 });
      }
      sanitized.push({ role, content });
    }

    const systemPrompt = { role: 'system', content: sanitizeText('Responde siempre en español.') };
    const messagesWithSystem = [systemPrompt, ...sanitized];

    const orRes = await fetch(`${process.env.OPENROUTER_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL,
        messages: messagesWithSystem,
        stream: true
      })
    });

    if (!orRes.ok) {
      const text = await orRes.text();
      return NextResponse.json({ error: text || 'OpenRouter error' }, { status: orRes.status });
    }

    const contentType = orRes.headers.get('content-type') || 'text/event-stream';
    return new NextResponse(orRes.body, {
      headers: { 'Content-Type': contentType }
    });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
