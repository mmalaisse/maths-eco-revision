// Vérification numérique du chapitre 3 (racines par balayage + bissection, systèmes par Gauss).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../../contenu/ch3/', import.meta.url));
const lire = f => readFileSync(dir + f, 'utf8').replace(/\r/g, '');
let n = 0, ko = 0;
const ok = (cond, nom) => { n++; if (!cond) { ko++; console.log('ÉCHEC', nom); } };
const eq = (a, b, nom, tol = 1e-6) => ok(Math.abs(a - b) <= tol, `${nom} : ${a} ≠ ${b}`);

// Toutes les racines sur [a, b] : changements de signe, points exacts et racines doubles (minimum de |f|).
function racines(f, a = -100, b = 100, pas = 0.0125) {
  const r = [], add = x => { if (!r.some(y => Math.abs(x - y) < 1e-4)) r.push(x); };
  const N = Math.round((b - a) / pas);
  for (let i = 0; i < N; i++) {
    let u = a + i * pas, v = u + pas;
    const fu = f(u), fv = f(v);
    if (!Number.isFinite(fu) || !Number.isFinite(fv)) continue;
    if (Math.abs(fu) < 1e-10) { add(u); continue; }
    if (fu * fv < 0) {
      for (let k = 0; k < 60; k++) { const m = (u + v) / 2; if (f(u) * f(m) <= 0) v = m; else u = m; }
      if (Math.abs(f((u + v) / 2)) < 1e-6) add((u + v) / 2);
    } else {
      let l = u - pas, h = v;
      for (let k = 0; k < 80; k++) { const m1 = l + (h - l) / 3, m2 = h - (h - l) / 3; if (Math.abs(f(m1)) < Math.abs(f(m2))) h = m2; else l = m1; }
      if (Math.abs(f(l)) < 1e-9) add(l);
    }
  }
  return r.sort((x, y) => x - y);
}
const memes = (r, attendu, nom) => { ok(r.length === attendu.length, `${nom} : ${r}`); attendu.forEach((v, i) => eq(r[i], v, nom, 1e-4)); };
// Système 2×2 par pivot de Gauss
function sys(a, b, e, c, d, f) {
  if (Math.abs(a) < Math.abs(c)) [a, b, e, c, d, f] = [c, d, f, a, b, e];
  const m = c / a, d2 = d - m * b, f2 = f - m * e;
  if (Math.abs(d2) < 1e-12) return Math.abs(f2) < 1e-12 ? 'infini' : 'aucune';
  const y = f2 / d2;
  return [(e - b * y) / a, y];
}

const rep = {};
for (const bloc of lire('corriges.md').split(/^### /m).slice(1)) {
  const num = bloc.split('\n')[0].trim();
  const m = bloc.match(/^@reponses:(.*)$/m);
  if (m) rep[num] = m[1].split(' ; ').map(s => { const v = s.slice(s.lastIndexOf('=') + 1).trim().split('/'); return v.length === 2 ? v[0] / v[1] : +v[0]; });
}
const reponses = (num, vals, tol = 1e-6) => {
  ok((rep[num] || []).length === vals.length, `${num} nombre de réponses`);
  vals.forEach((v, i) => eq((rep[num] || [])[i], v, `${num} réponse ${i + 1}`, tol));
};

// Fiche
memes(racines(x => (x - 1) / 2 + x / 3 - 7), [9], 'fiche fraction');
memes(racines(x => x * x - 5 * x), [0, 5], 'fiche x²=5x');
// Près d'un « trou », la recherche converge vers la valeur interdite elle-même (à 1e-8 près) : ce n'est pas une solution.
const sauf = (r, interdite) => r.filter(x => Math.abs(x - interdite) > 1e-6);
memes(sauf(racines(x => Math.abs(x - 1) < 1e-9 ? NaN : (x * x - 1) / (x - 1) - 2), 1), [], 'fiche valeur interdite');
memes(racines(x => Math.sqrt(x + 6) - x), [3], 'fiche racine');
memes(racines(x => 0.1 * x + 20 - 80, 0, 1000), [600], 'fiche impression');
const eqY = (a, b, I) => racines(Y => a + b * Y + I - Y, 0, 5000, 0.5)[0];
eq(eqY(100, 0.8, 200), 1500, 'fiche Y'); eq(100 + 0.8 * 1500, 1300, 'fiche C'); eq(eqY(100, 0.8, 210), 1550, 'fiche multiplicateur');
memes(racines(x => x * x + 6 * x + 5), [-5, -1], 'fiche complétion');
memes(racines(x => 2 * x * x - 5 * x - 3), [-0.5, 3], 'fiche 49');
memes(racines(x => 4 * x * x - 12 * x + 9), [1.5], 'fiche double');
memes(racines(x => x * x + 2 * x + 5), [], 'fiche vide');
for (const x of [-3, 0, 2.5, 7]) eq(2 * x * x - 5 * x - 3, (x - 3) * (2 * x + 1), 'fiche factorisation');
memes(racines(x => x * x - 7 * x + 10), [2, 5], 'fiche somme-produit');
memes(racines(x => x * x - x - 12), [-3, 4], 'fiche seconde racine');
const s = sys(2, 3, 18, 3, -4, -7); eq(s[0], 3, 'slide x'); eq(s[1], 4, 'slide y');
const t = sys(1, 2, 4, 1, -1, 1); eq(t[0], 2, 'sécantes x'); eq(t[1], 1, 'sécantes y');
ok(sys(1, 2, 4, 2, 4, 10) === 'aucune', 'parallèles'); ok(sys(1, 2, 4, 2, 4, 8) === 'infini', 'confondues');
const mk = sys(1, 2, 100, 1, -4, -20); eq(mk[0], 60, 'marché Q'); eq(mk[1], 20, 'marché P');

// Exercices
reponses('3.1', [racines(x => 5 * (x - 3) - 2 * (x + 4) - x - 7)[0], racines(x => (x + 2) / 3 - (x - 1) / 4 - 2)[0]]);
const a2 = racines(x => x * x - 7 * x + 12), b2 = racines(x => 2 * x * x + 3 * x - 2), c2 = racines(x => x * x - 6 * x + 9);
ok(a2.length === 2 && b2.length === 2 && c2.length === 1, '3.2 nombres');
memes(racines(x => x * x + x + 1), [], '3.2d');
reponses('3.2', [...a2, ...b2, ...c2], 1e-4);
reponses('3.3', sys(3, 2, 16, 1, -1, 2));
const p = racines(p => 120 - 4 * p - (-30 + 6 * p))[0];
reponses('3.4', [p, 120 - 4 * p]);
const [x1, x2] = racines(x => 3 * x * x - 12 * x + 5);
const c = -(2 * 4 - 10 * 2), autre = racines(x => 2 * x * x - 10 * x + c).find(x => Math.abs(x - 2) > 0.1);
reponses('3.5', [x1 + x2, x1 * x2, x1 * x1 + x2 * x2, 1 / x1 + 1 / x2, c, autre]);
memes(racines(x => x ** 3 - 4 * x), [-2, 0, 2], '3.6a');
const b6 = racines(x => Math.sqrt(2 * x + 3) - x), q = v => x => Math.abs(x - 2) < 1e-9 ? NaN : (x * x - 4) / (x - 2) - v;
const c6 = racines(q(5));
ok(b6.length === 1 && c6.length === 1, '3.6 unicité');
memes(sauf(racines(q(4)), 2), [], '3.6d');
reponses('3.6', [b6[0], c6[0]]);
for (const m of [-7, -1, 0, 2, 5]) memes(racines(x => (m * m - 9) * x - (m - 3)), [1 / (m + 3)], '3.7 m=' + m);
ok((3 * 3 - 9) === 0 && 3 - 3 === 0 && (-3) * (-3) - 9 === 0 && -3 - 3 === -6, '3.7 cas particuliers');
for (const [k, m] of [[0, 0], [3, 7], [10, -2], [9, 12]]) {
  const r = sys(1, 2, 3, 4, k, m);
  eq(r[1], (m - 12) / (k - 8), '3.8 y'); eq(r[0], 3 - 2 * (m - 12) / (k - 8), '3.8 x');
}
ok(sys(1, 2, 3, 4, 8, 12) === 'infini' && sys(1, 2, 3, 4, 8, 5) === 'aucune', '3.8b');
// 3.9 : itération du circuit revenu-dépense
const revenu = G => { let Y = 0; for (let i = 0; i < 500; i++) Y = 200 + 0.75 * (Y - 0.2 * Y) + 300 + G; return Y; };
const Y = revenu(400);
reponses('3.9', [Y, 0.2 * Y, 200 + 0.75 * 0.8 * Y, racines(G => revenu(G) - 2500, 0, 1000, 5)[0]]);
// 3.10 : profit recalculé depuis le prix et le coût, maximum par grille
const pi = q => (100 - 2 * q) * q - (200 + 20 * q);
const z = racines(pi, 0, 50), v = racines(q => pi(q) - 400, 0, 50);
let best = 0;
for (let i = 0; i <= 5000; i++) if (pi(i / 100) > pi(best)) best = i / 100;
reponses('3.10', [...z.map(x => Math.round(x * 100) / 100), ...v, pi(best), best], 1e-4);

// QCM
memes(racines(x => 4 * x - 7 - 2 * x - 9), [8], 'QCM 1');
memes(racines(x => x * x - 7 * x), [0, 7], 'QCM x²=7x');
memes(racines(x => Math.sqrt(x + 2) - x), [2], 'QCM racine');
eq((-3) ** 2 - 4 * 2 * -5, 49, 'QCM delta');
memes(racines(x => x * x - 4 * x - 5), [-1, 5], 'QCM racines');
memes(racines(x => 3 * x * x - 6 * x + 3), [1], 'QCM double');
const r8 = racines(x => 2 * x * x - 10 * x + 3); eq(r8[0] + r8[1], 5, 'QCM somme');
for (const x of [-2, 0, 4]) eq(2 * x * x - 8 * x + 6, 2 * (x - 1) * (x - 3), 'QCM factorisation');
ok(sys(1, 1, 3, 2, 2, 8) === 'aucune', 'QCM système');
eq(sys(1, 1, 10, 1, -1, 4)[1], 3, 'QCM y');
eq(eqY(50, 0.75, 100), 600, 'QCM macro');
memes(racines(x => x * x - 6 * x + 9), [3], 'QCM c=9');
for (const x of [-3, 0, 5]) eq(x * x + 8 * x, (x + 4) ** 2 - 16, 'QCM carré');
memes(racines(x => (x - 2) * (x - 3) - 2), [1, 4], 'QCM produit');

console.log(`ch3 : ${n} contrôles, ${ko} échecs`);
process.exit(ko ? 1 : 0);
