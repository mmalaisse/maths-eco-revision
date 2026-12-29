// Recalcule numériquement les résultats du chapitre 8 (sans dépendance).
import fs from 'node:fs';

let n = 0, ko = 0;
const check = (nom, ok) => { n++; if (!ok) { ko++; console.log('ECHEC ' + nom); } };
const eq = (nom, a, b, tol = 1e-4) => check(`${nom} : ${a} != ${b}`, Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)));

const { sqrt, exp, log: ln, abs, min, max, E } = Math;
const d1 = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const d2 = (f, x, h = 1e-4) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
const grille = (a, b, N = 61) => Array.from({ length: N }, (_, i) => a + (b - a) * i / (N - 1));
const L = [0.1, 0.25, 0.5, 0.75, 0.9];
// définition testée sur une grille
function courbure(f, a, b, signe, strict = false) {
  const g = grille(a, b, 41);
  for (const x of g) for (const y of g) for (const l of L) {
    if (x === y) continue;
    const e = signe * (l * f(x) + (1 - l) * f(y) - f(l * x + (1 - l) * y)); // >= 0 si convexe (signe +1)
    if (strict ? !(e > 0) : e < -1e-9) return false;
  }
  return true;
}
const convexe = (f, a, b, s) => courbure(f, a, b, 1, s);
const concave = (f, a, b, s) => courbure(f, a, b, -1, s);
const croissante = (f, a, b) => grille(a, b).every((x, i, g) => i === 0 || f(x) > f(g[i - 1]));
const decroissante = (f, a, b) => croissante(x => -f(x), a, b);
function zero(f, a, b) { for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; }
function argmin(f, a, b) { for (let i = 0; i < 200; i++) { const u = a + (b - a) / 3, v = b - (b - a) / 3; if (f(u) < f(v)) b = v; else a = u; } return (a + b) / 2; }
// plage des pentes p telles que sens*(f(a)+p(x-a)-f(x)) >= 0 sur une grille
function pentes(f, a, sens, A, B) {
  const ok = [];
  for (let k = -400; k <= 400; k++) { const p = k / 100; if (grille(A, B, 401).every(x => sens * (f(a) + p * (x - a) - f(x)) >= -1e-9)) ok.push(p); }
  return ok;
}

// ---------- fiche ----------
eq('λ=0,25 point', 0.25 * 1 + 0.75 * 9, 7); eq('√7', sqrt(7), 2.646); eq('corde √', 0.25 * sqrt(1) + 0.75 * sqrt(9), 2.5);
eq('x² milieu corde', (1 + 25) / 2, 13);
for (const [c, d, l] of [[1, 5, 0.5], [-3, 7, 0.2], [2, -4, 0.8]]) eq('identité x²', l * c * c + (1 - l) * d * d - (l * c + (1 - l) * d) ** 2, l * (1 - l) * (c - d) ** 2);
check('x² convexe strict', convexe(x => x * x, -3, 3, true));
check('affine', convexe(x => 3 * x - 7, -5, 5) && concave(x => 3 * x - 7, -5, 5));
check('graphe 1,8√x', concave(x => 1.8 * sqrt(x), 0, 4) && croissante(x => 1.8 * sqrt(x), 0, 4));
check('graphe 3,6-0,2x²', concave(x => 3.6 - 0.2 * x * x, 0, 4) && decroissante(x => 3.6 - 0.2 * x * x, 0, 4));
check('graphe 0,2x²', convexe(x => 0.2 * x * x + 0.4, 0, 4) && croissante(x => 0.2 * x * x + 0.4, 0, 4));
check('graphe exp', convexe(x => 3.6 * exp(-0.8 * x) + 0.2, 0, 4) && decroissante(x => 3.6 * exp(-0.8 * x) + 0.2, 0, 4));
for (const x of [1.0001, 4, 9]) eq('s(1,x) √', (sqrt(x) - 1) / (x - 1), 1 / (sqrt(x) + 1));
eq('s=1/3', 1 / (sqrt(4) + 1), 1 / 3); eq('s=0,25', (sqrt(9) - 1) / 8, 0.25);
check('e^x+x² convexe', convexe(x => x * x + exp(x), -3, 3));
check('√x-x² concave', concave(x => sqrt(x) - x * x, 0, 4));
check('x³-3x² ni ni', !convexe(x => x ** 3 - 3 * x * x, -3, 5) && !concave(x => x ** 3 - 3 * x * x, -3, 5));
const h = x => max(-((x - 1) ** 2), -((x + 1) ** 2));
eq('h(-1)', h(-1), 0); eq('h(1)', h(1), 0); eq('h(0)', h(0), -1); check('max non concave', !concave(h, -2, 2));
const m = x => min((x - 1) ** 2, (x + 1) ** 2);
eq('m(-1)', m(-1), 0); eq('m(1)', m(1), 0); eq('m(0)', m(0), 1); check('min non convexe', !convexe(m, -2, 2));
check('min(x,4-x) concave', concave(x => min(x, 4 - x), -1, 5));
check('e^{x²} convexe', convexe(x => exp(x * x), -2, 2));
check('demi-cercle concave', concave(x => sqrt(max(0, 4 - x * x)), -2, 2));
check('cloche ni ni', !convexe(x => exp(-x * x), -3, 3) && !concave(x => exp(-x * x), -3, 3));
check('réciproque x² croissante convexe', convexe(x => x * x, 0, 4) && croissante(x => x * x, 0, 4));
check('réciproque √(4-y)', concave(y => sqrt(4 - y), -5, 4) && decroissante(y => sqrt(4 - y), -5, 4));
check('réciproque -ln y', convexe(y => -ln(y), 0.1, 5) && decroissante(y => -ln(y), 0.1, 5));
for (const x of [0, 0.5, 4, 9, 25]) eq('écart tangente √', 1 + x / 4 - sqrt(x), (sqrt(x) - 2) ** 2 / 4);
let P = pentes(abs, 0, -1, -3, 3); eq('sg |x| min', P[0], -1); eq('sg |x| max', P.at(-1), 1);
check('pas de supergradient |x|', pentes(abs, 0, 1, -3, 3).length === 0);
eq("ln tangente", ln(1) + 1 * 1, 1); eq('ln 2', ln(2), 0.693, 1e-3);
check('1/x', convexe(x => 1 / x, 0.2, 5) && concave(x => 1 / x, -5, -0.2));
check('x⁴ strict', convexe(x => x ** 4, -2, 2, true));
const Y = K => 10 * sqrt(K);
eq('Y1', Y(1), 10); eq('Y4', Y(4), 20); eq('Y9', Y(9), 30); eq("Y'1", d1(Y, 1), 5); eq("Y'4", d1(Y, 4), 2.5); eq("Y'100", d1(Y, 100), 0.5);
check('AK^1,8 convexe', convexe(K => 2 * K ** 1.8, 0, 4));
const f6 = x => x ** 3 - 6 * x * x + 9 * x + 1;
eq('inflexion fiche', zero(x => d2(f6, x), 0, 4), 2); eq('f(2)', f6(2), 3); eq("f'(2)", d1(f6, 2), -3);
check('fiche concave/convexe', concave(f6, -1, 2) && convexe(f6, 2, 5));

const cl = x => exp(-x * x), ic = zero(x => d2(cl, x), 0.2, 2);
eq('cloche inflexion', ic, 0.707, 1e-3); eq('cloche hauteur', cl(ic), 0.607, 1e-3);
check('cloche courbure', concave(cl, -0.7, 0.7) && convexe(cl, 0.71, 4) && convexe(cl, -4, -0.71));
for (const x of [0.5, 1, 2]) eq("cloche h''", d2(cl, x), (4 * x * x - 2) * cl(x));
for (const x of [0.5, 3]) eq("(f^-1)'' pour e^x", d2(ln, exp(x)), -exp(x) / exp(x) ** 3);

// ---------- exercices ----------
const src = fs.readFileSync(new URL('../../contenu/ch8/corriges.md', import.meta.url), 'utf8').replace(/\r/g, '');
const rep = {};
for (const bloc of src.split(/^### /m).slice(1)) {
  const r = bloc.match(/^@reponses:\s*(.*)$/m);
  if (r) rep[bloc.split('\n')[0].trim()] = r[1].split(' ; ').map(s => { const [a, b = 1] = s.split('=').pop().trim().split('/'); return +a / +b; });
}
const R = (id, vals) => { check(`${id} nombre de réponses`, rep[id]?.length === vals.length); vals.forEach((v, i) => eq(`${id} rep ${i + 1}`, rep[id]?.[i], v)); };

const sq = x => x * x, xb = 0.25 * 2 + 0.75 * 6;
R('8.1', [xb, sq(xb), 0.25 * sq(2) + 0.75 * sq(6)]);
check('8.2a', croissante(ln, 0.1, 5) && concave(ln, 0.1, 5));
check('8.2b', decroissante(x => exp(-2 * x), 0.1, 3) && convexe(x => exp(-2 * x), 0.1, 3));
check('8.2c', decroissante(x => 5 - exp(x), 0.1, 3) && concave(x => 5 - exp(x), 0.1, 3));
check('8.2d', croissante(sq, 0.1, 5) && convexe(sq, 0.1, 5));
const f3 = x => x ** 3 - 9 * x * x + 2, c3 = zero(x => d2(f3, x), 0, 6);
R('8.3', [c3, f3(Math.round(c3 * 1e3) / 1e3)]); check('8.3 courbure', concave(f3, -3, 3) && convexe(f3, 3, 9));
const f4 = x => x * x - 4 * x;
R('8.4', [(f4(5) - f4(1)) / 4]); for (const x of [-2, 0, 7]) eq('8.4 s', (f4(x) - f4(1)) / (x - 1), x - 3); check('8.4 convexe', convexe(f4, -4, 6, true));
const u = x => 3 * sqrt(x) + ln(x), v = x => max(x * x, 2 * x + 3), w = x => min(ln(x), 4 - x), q = x => max(-x * x, -((x - 4) ** 2));
check('8.5a', concave(u, 0.05, 8, true)); check('8.5b', convexe(v, -4, 5)); check('8.5c', concave(w, 0.05, 8)); check('8.5d', !concave(q, -1, 5));
R('8.5', [v(0), w(1), q(0), q(2), q(4)]);
const Q = l => 20 * sqrt(l), T = l => Q(25) + d1(Q, 25) * (l - 25);
R('8.6', [T(36), Q(36)]); check('8.6 concave', concave(Q, 1, 100, true)); eq('8.6 T=2L+50', T(40), 130);
const h7 = x => exp(x * x - 4 * x), k7 = x => ln(9 - x * x);
check('8.7a', convexe(h7, -1, 5)); check('8.7b', concave(k7, -2.9, 2.9));
R('8.7', [d2(h7, 2) / h7(2), d2(k7, 0)]);
const f8 = x => min(2 * x + 1, 7 - x), x0 = zero(x => 2 * x + 1 - (7 - x), 0, 5);
P = pentes(f8, 2, 1, -3, 7);
R('8.8', [x0, f8(x0), P[0], P.at(-1)]); check('8.8 concave', concave(f8, -3, 7));
for (const x of [-0.5, 0, 2]) eq('8.9 réciproque', exp(ln(x + 1)) - 1, x);
R('8.9', [d2(y => exp(y) - 1, 0)]);
check('8.9a', convexe(y => exp(y) - 1, -3, 3) && croissante(y => exp(y) - 1, -3, 3));
check('8.9c', convexe(y => y ** -0.5, 0.1, 5) && decroissante(y => y ** -0.5, 0.1, 5));
for (const x of [0.5, 2, 3]) eq('8.9c inverse', (1 / (x * x)) ** -0.5, x);
const C = x => x ** 3 - 12 * x * x + 60 * x + 100, qi = zero(x => d2(C, x), 0, 10), qm = argmin(x => d1(C, x), 0, 10);
R('8.10', [qi, C(4), d1(C, qm)]); eq('8.10 argmin', qm, 4); check('8.10 croissant', croissante(C, 0, 20)); check('8.10 courbure', concave(C, 0, 4) && convexe(C, 4, 12));
const Rv = x => x * exp(-x), ri = zero(x => d2(Rv, x), 0.5, 5), rm = argmin(x => -Rv(x), 0, 6);
R('8.11', [ri, rm]);
for (const x of [0.5, 1.5, 3]) { eq("8.11 R'", d1(Rv, x), (1 - x) * exp(-x)); eq("8.11 R''", d2(Rv, x), (x - 2) * exp(-x)); }
eq('8.11 R(2)', Rv(2), 0.271, 2e-3); eq('8.11 R(1)', Rv(1), 0.368, 2e-3); eq('8.11 tangente', Rv(2) + d1(Rv, 2) * (3 - 2), E ** -2 * (4 - 3));
check('8.11 max global', grille(0, 30, 3001).every(x => Rv(x) <= Rv(1) + 1e-12)); check('8.11 courbure', concave(Rv, 0, 2) && convexe(Rv, 2, 8));
for (const [a, x] of [[-2, 3], [5, 1]]) eq('8.4 s(a,x)', (f4(x) - f4(a)) / (x - a), x + a - 4);
const fk = k => x => x ** 4 + k * x * x;
check('8.12a k>=0', [0, 1, 5].every(k => convexe(fk(k), -3, 3)) && [-0.5, -2].every(k => !convexe(fk(k), -3, 3)));
const f12 = fk(-6), c12 = zero(x => d2(f12, x), 0.2, 3);
R('8.12', [c12, f12(1)]);
check('8.12b', concave(f12, -1, 1) && convexe(f12, 1, 4) && convexe(f12, -4, -1));
eq('8.12d f(0)', f12(0), 0); eq('8.12d f(2)', f12(2), -8); eq('8.12d corde', (f12(1) + f12(3)) / 2, 11); eq('8.12d f(3)', f12(3), 27);

// ---------- QCM ----------
eq('qcm2', 0.25 * 2 + 0.75 * 10, 8);
check('qcm5', convexe(x => max((x - 1) ** 2, (x + 1) ** 2), -3, 3));
eq('qcm9', 10 + 2 * (5 - 3), 14);
const g10 = x => x ** 3 - 3 * x * x; eq('qcm10', zero(x => d2(g10, x), 0, 3), 1); check('qcm10 côté', convexe(g10, 1, 5));
for (const x of [0, 5]) eq('qcm14', (x * x - 9) / (x - 3), x + 3);
const g15 = x => x ** 3 + 3 * x * x, c15 = zero(x => d2(g15, x), -3, 1); eq('qcm15 x', c15, -1); eq('qcm15 y', g15(-1), 2);

console.log(`ch8 : ${n} contrôles, ${ko} échecs`);
process.exit(ko ? 1 : 0);
