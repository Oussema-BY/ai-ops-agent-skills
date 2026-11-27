# AI Ops Agent Skills

Backend service for AI-powered customer support — Gestion des Commandes & Logistique.

Built with [Vercel AI SDK v5](https://sdk.vercel.ai/) and `@ai-sdk/google`.

## Stack

- **Runtime**: Node.js + TypeScript
- **AI SDK**: `ai@5.x` + `@ai-sdk/google@2.x`
- **Model**: Gemini (via Google AI SDK)
- **Validation**: Zod

## Project Structure

```
backend/
└── src/
    ├── index.ts              # Entry point / test scenario
    ├── types/
    │   └── skill.types.ts    # SkillModule interface
    ├── db/
    │   └── database.ts       # In-memory DB (clients & orders)
    ├── tools/
    │   ├── rechercherClient.tool.ts
    │   ├── listerCommandesClient.tool.ts
    │   └── annulerCommande.tool.ts
    ├── skills/
    │   └── commande.skill.ts
    └── agent/
        └── agent.engine.ts   # Orchestration engine
```

## Getting Started

```bash
cd backend
npm install
npm run dev
```
