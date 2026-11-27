// =============================================================================
// TOOL: rechercherClient
// Recherche un client par son nom complet ou son email.
// Mirrors the original rechercherClient tool exactly.
// =============================================================================

import { tool } from 'ai';
import { z } from 'zod';
import { DB_CLIENTS } from '../db/database';

export const rechercherClient = tool({
  description: 'Recherche un client par son nom complet ou son email pour obtenir son identifiant unique (CLI-XXX).',
  inputSchema: z.object({
    requete: z.string().min(2).describe('Nom ou adresse email du client'),
  }),
  execute: async ({ requete }) => {
    const terme = requete.toLowerCase();
    const clientTrouve = DB_CLIENTS.find(
      (c) => c.nom.toLowerCase().includes(terme) || c.email.toLowerCase().includes(terme)
    );

    if (!clientTrouve) {
      return {
        status: 'error',
        raison: `Aucun client trouvé correspondant à "${requete}".`,
        actionCorrective: 'Demande à l utilisateur de préciser son adresse email exacte.',
      };
    }

    return { status: 'success', client: clientTrouve };
  },
});
