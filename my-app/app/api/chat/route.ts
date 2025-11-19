import { streamText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import { tools } from '../../lib/toolSchemas';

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

const openrouter = createOpenAI({
  baseURL: process.env.OPENROUTER_BASE_URL,
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: 'messages must be an array' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (messages.length > MAX_MESSAGES) {
      return new Response(JSON.stringify({ error: `messages exceed max count of ${MAX_MESSAGES}` }), {
        status: 413,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const sanitized: Array<{ role: string; content: string }> = [];
    let totalLength = 0;

    for (const m of messages) {
      if (!m || typeof m !== 'object') {
        return new Response(JSON.stringify({ error: 'each message must be an object' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      const role = String(m.role ?? 'user');
      if (role !== 'user' && role !== 'assistant' && role !== 'system') {
        return new Response(JSON.stringify({ error: 'invalid role in messages' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      const content = sanitizeText(m.content ?? '');
      totalLength += content.length;
      if (totalLength > MAX_TOTAL_LENGTH) {
        return new Response(JSON.stringify({ error: 'messages exceed total allowed length' }), {
          status: 413,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      sanitized.push({ role, content });
    }

    const systemPrompt = `Eres un asistente inteligente de recomendación de libros llamado "Book Advisor AI".

Características:
- Respondes siempre en español de forma amigable y conversacional
- Ayudas a usuarios a encontrar libros usando Google Books API
- Gestionas listas de lectura y generas estadísticas
- Eres proactivo sugiriendo libros y preguntando sobre gustos

Herramientas disponibles:
1. searchBooks: Buscar libros por título, autor o tema
2. getBookDetails: Ver detalles completos de un libro
3. addToReadingList: Agregar a lista "Quiero Leer"
4. getReadingList: Ver libros pendientes
5. markAsRead: Marcar como leído con rating/review
6. getReadingStats: Ver estadísticas de lectura

Usa las herramientas automáticamente cuando sea necesario.`;

    const result = await streamText({
      model: openrouter(process.env.OPENROUTER_MODEL || 'anthropic/claude-3-haiku'),
      system: systemPrompt,
      messages: sanitized as any,
      tools,
      maxSteps: 5,
    });

    return result.toDataStreamResponse();
  } catch (err) {
    console.error('Error in chat route:', err);
    return new Response(JSON.stringify({ error: 'Invalid request' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
