// =============================================================================
// SKILL TYPE — shared interface used across all skill modules
// Mirrors the original SkillModule interface exactly.
// =============================================================================

export interface SkillModule {
  name: string;
  instructions: string;
  tools: Record<string, any>;
}
