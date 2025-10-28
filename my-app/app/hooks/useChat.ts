import { useState } from 'react';

export interface Message {
    role: 'user' | 'assistant';
    content: string;
}

function sanitizeClientText(input: unknown): string {
    if (typeof input !== 'string') return '';
    let s = input.replace(/<[^>]*>/g, '');
    s = s.replace(/[\u0000-\u001F\u007F]/g, '');
    s = s.replace(/\s+/g, ' ').trim();
    if (s.length > 2000) s = s.slice(0, 2000);
    return s;
}

export function useChat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function sendMessage(input: string) {
        const clean = sanitizeClientText(input);
        const newMessages: Message[] = [...messages, { role: 'user', content: clean }];
        setMessages(newMessages);
        setLoading(true);
        setError(null);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: newMessages })
            });

            if (!res.ok) {
                const txt = await res.text();
                throw new Error(txt || 'Error del servidor');
            }

            if (!res.body) {
                const data = await res.json();
                const assistantMessage = data.choices?.[0]?.message?.content || 'Sin respuesta.';
                setMessages([...newMessages, { role: 'assistant', content: assistantMessage }]);
            } else {
                setMessages(prev => [...newMessages, { role: 'assistant', content: '' }]);

                const reader = res.body.getReader();
                const decoder = new TextDecoder();
                let done = false;
                let buffer = '';

                function extractTextFromEvent(dataStr: string): string | null {
                    const i = dataStr.indexOf('{');
                    if (i === -1) return null;
                    const jsonStr = dataStr.slice(i);
                    try {
                        const parsed = JSON.parse(jsonStr);
                        const choice = parsed.choices?.[0] ?? null;
                        const delta = choice?.delta ?? choice?.message ?? null;
                        const content = delta?.content ?? delta?.text ?? null;
                        return content ?? null;
                    } catch (e) {
                        return null;
                    }
                }

                while (!done) {
                    const { value, done: streamDone } = await reader.read();
                    done = streamDone;
                    if (value) {
                        buffer += decoder.decode(value, { stream: true });
                        const parts = buffer.split('\n\n');
                        buffer = parts.pop() ?? '';

                        for (const part of parts) {
                            const dataLines = part.split('\n').filter(l => l.startsWith('data:'));
                            if (dataLines.length === 0) continue;
                            const data = dataLines.map(l => l.replace(/^data:\s?/, '')).join('\n');

                            if (data.trim() === '[DONE]') {
                                done = true;
                                break;
                            }

                            const text = extractTextFromEvent(data);
                            if (text) {
                                setMessages(prev => {
                                    const copy = [...prev];
                                    const last = copy[copy.length - 1] ?? { role: 'assistant', content: '' };
                                    copy[copy.length - 1] = {
                                        role: 'assistant',
                                        content: (last?.content ?? '') + text
                                    };
                                    return copy;
                                });
                            }
                        }
                    }
                }
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al conectar con el modelo.');
        } finally {
            setLoading(false);
        }
    }

    return {
        messages,
        loading,
        error,
        sendMessage
    };
}