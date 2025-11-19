import React from 'react';
import { Message as MessageType } from '../hooks/useChat';

interface Props {
  message: MessageType;
}

export default function Message({ message }: Props) {
  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} px-2`}> 
      <div className={`max-w-[80%] px-4 py-2 rounded-lg shadow-sm break-words ${isUser ? 'bg-blue-600 text-white' : 'bg-white text-gray-900 border border-gray-200'}`}>
        <div className="text-xs text-gray-500 mb-1">{isUser ? 'Tú' : 'Bot'}</div>
        <div className="text-sm leading-relaxed">{message.content}</div>
      </div>
    </div>
  );
}
