// =============================================================================
// ENTRY POINT — index.ts
// Runs the multi-turn test scenario.
// Mirrors the original scenario block exactly.
// =============================================================================

import 'dotenv/config';
import { executerAgentAvecSkill } from './agent/agent.engine';
import { commandeSkill } from './skills/commande.skill';

// =============================================================================
// SCÉNARIO DE TEST MULTI-TOURS + RÉCUPÉRATION D'ERREUR MÉTIER
// =============================================================================
// L'agent va devoir :
// 1. Chercher "Sophie Martin" -> obtenir CLI-101
// 2. Lister ses commandes -> voir CMD-5001 (EN_PREPARATION) et CMD-5002 (EXPEDIEE)
// 3. Tenter d'annuler CMD-5002 -> recevoir une erreur métier -> adapter sa réponse
// 4. Annuler CMD-5001 avec succès
executerAgentAvecSkill(
  'Bonjour, je suis Sophie Martin. Je veux annuler toutes mes commandes en cours parce que je déménage.',
  commandeSkill
);
