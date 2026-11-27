'use client';

import { useEffect, useRef, useState } from 'react';
import { ChatApiError, sendMessage } from '@/lib/api';
import type { Message, Step } from '@/lib/types';
import { ChatInput } from './ChatInput';
import { ExamplePrompts } from './ExamplePrompts';
import { MessageBubble } from './MessageBubble';
import { StepsPanel } from './StepsPanel';

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [steps, setSteps] = useState<Step[]>([]);
  const [totalTokens, setTotalTokens] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const executePrompt = async (promptText: string, appendUserMessage: boolean) => {
    const trimmed = promptText.trim();
    if (!trimmed || isLoading) {
      return;
    }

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
      setTotalTokens(response.usage.totalTokens);
    } catch (err: unknown) {
      if (err instanceof ChatApiError && err.isAborted) {
        return;
      }

      const friendlyError =
        err instanceof ChatApiError
          ? err.message
          : 'Une erreur inattendue est survenue. Veuillez réessayer.';

      setErrorMessage(friendlyError);
      setLastFailedPrompt(trimmed);
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setIsLoading(false);
    }
  };

  const handleSend = () => {
    void executePrompt(input, true);
  };

  const handleSelectExample = (prompt: string) => {
    void executePrompt(prompt, true);
  };

  const handleRetry = () => {
    if (lastFailedPrompt) {
      void executePrompt(lastFailedPrompt, false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col lg:h-screen lg:overflow-hidden">
      <header className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 sm:px-6">
        <div>
          <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg">
            Assistant Service Client
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Gestion autonome des commandes et suivi des outils
          </p>
        </div>
      </header>

      <main className="grid flex-1 grid-cols-1 lg:min-h-0 lg:grid-cols-12">
        {/* Colonne gauche : fenêtre de chat */}
        <section
          aria-label="Conversation avec l'assistant"
          className="flex min-h-[60vh] flex-col bg-slate-50 dark:bg-slate-950 lg:col-span-7 lg:min-h-0"
        >
          <div
            aria-live="polite"
            aria-relevant="additions"
            className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6"
          >
            {messages.length === 0 ? (
              <div className="mx-auto flex h-full max-w-lg flex-col justify-center py-8">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Bienvenue dans l&apos;assistant commandes
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                    Posez une question sur une commande ou testez directement un scénario
                    ci-dessous pour visualiser les étapes d&apos;exécution de l&apos;agent.
                  </p>
                  <ExamplePrompts onSelect={handleSelectExample} disabled={isLoading} />
                </div>
              </div>
            ) : (
              messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)
            )}

            {isLoading && (
              <div className="flex justify-start" role="status" aria-label="L'assistant réfléchit">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s] dark:bg-slate-500" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s] dark:bg-slate-500" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 dark:bg-slate-500" />
                  <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                    L&apos;agent traite votre demande…
                  </span>
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200"
              >
                <span>{errorMessage}</span>
                {lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    Réessayer
                  </button>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <ChatInput
            value={input}
            onChange={setInput}
            onSubmit={handleSend}
            disabled={isLoading}
          />
        </section>

        {/* Colonne droite : panneau des étapes de l'agent */}
        <div className="min-h-[40vh] lg:col-span-5 lg:min-h-0">
          <StepsPanel steps={steps} totalTokens={totalTokens} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
}
