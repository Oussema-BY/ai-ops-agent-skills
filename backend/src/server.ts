import 'dotenv/config';
import http from 'node:http';
import { executerAgentAvecSkill } from './agent/agent.engine';
import { commandeSkill } from './skills/commande.skill';

const PORT = Number(process.env.PORT ?? 3001);

function sendJson(res: http.ServerResponse, statusCode: number, data: unknown) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readJsonBody(req: http.IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf-8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Corps JSON invalide.'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/health') {
    sendJson(res, 200, { status: 'ok' });
    return;
  }

  if (req.method === 'POST' && req.url === '/api/chat') {
    let body: unknown;
    try {
      body = await readJsonBody(req);
    } catch {
      sendJson(res, 400, { error: 'Le corps de la requête doit être un JSON valide.' });
      return;
    }

    const message = (body as { message?: unknown })?.message;
    if (typeof message !== 'string' || message.trim().length === 0) {
      sendJson(res, 400, { error: 'Le champ "message" est requis et doit être une chaîne non vide.' });
      return;
    }

    try {
      const result = await executerAgentAvecSkill(message.trim(), commandeSkill);
      sendJson(res, 200, result);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Erreur interne du serveur.';
      console.error('[/api/chat]', err);
      sendJson(res, 500, { error: errorMsg });
    }
    return;
  }

  sendJson(res, 404, { error: 'Route non trouvée.' });
});

server.listen(PORT, () => {
  console.log(`\n Serveur backend actif sur http://localhost:${PORT}`);
  console.log(`   POST http://localhost:${PORT}/api/chat\n`);
});
