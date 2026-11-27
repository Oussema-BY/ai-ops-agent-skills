// =============================================================================
// SKILL: commandeSkill
// Assembles the GestionCommandesSkill from individual tools.
// Mirrors the original commandeSkill constant exactly.
// =============================================================================

import { SkillModule } from '../types/skill.types';
import { rechercherClient } from '../tools/rechercherClient.tool';
import { listerCommandesClient } from '../tools/listerCommandesClient.tool';
import { annulerCommande } from '../tools/annulerCommande.tool';

export const commandeSkill: SkillModule = {
  name: 'GestionCommandesSkill',
  instructions: `
    Règles métier du Skill Commandes :
    - Tu dois TOUJOURS identifier le client via 'rechercherClient' avant de consulter ou modifier ses commandes.
    - Une commande au statut 'EXPEDIEE' ne peut JAMAIS être annulée directement (propose un retour à la place).
    - Si un outil renvoie un statut 'error', lis attentivement 'actionCorrective' et corrige ton appel.
  `,
  tools: {
    rechercherClient,
    listerCommandesClient,
    annulerCommande,
  },
};
