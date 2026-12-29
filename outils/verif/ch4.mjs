// Vérification numérique indépendante du chapitre 4.
import { readFileSync } from 'node:fs';

let n = 0, ko = 0;
const ok = (nom, c) => { n++; if (!c) { ko++; console.log('ECHEC ' + nom); } };
const eq = (nom, v, att, tol = 1e-6) => ok(`${nom} : ${v} au lieu de ${att}`, Math.abs(v - att) <= tol);

// outils : recherche de racines sur grille + dichotomie, extremum sur grille
const racines = (f, a, b, N = 200000) => {
  const r = [], h = (b - a) / N;
  for (let i = 0; i < N; i++) {
    let u = a + i * h, v = u + h; const fu = f(u), fv = f(v);
    if (!isFinite(fu) || !isFinite(fv)) continue;
    if (fu === 0) { r.push(u); continue; }
    if (fu * fv < 0) { for (let k = 0; k < 60; k++) { const m = (u + v) / 2; f(u) * f(m) <= 0 ? v = m : u = m; } if (Math.abs(f(u)) < 1e-3) r.push(u); }
  }
  return r.filter((x, i) => i === 0 || x - r[i - 1] > 1e-4);
};
const extr = (f, a, b, N = 400000) => {
  let mn = [a, f(a)], mx = [a, f(a)];
  for (let i = 0; i <= N; i++) { const x = a + (b - a) * i / N, y = f(x); if (!isFinite(y)) continue; if (y < mn[1]) mn = [x, y]; if (y > mx[1]) mx = [x, y]; }
  return { mn, mx };
};
const annees = cond => { let t = 0; while (!cond(t)) t++; return t; };
const puiss = (b, t) => { let r = 1; for (let i = 0; i < t; i++) r *= b; return r; };

// ---------- fiche ----------
eq('conso diff', 1973 - 1918, 55); eq('conso %', 55 / 1918, 0.029, 5e-4);
eq('laffer a', extr(x => x * (1 - (x / 100) ** 3), 0, 100).mx[0], 63, 0.1);
eq('laffer max', extr(x => x * (1 - (x / 100) ** 3), 0, 100).mx[1], 47.25, 0.05);
eq('f(-4)', 3 * -4 + 2, -10);
ok('domaine g', isNaN(Math.sqrt(2 * 2.999 - 6)) && Math.sqrt(0) === 0);
ok('domaine h', isNaN(Math.log(5 - 5.001)) && isFinite(Math.log(5 - 4.999)));
eq('droite (2,2)(4,3)', 0.5 * 4 + 1, 3); eq('droite en 2', 0.5 * 2 + 1, 2);
eq('systeme slide', racines(x => (5 - x) - (x + 1), -10, 10)[0], 2);
eq('budget panier 1', 2 * 10 + 5 * 10, 70); eq('budget panier 2', 2 * 30 + 5 * 10, 110);
const pe = racines(P => (100 - P) - (10 + 2 * P), 0, 100)[0];
eq('equilibre P', pe, 30); eq('equilibre Q', 100 - pe, 70);
eq('offre inverse', 70 / 2 - 5, 30);
eq('prix 40', 10 + 2 * 40 - (100 - 40), 30);
const pt = racines(P => (100 - P) - (10 + 2 * (P - 6)), 0, 100)[0];
eq('taxe P', pt, 34); eq('taxe Q', 100 - pt, 66);
const f1 = x => x * x - 4 * x + 3;
eq('f1 sommet x', extr(f1, -5, 9).mn[0], 2, 1e-4); eq('f1 sommet y', extr(f1, -5, 9).mn[1], -1);
ok('f1 racines', racines(f1, -5.001, 9).map(Math.round).join() === '1,3');
for (const x of [-2, 0, 0.7, 3]) eq('factorisation piege', -2 * x * x + 3 * x - 1, -2 * (x - 1) * (x - 0.5));
const prof = q => -2 * q * q + 40 * q - 150;
eq('profit max Q', extr(prof, 0, 20).mx[0], 10, 1e-4); eq('profit max', extr(prof, 0, 20).mx[1], 50);
ok('profit seuils', racines(prof, 0.001, 20).map(Math.round).join() === '5,15');
const P = x => -(x ** 3) + 4 * x * x - x - 6;
ok('racines cubique', racines(P, -5.0001, 6).map(Math.round).join() === '-1,2,3');
for (const x of [-3, -0.5, 1.3, 5]) {
  eq('division x-2', P(x), (x - 2) * (-x * x + 2 * x + 3));
  eq('factorisation cubique', P(x), -(x - 2) * (x - 3) * (x + 1));
  eq('division x-1', P(x), (x - 1) * (-x * x + 3 * x + 2) - 4);
  eq('x3-1', x ** 3 - 1, (x - 1) * (x * x + x + 1));
  eq('123', x ** 3 - 6 * x * x + 11 * x - 6, (x - 1) * (x - 2) * (x - 3));
}
eq('P(1)', P(1), -4);
ok('x10 vs 2^x', 10 ** 10 === 1e10 && 2 ** 10 === 1024 && Math.abs(2 ** 60 / 60 ** 10 - 2) < 0.15 && 2 ** 61 / 61 ** 10 > 2 ** 60 / 60 ** 10);
eq('travail 1', 10 * 1 ** 0.5, 10); eq('travail 4', 10 * 4 ** 0.5, 20);
eq('cap 1', 1000 * puiss(1.05, 1), 1050); eq('cap 2', 1000 * puiss(1.05, 2), 1102.5);
eq('P20', 5.1 * puiss(1.035, 20), 10.15, 0.005); eq('P40', 5.1 * puiss(1.035, 40), 20.19, 0.005); eq('P60', 5.1 * puiss(1.035, 60), 40.18, 0.005);
eq('t2 pop', racines(t => Math.pow(1.035, t) - 2, 0, 60)[0], 20.15, 0.005);
eq('t2 5%', racines(t => Math.pow(1.05, t) - 2, 0, 60)[0], 14.21, 0.005);
for (const x of [-3, 0.4, 2, 9]) eq('carré complété', 2 * x * x - 12 * x + 10, 2 * (x - 3) ** 2 - 8);
eq('carré complété, racines', 2 * 1 - 12 + 10, 0); eq('carré complété, racine 5', 2 * 25 - 60 + 10, 0);
eq('reste x+3', (-3) ** 3 - 2 * -3 + 5, -16);
eq('ln4', racines(u => Math.exp(u) - 4, 0, 3)[0], 1.386, 5e-4);
eq('3e2x', racines(x => 3 * Math.exp(2 * x) - 12, -2, 3)[0], 0.693, 5e-4);
eq('log2 10', racines(u => 2 ** u - 10, 0, 6)[0], 3.322, 5e-4);

// ---------- corrigés : valeurs calculées indépendamment puis comparées à @reponses ----------
const att = {};
att['4.1'] = [racines(x => 2 * x - 8, -20, 20.01)[0], racines(x => 12 - 3 * x, -20, 20.01)[0], racines(x => x + 2, -20, 20.01)[0]];
const pente = (-2 - 7) / (4 - 1), d = x => 7 + pente * (x - 1);
att['4.2'] = [pente, d(0), racines(d, -10, 10.01)[0]];
att['4.3'] = [racines(x => 8 * x - 120, 0, 100.01)[0], racines(y => 12 * y - 120, 0, 100.01)[0], ((120 - 8 * 1) / 12) - (120 / 12), 8 * 9 + 12 * 4];
att['4.4'] = [Math.log(Math.E ** 3), Math.log(1 / Math.E ** 2), Math.log2(32), Math.log10(0.001), Math.log(Math.sqrt(5)) / Math.log(5)];
const f5 = x => x * x - 6 * x + 5, e5 = extr(f5, -2, 8).mn, r5 = racines(f5, -2.001, 8);
att['4.5'] = [e5[0], e5[1], r5[0], r5[1]];
att['4.6'] = [-3, extr(x => Math.sqrt(x + 3) - 2, -3, 100).mn[1], extr(x => 4 - (x - 1) ** 2, -10, 12).mx[1], 2, 3];
ok('4.6 valeurs exclues', !isFinite(1 / (2 - 2)) && racines(x => 1 / (x - 2) + 3 - 3, -1000, 1000.3).length === 0);
const p0 = racines(p => 120 - 2 * p - (4 * p - 30), 0, 60.01)[0], p1 = racines(p => 120 - 2 * p - (4 * (p - 6) - 30), 0, 60.01)[0];
att['4.7'] = [p0, 120 - 2 * p0, p1, 120 - 2 * p1, 6 * (120 - 2 * p1)];
const x8 = racines(x => x + 2 * (3 * x - 5) - 11, -10, 10.01)[0];
att['4.8'] = [x8, 3 * x8 - 5];
ok('4.8b', Math.abs((11 - 1) / 2 - (10 - 2) / 4) > 1);
ok('4.8c', 1 + 2 <= 11 && !(3 - 1 >= 5));
const P9 = x => 2 * x ** 3 - 3 * x * x - 11 * x + 6, r9 = racines(P9, -5.0007, 6);
att['4.9'] = [P9(1), r9[0], r9[1], r9[2]];
for (const x of [-1, 0, 2, 4]) eq('4.9 factorisation', P9(x), (x - 3) * (2 * x - 1) * (x + 2));
const V = t => 24000 * Math.pow(0.82, t);
att['4.10'] = [24000 * puiss(0.82, 3), racines(t => V(t) - 12000, 0, 20)[0], annees(t => V(t) < 6000)];
eq('4.10 V6', V(6), 7296, 1); eq('4.10 V7', V(7), 5983, 1);
att['4.11'] = [racines(x => 5 * Math.exp(3 * x) - 40, -3, 3)[0], racines(x => Math.log(x - 1) + Math.log(x + 1) - Math.log(8), 1.0001, 20)[0], racines(x => 2 ** (x + 1) - 3 ** x, -5, 10)[0]];
const pr = q => (50 - 0.5 * q) * q - (200 + 10 * q), e12 = extr(pr, 0, 100), r12 = racines(pr, 0, 100);
att['4.12'] = [e12.mx[0], e12.mx[1], 50 - 0.5 * e12.mx[0], r12[0], r12[1], e12.mn[1]];
const A = t => 8000 * Math.pow(1.04, t), B = t => 5000 * Math.pow(1.09, t);
att['4.13'] = [racines(t => A(t) - 16000, 0, 50)[0], racines(t => B(t) - 10000, 0, 50)[0], racines(t => A(t) - B(t), 0, 50)[0], annees(t => B(t) > A(t))];
eq('A10', A(10), 11841.95, 0.01); eq('B10', B(10), 11836.82, 0.01); eq('A11', A(11), 12315.63, 0.01); eq('B11', B(11), 12902.13, 0.01);
const k = racines(k => 1 + k - 5 + 6, -10, 10.01)[0], P14 = x => x ** 3 + k * x * x - 5 * x + 6;
att['4.14'] = [k, racines(t => P14(Math.exp(t)), 0.5, 3)[0]];
ok('4.14 t=0', Math.abs(P14(1)) < 1e-6);
for (let x = -5; x <= 6; x += 0.01) {
  if ([-2, 1, 3].some(r => Math.abs(x - r) < 0.02)) continue;
  if ((P14(x) > 0) !== ((x > -2 && x < 1) || x > 3)) { ok('4.14 domaine en ' + x, false); break; }
}
ok('4.14 domaine', true);

const r15 = racines(r => 12 * 16 ** r - 48, 0.0003, 2)[0], Y = L => 12 * L ** r15;
att['4.15'] = [48 / 16 ** r15, r15, racines(L => Y(L) - 84, 1, 200)[0], racines(t => 1.03 ** t - 1.5, 0, 50)[0]];

// lecture des réponses dans corriges.md
const base = new URL('../../contenu/ch4/', import.meta.url);
const cor = readFileSync(new URL('corriges.md', base), 'utf8').replace(/\r/g, '');
for (const [num, vals] of Object.entries(att)) {
  const bloc = cor.split(`### ${num}\n`)[1] || '';
  const ligne = (bloc.match(/^@reponses:(.*)$/m) || [])[1];
  if (!ligne) { ok(num + ' @reponses absent', false); continue; }
  const lus = ligne.split(' ; ').map(s => { const v = s.split('=').pop().trim(); const [a, b] = v.split('/'); return { v: b ? a / b : +a, dec: b ? 6 : (v.split('.')[1] || '').length }; });
  ok(num + ' nombre de réponses', lus.length === vals.length);
  lus.forEach((l, i) => eq(`${num} réponse ${i + 1}`, l.v, vals[i], l.dec === 0 ? 1e-4 : 0.51 * 10 ** -l.dec + 1e-6));
}

// ---------- QCM : la case cochée ----------
const qcm = readFileSync(new URL('qcm.md', base), 'utf8').replace(/\r/g, '').split(/^### /m).slice(1);
const coche = i => (qcm[i].match(/^- \[x\] (.*)$/m) || [])[1];
const attQ = [
  [0, '$[2, 5[ \\, \\cup \\, ]5, +\\infty[$'], [1, '$]-\\infty, 3[$'], [2, '$[4, +\\infty[$'], [4, '$-2$'], [5, '$y = 3x - 5$'], [6, '$-2$'],
  [7, '$P = 20$ et $Q = 40$'], [8, '$25$'], [9, '$9$'], [11, '$-13$'], [14, '2662 euros'], [15, '$\\ln 2 / \\ln 1{,}07$ ans'], [16, '$-1$'],
  [17, '$2 \\ln x + \\ln y$'], [18, '$x = \\ln(7)/5$'], [19, '$\\ln 20 / \\ln 3$']];
for (const [i, t] of attQ) ok(`QCM ${i + 1} : ${coche(i)}`, coche(i) === t);
eq('Q5', (-3 - 5) / (6 - 2), -2); eq('Q6', 3 * 2 - 5, 1); eq('Q7', (80 - 4 * 1) / 2 - 40, -2);
const q8 = racines(p => 60 - p - (3 * p - 20), 0, 50.01)[0]; eq('Q8 P', q8, 20); eq('Q8 Q', 60 - q8, 40);
eq('Q9', 9 - 4 * 2 * -2, 25); eq('Q10', extr(x => -x * x + 8 * x - 7, 0, 8).mx[1], 9);
eq('Q12', (-2) ** 3 + 2 * -2 - 1, -13); eq('Q15', 2000 * puiss(1.1, 3), 2662);
eq('Q16', racines(t => 1.07 ** t - 2, 0, 30)[0], Math.log(2) / Math.log(1.07)); eq('Q16 approx', Math.log(2) / Math.log(1.07), 10.24, 0.005);
eq('Q17', Math.log(1 / Math.E), -1); eq('Q18', Math.log(2.5 ** 2 * 1.7), 2 * Math.log(2.5) + Math.log(1.7));
eq('Q19', racines(x => 2 * Math.exp(5 * x) - 14, 0, 2)[0], Math.log(7) / 5); eq('Q20', racines(u => 3 ** u - 20, 0, 5)[0], Math.log(20) / Math.log(3));

console.log(`ch4 : ${n} contrôles, ${ko} échecs`);
process.exit(ko ? 1 : 0);
