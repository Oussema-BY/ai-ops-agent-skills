'use client';

import { useEffect, useRef, useState } from 'react';
import { ChatApiError, sendMessage } from '@/lib/api';
import type { Message, Step } from '@/lib/types';
import { ChatInput } from './ChatInput';
import { ExamplePrompts } from './ExamplePrompts';
import { Logo } from './Logo';
import { MessageBubble } from './MessageBubble';

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [_steps, setSteps] = useState<Step[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    return () => { abortControllerRef.current?.abort(); };
  }, []);

  const executePrompt = async (promptText: string, appendUserMessage: boolean) => {
    const trimmed = promptText.trim();
    if (!trimmed || isLoading) return;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setErrorMessage(null);
    setLastFailedPrompt(null);
    setIsLoading(true);

    if (appendUserMessage) {
      const userMsg: Message = {
        id: crypto.randomUUID(),
        role: 'user',
        content: trimmed,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
    }

    try {
      const response = await sendMessage(trimmed, controller.signal);
      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response.text,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setSteps(response.steps);
    } catch (err: unknown) {
      if (err instanceof ChatApiError && err.isAborted) return;
      const friendly =
        err instanceof ChatApiError
          ? err.message
          : 'Une erreur inattendue est survenue. Veuillez réessayer.';
      setErrorMessage(friendly);
      setLastFailedPrompt(trimmed);
    } finally {
      if (abortControllerRef.current === controller) abortControllerRef.current = null;
      setIsLoading(false);
    }
  };

  const handleSend = () => void executePrompt(input, true);
  const handleSelectExample = (prompt: string) => void executePrompt(prompt, true);
  const handleRetry = () => { if (lastFailedPrompt) void executePrompt(lastFailedPrompt, false); };

  const isEmpty = messages.length === 0;

  return (
    <div className="flex h-screen flex-col bg-gradient-to-b from-sky-50 via-white to-white">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="flex shrink-0 items-center justify-center border-b border-sky-100 bg-white/80 py-3.5 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <Logo size="sm" />
          <div>
            <p className="text-sm font-semibold leading-tight text-slate-800">Assistant Service Client</p>
            <p className="text-xs text-sky-500">Gestion des commandes</p>
          </div>
        </div>
      </header>

      {/* ── Messages ───────────────────────────────────────────────────── */}
      <main
        aria-live="polite"
        aria-label="Conversation"
        className="scrollbar-thin flex-1 overflow-y-auto py-6"
      >
        {isEmpty ? (
          /* Welcome screen */
          <div className="flex h-full flex-col items-center justify-center px-4 text-center">
            <Logo size="lg" />
            <h1 className="mt-6 text-2xl font-semibold text-slate-800">Comment puis-je vous aider ?</h1>
            <p className="mt-2 max-w-sm text-sm text-slate-500">
              Je suis votre assistant pour la gestion des commandes. Posez votre question ou choisissez un exemple ci-dessous.
            </p>
            <ExamplePrompts onSelect={handleSelectExample} disabled={isLoading} />
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-2">
            {messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex items-start gap-3 px-4 py-1" role="status" aria-label="L'assistant réfléchit">
                <Logo size="sm" />
                <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-sky-100 bg-white px-5 py-4 shadow-sm">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-sky-400 [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-sky-400 [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-sky-400" />
                </div>
              </div>
            )}

            {/* Error banner */}
            {errorMessage && (
              <div role="alert" className="mx-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                <span>{errorMessage}</span>
                {lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    Réessayer
                  </button>
                )}
              </div>
            )}
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* ── Input ──────────────────────────────────────────────────────── */}
      <ChatInput value={input} onChange={setInput} onSubmit={handleSend} disabled={isLoading} />
    </div>
  );
}
