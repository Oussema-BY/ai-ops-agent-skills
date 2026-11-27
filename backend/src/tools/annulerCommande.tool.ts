// =============================================================================
// TOOL: annulerCommande
// Annule une commande si et seulement si elle n'a pas encore été expédiée.
// Mirrors the original annulerCommande tool exactly.
// =============================================================================

import { tool } from 'ai';
import { z } from 'zod';
import { DB_COMMANDES } from '../db/database';

export const annulerCommande = tool({
  description: 'Annule une commande existante si et seulement si elle n a pas encore été expédiée.',
  inputSchema: z.object({
    commandeId: z
      .string()
      .regex(/^CMD-\d{4}$/, 'Format attendu : CMD-XXXX')
      .describe('Identifiant de la commande à annuler'),
    motif: z.string().min(5).describe('Raison de l annulation fournie par le client'),
  }),
  execute: async ({ commandeId, motif }) => {
    const commande = DB_COMMANDES.find((c) => c.id === commandeId);

    // Récupération d'erreur 1 : ID inexistant
    if (!commande) {
      return {
        status: 'error',
        raison: `La commande ${commandeId} n existe pas.`,
        actionCorrective: 'Vérifie la liste des commandes du client via listerCommandesClient.',
      };
    }

    // Récupération d'erreur 2 : Violation d'une règle métier d'état
    if (commande.statut === 'EXPEDIEE') {
      return {
        status: 'error',
        raison: `Impossible d annuler ${commandeId} car son statut actuel est EXPEDIEE.`,
        actionCorrective: 'Informe le client que le colis est déjà en transit et explique la procédure de retour.',
      };
    }

    commande.statut = 'ANNULEE';
    return {
      status: 'success',
      message: `La commande ${commandeId} (${commande.montant}€) a été annulée. Motif : ${motif}.`,
    };
  },
});
