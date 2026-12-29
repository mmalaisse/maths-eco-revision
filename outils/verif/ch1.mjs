// Vérification numérique du chapitre 1 (recalcul indépendant : ensembles, tables de vérité, sommes brutes).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../../contenu/ch1/', import.meta.url));
const lire = f => readFileSync(dir + f, 'utf8').replace(/\r/g, '');
let n = 0, ko = 0;
const ok = (cond, nom) => { n++; if (!cond) { ko++; console.log('ÉCHEC', nom); } };
const eq = (a, b, nom, tol = 1e-9) => ok(Math.abs(a - b) <= tol, `${nom} : ${a} ≠ ${b}`);
const ens = (a, b) => JSON.stringify([...a].sort((x, y) => x - y)) === JSON.stringify([...b].sort((x, y) => x - y));
const union = (A, B) => [...new Set([...A, ...B])];
const inter = (A, B) => A.filter(x => B.includes(x));
const diff = (A, B) => A.filter(x => !B.includes(x));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const somme = a => a.reduce((s, x) => s + x, 0);

// Réponses déclarées dans les corrigés
const rep = {};
for (const bloc of lire('corriges.md').split(/^### /m).slice(1)) {
  const num = bloc.split('\n')[0].trim();
  const m = bloc.match(/^@reponses:(.*)$/m);
  if (m) rep[num] = m[1].split(' ; ').map(s => { const v = s.slice(s.lastIndexOf('=') + 1).trim().split('/'); return v.length === 2 ? v[0] / v[1] : +v[0]; });
}
const reponses = (num, vals, tol = 1e-9) => {
  ok((rep[num] || []).length === vals.length, `${num} nombre de réponses`);
  vals.forEach((v, i) => eq((rep[num] || [])[i], v, `${num} réponse ${i + 1}`, tol));
};

// Fiche
ok(ens(union([1, 2, 3, 4], [3, 4, 5]), [1, 2, 3, 4, 5]), 'fiche union');
ok(ens(inter([1, 2, 3, 4], [3, 4, 5]), [3, 4]), 'fiche inter');
ok(ens(diff([1, 2, 3, 4], [3, 4, 5]), [1, 2]), 'fiche A\\B');
ok(ens(diff([3, 4, 5], [1, 2, 3, 4]), [5]), 'fiche B\\A');
const dep = (x, y) => 5 * x + 10 * y;
eq(dep(4, 3), 50, 'fiche panier 1'); eq(dep(6, 3), 60, 'fiche panier 2'); eq(dep(8, 3), 70, 'fiche panier 3');
eq(somme(range(1, 100)), 5050, 'fiche somme 100');
for (const k of range(1, 200)) eq(somme(range(1, k)), k * (k + 1) / 2, 'formule somme ' + k);

// Table de vérité
const imp = (p, q) => !p || q;
for (const [p, q, a, b, c, d] of [[1, 1, 1, 1, 1, 1], [1, 0, 0, 1, 0, 0], [0, 1, 1, 0, 1, 0], [0, 0, 1, 1, 1, 1]]) {
  ok(imp(!!p, !!q) === !!a, 'table P→Q'); ok(imp(!!q, !!p) === !!b, 'table Q→P');
  ok(imp(!q, !p) === !!c, 'table contraposée'); ok((!!p === !!q) === !!d, 'table équivalence');
  ok(imp(!!p, !!q) === (!p || !!q), '1.5a'); ok(!imp(!!p, !!q) === (!!p && !q), '1.5b');
}

// 1.1
const A = range(1, 12).filter(d => 12 % d === 0), B = [2, 4, 6, 8, 10];
ok(ens(A, [1, 2, 3, 4, 6, 12]), '1.1 A');
ok(ens(union(A, B), [1, 2, 3, 4, 6, 8, 10, 12]), '1.1 union');
ok(ens(inter(A, B), [2, 4, 6]), '1.1 inter');
ok(ens(diff(A, B), [1, 3, 12]), '1.1 A\\B');
ok(ens(diff(B, A), [8, 10]), '1.1 B\\A');
reponses('1.1', [union(A, B).length, inter(A, B).length, diff(A, B).length, diff(B, A).length]);

// 1.2
const dans = (x, y) => x >= 0 && y >= 0 && 8 * x + 5 * y <= 120;
ok(dans(10, 8) && !dans(12, 5) && dans(0, 24) && !dans(-1, 3), '1.2 paniers');
reponses('1.2', [Math.max(...range(0, 200).filter(x => dans(x, 0))), Math.max(...range(0, 200).filter(y => dans(0, y)))]);

// 1.3 : grille
const grille = range(-200, 200).map(i => i / 10);
const toujours = (P, Q) => grille.every(x => imp(P(x), Q(x)));
ok(toujours(x => x > 5, x => x > 2) && !toujours(x => x > 2, x => x > 5), '1.3a');
ok(!toujours(x => x * x === 16, x => x === 4) && toujours(x => x === 4, x => x * x === 16), '1.3b');
ok(toujours(x => 2 * x - 6 === 0, x => x === 3) && toujours(x => x === 3, x => 2 * x - 6 === 0), '1.3d');

// 1.6 : recherche exhaustive sur le nombre de ménages ayant les deux
const sols = range(0, 90).filter(d => (120 - d) + (90 - d) + d + 35 === 200);
ok(sols.length === 1, '1.6 unicité');
const d = sols[0];
reponses('1.6', [200 - 35, d, 120 - d, 90 - d]);

// 1.7 et 1.8
for (const k of range(-200, 200)) ok((Math.abs(k * k) % 2 === 1) === (Math.abs(k) % 2 === 1), '1.7 parité ' + k);
for (const k of range(1, 100)) eq(somme(range(1, k).map(i => 2 * i - 1)), k * k, '1.8 rang ' + k);
reponses('1.8', [somme(range(1, 50).map(i => 2 * i - 1))]);

// 1.9
let inclus = true, egal = true;
for (const x of range(-5, 80)) for (const y of range(-5, 60)) {
  const pos = x >= 0 && y >= 0;
  const b = pos && 4 * x + 6 * y <= 240, b1 = pos && 5 * x + 6 * y <= 240, b2 = pos && 8 * x + 12 * y <= 480;
  if (b1 && !b) inclus = false;
  if (b !== b2) egal = false;
}
ok(inclus, '1.9a'); ok(egal, '1.9c'); ok(4 * 60 <= 240 && 5 * 60 > 240, '1.9b');

// 1.10
for (const r of [-2, 0, 0.5, 1.03, 3]) for (const k of range(0, 12))
  eq(somme(range(0, k).map(i => r ** i)), (r ** (k + 1) - 1) / (r - 1), `1.10 r=${r} n=${k}`, 1e-6);
let cap = 0;
for (let an = 1; an <= 10; an++) cap = cap * 1.03 + 1000;
reponses('1.10', [Math.round(cap * 100) / 100], 1e-6);

// QCM
eq(30 + 25 - 10, union(range(1, 30), range(21, 45)).length, 'QCM union');
ok(5 * 6 + 8 * 4 === 62, 'QCM panier');
eq(somme(range(1, 40)), 820, 'QCM somme 40');
eq(somme(range(1, 39)), 780, 'QCM somme 39');
ok(!toujours(x => x * x > 4, x => x > 2), 'QCM équivalence x²>4');
ok(toujours(x => x * x === 25, x => x === 5 || x === -5), 'QCM x²=25');

console.log(`ch1 : ${n} contrôles, ${ko} échecs`);
process.exit(ko ? 1 : 0);
