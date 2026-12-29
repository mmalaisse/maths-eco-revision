// Refait en parallèle les calculs des neuf chapitres : node outils/verif/tout.mjs
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const lancer = (n) => new Promise((ok) => {
  const p = spawn(process.execPath, [fileURLToPath(new URL(`ch${n}.mjs`, import.meta.url))]);
  let sortie = ''; p.stdout.on('data', (d) => { sortie += d; }); p.stderr.on('data', (d) => { sortie += d; });
  p.on('close', (code) => { const rate = code !== 0 || !/\b0 échecs?\b/.test(sortie); console.log(rate ? sortie : sortie.trim().split('\n').at(-1)); ok(rate); });
});
const rates = (await Promise.all([1, 2, 3, 4, 5, 6, 7, 8, 9].map(lancer))).filter(Boolean).length;
if (rates) { console.log(`${rates} chapitre(s) à revoir`); process.exitCode = 1; } else console.log('Tous les calculs sont justes');
