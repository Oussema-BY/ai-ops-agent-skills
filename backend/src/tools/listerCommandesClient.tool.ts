// =============================================================================
// TOOL: listerCommandesClient
// Récupère l'historique des commandes d'un client via son clientId.
// Mirrors the original listerCommandesClient tool exactly.
// =============================================================================

import { tool } from 'ai';
import { z } from 'zod';
import { DB_COMMANDES } from '../db/database';

export const listerCommandesClient = tool({
  description: 'Récupère l historique des commandes d un client à partir de son clientId.',
  inputSchema: z.object({
    clientId: z
      .string()
      .regex(/^CLI-\d{3}$/, 'Format attendu : CLI-XXX')
      .describe('Identifiant unique du client (ex: CLI-101)'),
  }),
  execute: async ({ clientId }) => {
    const commandes = DB_COMMANDES.filter((cmd) => cmd.clientId === clientId);
    return {
      status: 'success',
      total: commandes.length,
      commandes,
    };
  },
});
