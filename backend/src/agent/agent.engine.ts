// =============================================================================
// AGENT ENGINE — executerAgentAvecSkill
// Orchestration engine that runs a skill against a user prompt.
// Mirrors the original executerAgentAvecSkill function exactly.
// =============================================================================

import { generateText, stepCountIs } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { SkillModule } from '../types/skill.types';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export interface AgentStep {
  stepNumber: number;
  toolCalls: { toolName: string; input: unknown }[];
  toolResults: { toolName: string; output: unknown }[];
}

export async function executerAgentAvecSkill(promptUtilisateur: string, skill: SkillModule) {
  console.log(`\nRequête utilisateur : "${promptUtilisateur}"\n`);

  const collectedSteps: AgentStep[] = [];
  let stepCounter = 0;

  const { text, steps, usage } = await generateText({
    model: google('gemini-3.5-flash-lite'),
    system: `Tu es un assistant service client autonome et rigoureux.\n${skill.instructions}`,
    prompt: promptUtilisateur,
    tools: skill.tools,
    // Autorise jusqu'à 6 tours de raisonnement / appels d'outils / corrections d'erreurs
    stopWhen: stepCountIs(6),
    // Hook d'observabilité indispensable en production pour tracer la boucle
    onStepFinish: (step: any) => {
      const { toolCalls = [], toolResults = [] } = step;
      stepCounter += 1;
      console.log(`[Étape ${stepCounter}]`);

      const mappedCalls = toolCalls.map((call: any) => {
        console.log(`  -> Appel outil : ${call.toolName}(${JSON.stringify(call.input)})`);
        return {
          toolName: call.toolName as string,
          input: call.input as unknown,
        };
      });

      const mappedResults = toolResults.map((res: any) => {
        console.log(`  <- Résultat    : ${JSON.stringify(res.output)}`);
        return {
          toolName: res.toolName as string,
          output: res.output as unknown,
        };
      });

      collectedSteps.push({
        stepNumber: stepCounter,
        toolCalls: mappedCalls,
        toolResults: mappedResults,
      });
    },
  });

  console.log('\n--- Bilan d\'exécution ---');
  console.log(`Étapes totales : ${steps.length} | Tokens consommés : ${usage.totalTokens}`);
  console.log(`Réponse finale :\n${text}`);

  return {
    text,
    steps: collectedSteps,
    usage: { totalTokens: usage.totalTokens ?? 0 },
  };
}
