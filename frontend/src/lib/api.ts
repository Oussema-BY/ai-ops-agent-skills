import { z } from 'zod';
import type { ChatResponse } from './types';

const toolResultOutputSchema = z
  .object({
    status: z.enum(['success', 'error']),
    raison: z.string().optional(),
    actionCorrective: z.string().optional(),
  })
  .passthrough();

const toolCallSchema = z.object({
  toolName: z.string(),
  input: z.unknown(),
});

const toolResultSchema = z.object({
  toolName: z.string(),
  output: toolResultOutputSchema,
});

const stepSchema = z.object({
  stepNumber: z.number(),
  toolCalls: z.array(toolCallSchema),
  toolResults: z.array(toolResultSchema),
});

const chatResponseSchema = z.object({
  text: z.string(),
  steps: z.array(stepSchema),
  usage: z.object({
    totalTokens: z.number(),
  }),
});

const apiErrorSchema = z.object({
  error: z.string(),
});

export class ChatApiError extends Error {
  public readonly isTimeout: boolean;
  public readonly isAborted: boolean;
  public readonly statusCode?: number;

  constructor(
    message: string,
    options?: { isTimeout?: boolean; isAborted?: boolean; statusCode?: number }
  ) {
    super(message);
    this.name = 'ChatApiError';
    this.isTimeout = options?.isTimeout ?? false;
    this.isAborted = options?.isAborted ?? false;
    this.statusCode = options?.statusCode;
  }
}

const REQUEST_TIMEOUT_MS = 60_000;

/**
 * Envoie un message à l'API du backend via le proxy Next.js `/api/chat`
 * et valide la réponse avec Zod.
 */
export async function sendMessage(
  message: string,
  externalSignal?: AbortSignal
): Promise<ChatResponse> {
  const controller = new AbortController();
  let timedOut = false;

  const onExternalAbort = () => {
    controller.abort();
  };

  if (externalSignal) {
    if (externalSignal.aborted) {
      throw new ChatApiError('Requête annulée.', { isAborted: true });
    }
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
      signal: controller.signal,
    });

    let rawBody: unknown;
    try {
      rawBody = await response.json();
    } catch {
      if (!response.ok) {
        throw new ChatApiError(
          `Erreur serveur (${response.status}). Veuillez réessayer.`,
          { statusCode: response.status }
        );
      }
      throw new ChatApiError('Réponse invalide reçue du serveur.');
    }

    if (!response.ok) {
      const parsedError = apiErrorSchema.safeParse(rawBody);
      const serverMessage = parsedError.success
        ? parsedError.data.error
        : `Erreur serveur (${response.status}). Veuillez réessayer.`;
      throw new ChatApiError(serverMessage, { statusCode: response.status });
    }

    const parsed = chatResponseSchema.safeParse(rawBody);
    if (!parsed.success) {
      throw new ChatApiError(
        'Le format de la réponse du serveur est inattendu.'
      );
    }

    return parsed.data;
  } catch (err: unknown) {
    if (err instanceof ChatApiError) {
      throw err;
    }

    if (err instanceof DOMException && err.name === 'AbortError') {
      if (timedOut) {
        throw new ChatApiError(
          'La requête a expiré après 60 secondes. Le serveur met trop de temps à répondre.',
          { isTimeout: true }
        );
      }
      throw new ChatApiError('Requête annulée.', { isAborted: true });
    }

    throw new ChatApiError(
      'Impossible de joindre le serveur. Vérifiez que le backend est bien démarré.'
    );
  } finally {
    clearTimeout(timeoutId);
    externalSignal?.removeEventListener('abort', onExternalAbort);
  }
}
