// Vérification numérique indépendante du chapitre 7.
let n = 0, bad = 0;
function ok(nom, a, b, tol = 1e-6) {
  n++;
  if (!(Math.abs(a - b) <= tol)) { bad++; console.log(`ECHEC ${nom} : obtenu ${a}, annoncé ${b}`); }
}
function vrai(nom, c) { n++; if (!c) { bad++; console.log(`ECHEC ${nom}`); } }
const { exp, log: ln, sqrt, abs, E } = Math;
const d = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const d2 = (f, x, h = 1e-4) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
const d3 = (f, x, h = 1e-3) => (f(x + 2 * h) - 2 * f(x + h) + 2 * f(x - h) - f(x - 2 * h)) / (2 * h ** 3);
function root(f, lo, hi) { // bissection
  let flo = f(lo);
  if (flo * f(hi) > 0) throw new Error("pas de changement de signe");
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, fm = f(m); if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } }
  return (lo + hi) / 2;
}
// pente d'une courbe implicite G(x,y)=0 près de (x0,y0), par résolution numérique
function impl(G, x0, y0, h = 1e-5) {
  const y = x => root(t => G(x, t), y0 - 0.3, y0 + 0.3);
  return (y(x0 + h) - y(x0 - h)) / (2 * h);
}

// ---- fiche 7.1
ok("xy=5", impl((x, y) => x * y - 5, 3, 5 / 3), -5 / 9);
ok("cercle 25", impl((x, y) => x * x + y * y - 25, 3, 4), -0.75);
ok("x2y+y3", impl((x, y) => x * x * y + y ** 3 - 10, 3, 1), -0.5);
// ---- fiche 7.2
const Pe = t => root(p => 100 - 2 * (p + t) - (10 + 3 * p), -50, 100);
ok("P sans taxe", Pe(0), 18); ok("Q sans taxe", 10 + 3 * Pe(0), 64);
ok("P avec taxe", Pe(5), 16); ok("Q avec taxe", 10 + 3 * Pe(5), 58);
ok("dP/dt", d(Pe, 5), -2 / 5); ok("part acheteurs", d(t => Pe(t) + t, 5), 3 / 5); ok("recette", 5 * (10 + 3 * Pe(5)), 290);
// graphique : demande inverse et offre passent par E et E'
ok("E", (100 - 64) / 2, 18); ok("E offre", (64 - 10) / 3, 18); ok("E'", (100 - 58) / 2 - 5, 16); ok("E' offre", (58 - 10) / 3, 16);
// ---- 7.3
const f3 = x => x ** 3 + x, g3 = y => root(x => f3(x) - y, -5, 5);
ok("g'(2)", d(g3, 2), 0.25);
ok("tangente P", ln(2), 0.693, 2e-4);
// ---- 7.4
ok("approx 4.1", 2 + 0.25 * 0.1, 2.025); ok("vrai 4.1", sqrt(4.1), 2.02485, 1e-5);
vrai("erreur 4.1", abs(sqrt(4.1) - 2.025) < 0.0002);
ok("ln1.05", ln(1.05), 0.04879, 1e-5);
ok("dy", d(x => x * x, 3) * 0.1, 0.6); ok("Dy", 3.1 ** 2 - 9, 0.61);
const C = q => 0.1 * q * q + 5 * q + 100;
ok("C'(50)", d(C, 50), 15, 1e-5); ok("dC", d(C, 50) * 2, 30, 1e-4); ok("DC", C(52) - C(50), 30.4);
for (const x of [1, 2.5]) ok("quotient", d(t => t * t / (t + 1), x), (x * x + 2 * x) / (x + 1) ** 2);
ok("quotient en 1", d(t => t * t / (t + 1), 1), 0.75);
ok("composée", d(t => ln(t * t + 1), 1), 1);
// ---- 7.5
ok("exp f3", d3(exp, 0), 1, 1e-5);
const L = x => ln(1 + x), R = x => sqrt(1 + x);
ok("ln f1", d(L, 0), 1); ok("ln f2", d2(L, 0), -1, 1e-4); ok("ln f3", d3(L, 0), 2, 1e-3);
ok("rac f1", d(R, 0), 0.5); ok("rac f2", d2(R, 0), -0.25, 1e-4); ok("rac f3", d3(R, 0), 3 / 8, 1e-3);
ok("ln d2", 0.05 - 0.05 ** 2 / 2, 0.04875); ok("ln d3", 0.05 - 0.05 ** 2 / 2 + 0.05 ** 3 / 3, 0.0487917, 1e-7);
ok("ln exact", ln(1.05), 0.0487902, 1e-7);
ok("f'' sqrt en 4", d2(sqrt, 4), -1 / 32, 1e-5);
ok("rac 4.1 d2", 2 + 0.1 / 4 - 0.01 / 64, 2.02484375); ok("rac 4.1", sqrt(4.1), 2.02484567, 1e-8);
// ---- 7.6
const p3 = 1 + 0.5 + 0.125 + 0.125 / 6;
ok("p3", p3, 1.645833, 1e-6); ok("borne", 2 * 0.0625 / 24, 0.0052, 1e-4);
vrai("reste e^0.5", exp(0.5) - p3 > 0 && exp(0.5) - p3 < 2 * 0.0625 / 24);
vrai("intervalle", exp(0.5) > 1.6458 && exp(0.5) < 1.6511);
ok("e^0.5", exp(0.5), 1.6487, 1e-4);
vrai("reste sqrt1.1", sqrt(1.1) - 1.05 < 0 && abs(sqrt(1.1) - 1.05) <= 0.00125);
ok("erreur 1.1", 1.05 - sqrt(1.1), 0.0012, 1e-4);
let nmin = 0, fact = 1; while (!(3 / (fact *= nmin + 1) < 0.001)) nmin++;
ok("n pour e", nmin, 6);
// ---- 7.7
const El = (f, x) => x / f(x) * d(f, x);
const D1 = p => 100 - 2 * p;
ok("El20", El(D1, 20), -2 / 3); ok("El30", El(D1, 30), -1.5); ok("D 20.2", D1(20.2), 59.6);
ok("var %", (D1(20.2) / D1(20) - 1) * 100, -0.67, 0.005);
ok("recette max", root(p => d(x => x * D1(x), p), 1, 49), 25, 1e-4); ok("R25", 25 * D1(25), 1250);
ok("puissance", El(p => 200 * p ** -1.5, 7), -1.5);
ok("x3 e2x", El(x => x ** 3 * exp(2 * x), 1.3), 3 + 2.6);
{ const f = x => x * x + 1, g = x => exp(x), x = 1.7;
  ok("El somme", El(t => f(t) + g(t), x), (f(x) * El(f, x) + g(x) * El(g, x)) / (f(x) + g(x)), 1e-6);
  ok("El quotient", El(t => f(t) / g(t), x), El(f, x) - El(g, x));
  ok("El composée", El(t => ln(f(t)), x), El(ln, f(x)) * El(f, x)); }
// ---- 7.8 / 7.9 / 7.12
ok("k fiche", 2 * 3 - 1, 2 ** 2 + 1);
ok("h(1)", ln(1 + 1) / (1 - 3), -ln(2) / 2);
const r = x => (2 * x + 1) / (x - 3);
ok("asymptote y=2", r(1e7), 2, 1e-5); vrai("signes", r(2.9999) < -1000 && r(3.0001) > 1000);
ok("coût moyen", (100 + 5e8) / 1e8, 5, 1e-5);
ok("e^x-1", (exp(1e-6) - 1) / 1e-6, 1, 1e-5); ok("ln/(x-1)", ln(1.000001) / 0.000001, 1, 1e-5);
ok("répétée", (exp(1e-3) - 1 - 1e-3) / 1e-6, 0.5, 1e-3);
ok("x2/2^x 10", 100 / 2 ** 10, 0.098, 5e-4); ok("x2/2^x 20", 400 / 2 ** 20, 0.0004, 5e-5);

// ---- corrigés
const G1 = (x, y) => x * x + x * y + y * y - 7;
ok("7.1 pt", G1(1, 2), 0); ok("7.1 pente", impl(G1, 1, 2), -0.8); ok("7.1 p", 2 - (-0.8) * 1, 2.8);
const D2 = p => 200 - 4 * p;
ok("7.2a", El(D2, 20), -2 / 3); ok("7.2b", El(D2, 35), -7 / 3);
ok("7.3a", 3 + d(sqrt, 9) * 0.3, 3.05); ok("7.3 exact", sqrt(9.3), 3.0496, 1e-4);
ok("7.3 dy", d(x => x ** 3, 2) * 0.1, 1.2); ok("7.3 Dy", 2.1 ** 3 - 8, 1.261);
ok("7.4", 2 * 1 + 3, 1 + 4);
ok("7.5a", ((3 + 1e-6) ** 2 - 9) / 1e-6, 6, 1e-5); ok("7.5b", (exp(2e-6) - 1) / 1e-6, 2, 1e-5); ok("7.5c", (1e-9 + 4) / (1e-9 + 2), 2);
const f6 = x => x ** 5 + 3 * x + 2, g6 = y => root(x => f6(x) - y, -3, 3);
ok("7.6b", d(g6, 6), 0.125); ok("7.6c", d(g6, 2), 1 / 3);
const G7 = (p, q) => q ** 3 + 2 * p * q - 12;
ok("7.7 pt", G7(1, 2), 0); ok("7.7a", impl(G7, 1, 2), -2 / 7); ok("7.7b", 1 / 2 * impl(G7, 1, 2), -1 / 7);
const f8 = x => ln(1 + 2 * x);
ok("7.8 c1", d(f8, 0), 2); ok("7.8 c2", d2(f8, 0) / 2, -2, 1e-4); ok("7.8 c3", d3(f8, 0) / 6, 8 / 3, 1e-3);
ok("7.8 P2", 0.2 - 2 * 0.01, 0.18); ok("7.8 P3", 0.18 + 8 / 3 * 0.001, 0.18267, 1e-5); ok("7.8 exact", ln(1.2), 0.18232, 1e-5);
const f9 = x => (3 * x * x - 12) / (x * x - x - 2);
ok("7.9b", f9(2 + 1e-6), 4, 1e-5); vrai("7.9c", f9(-1.00001) < -1000 && f9(-0.99999) > 1000); ok("7.9d", f9(1e8), 3, 1e-6);
const f10 = x => (x <= 1 ? x * x : 2 * x - 1), h10 = x => abs(x - 2) + x;
ok("7.10 g", (f10(1) - f10(1 - 1e-7)) / 1e-7, 2, 1e-5); ok("7.10 d", (f10(1 + 1e-7) - f10(1)) / 1e-7, 2, 1e-5);
ok("7.10 h-", (h10(2) - h10(2 - 1e-6)) / 1e-6, 0); ok("7.10 h+", (h10(2 + 1e-6) - h10(2)) / 1e-6, 2);
const P11 = t => root(p => 240 - 3 * (p + t) - (40 + 2 * p), -100, 200);
ok("7.11a", d(P11, 10), -0.6); ok("7.11 P", P11(10), 34); ok("7.11 Q", 40 + 2 * P11(10), 108);
ok("7.11 El", El(p => 240 - 3 * p, 44), -11 / 9);
let best = 0, bt = 0; for (let i = 0; i <= 10000; i++) { const t = i / 100, v = t * (40 + 2 * P11(t)); if (v > best) { best = v; bt = t; } }
ok("7.11 t*", bt, 50, 0.01); ok("7.11 T", best, 3000, 1e-3);
ok("7.12b", 1 + 0.2 / 2 - 0.04 / 8, 1.095);
vrai("7.12c", sqrt(1.2) - 1.095 > 0 && sqrt(1.2) - 1.095 <= 0.0005); ok("7.12 exact", sqrt(1.2), 1.095445, 1e-6);
ok("7.12 f3", d3(R, 0.1), 3 / 8 * 1.1 ** -2.5, 1e-3);
vrai("7.12d", abs(sqrt(120) - 10.95) <= 0.005);
const D13 = p => 500 * exp(-0.04 * p);
ok("7.13a", El(D13, 17), -0.04 * 17);
let br = 0, bp = 0; for (let i = 0; i <= 100000; i++) { const p = i / 1000, v = p * D13(p); if (v > br) { br = v; bp = p; } }
ok("7.13 p", bp, 25, 0.001); ok("7.13 R", br, 4598.49, 0.01);
ok("7.13 q%", El(D13, 10) * 5, -2); ok("7.13 R%", El(p => p * D13(p), 10) * 5, 3);
ok("7.13 exact", (D13(10.5) / D13(10) - 1) * 100, -1.98, 0.005);
const f14 = x => (abs(x) < 1e-2 ? 0.5 + x / 6 + x * x / 24 : (exp(x) - 1 - x) / (x * x));
ok("7.14a", (exp(1e-3) - 1 - 1e-3) / 1e-6, 0.5, 1e-3);
ok("7.14b", ((exp(0.02) - 1 - 0.02) / 0.0004 - (exp(-0.02) - 1 + 0.02) / 0.0004) / 0.04, 1 / 6, 1e-4);
ok("7.14c", f14(-1e7), 0, 1e-6); vrai("7.14c+", f14(50) > 1e15);

// ---- QCM
ok("Q1", impl((x, y) => x * x + y * y - 100, 6, 8), -0.75);
ok("Q2", d(x => x * (x * x + 1) ** 2, 1.5), (x => (x * x + 1) ** 2 + 2 * x * (x * x + 1) * 2 * x)(1.5), 1e-5);
ok("Q5", d(y => root(x => x ** 3 + 2 * x - y, -3, 3), 3), 0.2);
ok("Q6", 5 + d(sqrt, 25), 5.1);
ok("Q7", d(x => x * x, 5) * 0.2, 2); ok("Q7 Dy", 5.2 ** 2 - 25, 1.04 + 1);
ok("Q9", d2(exp, 0) / 2, 0.5, 1e-4);
ok("Q11", El(p => 120 - 3 * p, 10), -1 / 3); ok("Q11 El=-1", El(p => 120 - 3 * p, 20), -1);
ok("Q12", El(x => 7 * x ** -2, 3), -2);
ok("Q14", ((5 + 1e-6) ** 2 - 25) / 1e-6, 10, 1e-5);
vrai("Q17", 5 / (1.999999 - 2) < -1e5);
ok("Q18", (4e14 + 1e7) / (2e14 + 7), 2, 1e-5);
ok("Q19", (1e-9 + 3) / (1e-9 + 1), 3);
vrai("Q20", 100 * ln(2000) - 2000 < -1000);

console.log(`ch7 : ${n} contrôles, ${bad} échecs`);
process.exit(bad ? 1 : 0);
