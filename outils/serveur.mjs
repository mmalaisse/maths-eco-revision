// Petit serveur local, sans dépendance : node outils/serveur.mjs [--ouvrir]
// Il n'écoute que sur ce PC (127.0.0.1) et relaie /ollama vers l'IA locale.
import http from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const RACINE = fileURLToPath(new URL('..', import.meta.url));
const PORT = Number(process.env.PORT) || 4173;
const OLLAMA = new URL(process.env.OLLAMA_URL || 'http://127.0.0.1:11434');
const PUBLICS = ['index.html', 'css', 'js', 'vendor', 'contenu', 'slides'];
const RELAIS = { '/api/tags': 'GET', '/api/pull': 'POST', '/api/chat': 'POST' };
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.md': 'text/markdown; charset=utf-8',
  '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };

const serveur = http.createServer((req, res) => {
  // Refuse les autres sites : seul ce site, ouvert sur ce PC, peut parler au serveur.
  const hote = (req.headers.host || '').replace(/:\d+$/, '');
  if (!['localhost', '127.0.0.1'].includes(hote) || (req.headers.origin && req.headers.origin !== `http://${req.headers.host}`)) return finir(res, 403, 'Accès refusé');
  let chemin;
  try { chemin = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return finir(res, 400, 'Adresse illisible'); }
  if (chemin.startsWith('/ollama/')) return relayer(req, res, chemin.slice(7));
  if (req.method !== 'GET' && req.method !== 'HEAD') return finir(res, 405, 'Méthode refusée');
  const relatif = normalize(chemin === '/' ? 'index.html' : chemin.slice(1));
  if (!PUBLICS.includes(relatif.split(sep)[0])) return finir(res, 404, 'Introuvable');
  const fichier = join(RACINE, relatif);
  let info; try { info = statSync(fichier); } catch { /* absent */ }
  if (!info?.isFile()) return finir(res, 404, 'Introuvable');
  res.writeHead(200, { 'Content-Type': TYPES[extname(fichier)] || 'application/octet-stream', 'Content-Length': info.size, 'Cache-Control': 'no-cache' });
  if (req.method === 'HEAD') return res.end();
  createReadStream(fichier).pipe(res);
});
function finir(res, code, texte) { res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(texte); }
function relayer(req, res, chemin) {
  if (RELAIS[chemin] !== req.method) return finir(res, 404, 'Introuvable');
  const vers = http.request({ hostname: OLLAMA.hostname, port: OLLAMA.port, path: chemin, method: req.method, headers: { 'Content-Type': 'application/json' } }, (r) => {
    res.writeHead(r.statusCode, { 'Content-Type': r.headers['content-type'] || 'application/json' }); r.pipe(res);
  });
  vers.on('error', () => { if (!res.headersSent) finir(res, 502, JSON.stringify({ error: 'Ollama n’est pas lancé.' })); else res.end(); });
  res.on('close', () => vers.destroy()); // « Arrêter » dans le site arrête aussi l'IA
  req.pipe(vers);
}
const ouvrir = () => { if (process.argv.includes('--ouvrir')) spawn('cmd', ['/c', 'start', '', `http://localhost:${PORT}`], { detached: true, stdio: 'ignore' }).unref(); };
serveur.on('error', (e) => {
  if (e.code !== 'EADDRINUSE') throw e;
  console.log(`Le site tourne déjà sur http://localhost:${PORT}`); ouvrir();
});
serveur.listen(PORT, '127.0.0.1', () => { console.log(`Site ouvert sur http://localhost:${PORT}\nLaisse cette fenêtre ouverte pendant que tu étudies.`); ouvrir(); });
