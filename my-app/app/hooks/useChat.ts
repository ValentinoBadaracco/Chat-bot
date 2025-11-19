import { useChat as useVercelChat } from 'ai/react';

export interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export function useChat() {
    const {
        messages,
        input,
        handleInputChange,
        handleSubmit,
        isLoading,
        error
    } = useVercelChat({
        api: '/api/chat',
        onError: (error: Error) => {
            console.error('Chat error:', error);
        },
    });

    return {
        messages: messages.map((m: any) => ({
            role: m.role as 'user' | 'assistant',
            content: m.content
        })),
        loading: isLoading,
        error: error?.message || null,
        input,
        handleInputChange,
        handleSubmit
    };
}