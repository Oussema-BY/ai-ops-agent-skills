# Frontend — Assistant Service Client (Next.js)

Interface de chat en Next.js (App Router, TypeScript strict, Tailwind CSS) communiquant avec le backend HTTP via `POST /api/chat`.

## Prérequis

- Node.js 20+
- Le serveur backend démarré et exposant `POST /api/chat` (par défaut sur `http://localhost:3001`).

## Configuration

Copier `.env.example` vers `.env.local` si vous souhaitez personnaliser l'URL du backend :

```bash
cp .env.example .env.local
```

Variable disponible :

- `NEXT_PUBLIC_API_URL` : URL de base du backend (défaut : `http://localhost:3001`). Le serveur Next.js proxifie `/api/chat` vers `${NEXT_PUBLIC_API_URL}/api/chat` via `rewrites()` dans `next.config.mjs` afin d'éviter tout problème CORS.

## Installation et lancement

```bash
npm install
npm run dev
```

L'application est accessible sur `http://localhost:3000`.

## Scripts utiles

- `npm run build` : build de production
- `npm run lint` : vérification ESLint
- `npm run format` : formatage Prettier
