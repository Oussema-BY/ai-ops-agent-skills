# AI Ops Agent Skills

Full-stack AI-powered customer support application — Gestion des Commandes & Logistique.

- **Backend**: Node.js + TypeScript + [Vercel AI SDK v5](https://sdk.vercel.ai/) (`ai@5.x`) + `@ai-sdk/google@2.x` + Zod
- **Frontend**: Next.js 14 (App Router, TypeScript strict, Tailwind CSS)

## Project Structure

```text
├── backend/
│   └── src/
│       ├── index.ts              # CLI test scenario
│       ├── server.ts             # HTTP server (POST /api/chat, GET /health)
│       ├── types/
│       │   └── skill.types.ts    # SkillModule interface
│       ├── db/
│       │   └── database.ts       # In-memory DB (clients & orders)
│       ├── tools/
│       │   ├── rechercherClient.tool.ts
│       │   ├── listerCommandesClient.tool.ts
│       │   └── annulerCommande.tool.ts
│       ├── skills/
│       │   └── commande.skill.ts
│       └── agent/
│           └── agent.engine.ts   # Orchestration engine
└── frontend/
    └── src/
        ├── app/                  # Next.js App Router pages & layout
        ├── components/           # ChatWindow, StepsPanel, StepItem, etc.
        └── lib/                  # Types & Zod-validated API client
```

## Getting Started

### 1. Backend

Create `backend/.env` with your Google Generative AI API key:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

Install dependencies and start the HTTP server (port `3001`):

```bash
cd backend
npm install
npm run dev:server
```

*(You can also run the one-shot CLI scenario with `npm run dev`.)*

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Next.js proxies `/api/chat` to `NEXT_PUBLIC_API_URL` (default `http://localhost:3001`) via `rewrites()` in `frontend/next.config.mjs`.
