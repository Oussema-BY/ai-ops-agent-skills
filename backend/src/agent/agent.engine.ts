// =============================================================================
// AGENT ENGINE — executerAgentAvecSkill
// Orchestration engine that runs a skill against a user prompt.
// Mirrors the original executerAgentAvecSkill function exactly.
// =============================================================================

import { generateText, stepCountIs } from 'ai';
import { google } from '@ai-sdk/google';
import { SkillModule } from '../types/skill.types';

export async function executerAgentAvecSkill(promptUtilisateur: string, skill: SkillModule) {
  console.log(`\nRequête utilisateur : "${promptUtilisateur}"\n`);

  const { text, steps, usage } = await generateText({
    model: google('gemini-3.5-flash-lite'),
    system: `Tu es un assistant service client autonome et rigoureux.\n${skill.instructions}`,
    prompt: promptUtilisateur,
    tools: skill.tools,
    // Autorise jusqu'à 6 tours de raisonnement / appels d'outils / corrections d'erreurs
    stopWhen: stepCountIs(6),
    // Hook d'observabilité indispensable en production pour tracer la boucle
    onStepFinish: (step: any) => {
      const { stepNumber, toolCalls, toolResults } = step;
      console.log(`[Étape ${stepNumber}]`);
      for (const call of toolCalls) {
        console.log(`  -> Appel outil : ${call.toolName}(${JSON.stringify(call.args)})`);
      }
      for (const res of toolResults) {
        console.log(`  <- Résultat    : ${JSON.stringify(res.result)}`);
      }
    },
  });

  console.log('\n--- Bilan d\'exécution ---');
  console.log(`Étapes totales : ${steps.length} | Tokens consommés : ${usage.totalTokens}`);
  console.log(`Réponse finale :\n${text}`);
}
