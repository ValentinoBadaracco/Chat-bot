'use client'
import { useChat } from "../hooks/useChat";
import { useRef, useEffect } from "react";
import Message from "./Message";
import Link from "next/link";

export default function Chat() {
  const { messages, loading, error, input, handleInputChange, handleSubmit } = useChat();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading]);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <div className="w-full max-w-3xl mx-auto flex flex-col h-screen">
        <header className="px-4 py-4 border-b bg-white flex justify-between items-center">
          <h1 className="text-lg font-semibold">📚 Book Advisor AI</h1>
          <Link 
            href="/profile" 
            className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
          >
            Ver Mi Perfil
          </Link>
        </header>

  <div ref={containerRef} className="flex-1 overflow-auto p-4 space-y-4 bg-white">
          {messages.length === 0 && (
            <div className="text-gray-400 text-center text-lg mt-8">¡Empieza la conversación!</div>
          )}

          {messages.map((msg: any, idx: number) => (
            <Message key={idx} message={msg} />
          ))}

          {loading && (
            <div className="text-center text-sm text-gray-500">El bot está escribiendo...</div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="px-4 py-3 bg-white border-t">
          <div className="max-w-3xl mx-auto flex gap-2 items-center">
            <input
              aria-label="Escribe tu mensaje"
              type="text"
              value={input}
              onChange={handleInputChange}
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
              disabled={loading}
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg disabled:opacity-50"
              disabled={loading || !input.trim()}
            >
              Enviar
            </button>
          </div>
          {error && <div className="text-red-500 mt-2 text-sm">{error}</div>}
        </form>
      </div>
    </main>
  );
}
