// Vérification numérique indépendante du chapitre 5.
import { readFileSync } from "node:fs";

let n = 0, ko = 0;
const ok = (nom, cond) => { n++; if (!cond) { ko++; console.log("ECHEC " + nom); } };
const eq = (nom, a, b, tol = 1e-6) => ok(`${nom} : ${a} != ${b}`, Math.abs(a - b) <= tol);
const grille = (a, b, k = 2000) => Array.from({ length: k + 1 }, (_, i) => a + (b - a) * i / k);
const meme = (nom, f, g, a, b) => ok(nom, grille(a, b, 500).every(x => {
  const u = f(x), v = g(x);
  return Math.abs(u - v) <= 1e-7 * Math.max(1, Math.abs(u));
}));
// zéros par balayage puis dichotomie
const zeros = (f, a, b, k = 4000) => {
  const z = [], xs = grille(a, b, k);
  for (let i = 0; i < k; i++) {
    let l = xs[i], r = xs[i + 1];
    if (f(l) === 0) { z.push(l); continue; }
    if (f(l) * f(r) < 0) {
      for (let j = 0; j < 80; j++) { const m = (l + r) / 2; f(l) * f(m) <= 0 ? (r = m) : (l = m); }
      z.push((l + r) / 2);
    }
  }
  return z;
};
const argmax = (f, a, b) => grille(a, b, 100000).reduce((m, x) => f(x) > f(m) ? x : m, a);
const croissante = (f, a, b) => { const v = grille(a, b).map(f); return v.every((y, i) => i === 0 || y > v[i - 1]); };
const { sqrt, abs, cbrt, exp, log, hypot } = Math;

// ---- fiche : transformations
eq("sqrt4+2", sqrt(4) + 2, 4); eq("sqrt4-2", sqrt(4) - 2, 0);
const h = x => 2 - (x + 2) ** 2;
let z = zeros(h, -6, 3); ok("2 zéros", z.length === 2); eq("z1", z[0], -3.41, 5e-3); eq("z2", z[1], -0.59, 5e-3);
eq("h(0)", h(0), -2); eq("sommet", argmax(h, -6, 3), -2, 1e-3); eq("hauteur", h(-2), 2);
const hy = x => 1 / (x - 2) + 3;
eq("hy(0)", hy(0), 2.5); eq("hy zéro", zeros(hy, -3, 1.99)[0], 5 / 3);
// impôts, exemple de la fiche
const F = y => y * y / 200, T1 = y => F(y - 4), T2 = y => F(y) - 1;
eq("y*", zeros(y => T1(y) - T2(y), 5, 100)[0], 27); eq("T(27)", T1(27), 2.645);
eq("T1(20)", T1(20), 1.28); eq("T2(20)", T2(20), 1); eq("T1(40)", T1(40), 6.48); eq("T2(40)", T2(40), 7);
ok("préférences", grille(10, 26.9).every(y => T2(y) < T1(y)) && grille(27.1, 100).every(y => T1(y) < T2(y)));
// profit
const C = q => 0.5 * q * q + 2 * q + 14, P = q => 10 * q - C(q);
z = zeros(P, 0, 20); eq("seuil1", z[0], 2); eq("seuil2", z[1], 14); eq("Q*", argmax(P, 0, 16), 8, 1e-3); eq("pi max", P(8), 18); eq("CM(2)", C(2) / 2, 10);
meme("factorisation", P, q => -0.5 * (q - 2) * (q - 14), 0, 20);
eq("produit 5", (5 + 1) * (5 - 3), 12); eq("quotient 5", 6 / 2, 3);
// composition
const g = x => 2 - x * x, c = u => u ** 3;
eq("fg1", c(g(1)), 1); eq("gf1", g(c(1)), 1); eq("fg2", c(g(2)), -8); eq("gf2", g(c(2)), -62);
meme("g(f)", x => g(c(x)), x => 2 - x ** 6, -3, 3);
// symétrie
const s = x => x * x - 6 * x + 11; meme("axe 3", x => s(3 + x), x => s(3 - x), -5, 5); eq("s2", s(2), 3); eq("s4", s(4), 3);
// réciproques
for (const p of [0.5, 1, 8, 27, 100]) eq("demande inverse", 27000 / (30 / cbrt(p)) ** 3, p, 1e-8);
eq("D(8)", 30 / cbrt(8), 15);
meme("g(f)=x", x => ((4 * x - 3) + 3) / 4, x => x, -5, 5);
eq("f-1(5)", (5 + 3) / 4, 2); eq("1/f(5)", 1 / (4 * 5 - 3), 1 / 17);
for (const x of [-2, -0.5, 0, 1.3]) { const y = x ** 5 - 1; eq("racine 5", Math.sign(y + 1) * abs(y + 1) ** 0.2, x); }
eq("ln7/2", log(7) / 2, 0.973, 5e-4); eq("exp", exp(2 * log(7) / 2), 7);
// équations
for (const [x, y] of [[1, 4], [2, 1], [4, 0.25]]) eq("x√y", x * sqrt(y), 2);
eq("√12", sqrt(12), 3.46, 5e-3);
const yc = x => cbrt(6.5 + sqrt(42.25 + x ** 6)) - x * x / cbrt(6.5 + sqrt(42.25 + x ** 6));
ok("courbe cubique", grille(-4.5, 4.5).every(x => { const y = yc(x); return y > 0 && abs(y ** 3 + 3 * x * x * y - 13) < 1e-6; }));
eq("y(2)", yc(2), 1); eq("y(0)", yc(0), 2.35, 5e-3); eq("y(1)", yc(1), 1.93, 5e-3); eq("y(4)", yc(4), 0.27, 5e-3);
const pm = x => x <= 0 ? -x : x <= 1 ? x * x : 1.5;
[[-2, 2], [0, 0], [0.5, 0.25], [1, 1], [3, 1.5], [-1, 1]].forEach(([x, y]) => eq("morceaux " + x, pm(x), y));
// distance, cercle
eq("P1P2", hypot(9, -4), sqrt(97)); eq("√97", sqrt(97), 9.85, 5e-3);
meme("cercle fiche", x => x * x + 3 * 3 + 8 * x - 2 * 3 + 8, x => (x + 4) ** 2 + (3 - 1) ** 2 - 9, -8, 2);

// ajouts de la reprise
meme("√(3-x)", x => (m => m(x - 3))(u => sqrt(-u)), x => sqrt(3 - x), -10, 3);
eq("zéros profit", (16 - sqrt(256 - 112)) / 2, zeros(P, 0, 10.01)[0]);
{ const f = x => sqrt(x - 2) + 1, i = x => (x - 1) ** 2 + 2; meme("réciproque √(x-2)+1", x => i(f(x)), x => x, 2, 40); eq("f(6)", f(6), 3); eq("i(0)", i(0), 3); eq("f(3)", f(3), 2); }
{ const t = 0.3, d = 4; meme("impôt proportionnel", y => t * y - t * (y - d), () => t * d, 5, 100); }

// ---- corrigés : les valeurs de @reponses sont lues dans le fichier
const txt = readFileSync(new URL("../../contenu/ch5/corriges.md", import.meta.url), "utf8");
const rep = id => {
  const bloc = txt.split(/^### /m).find(b => b.split(/\r?\n/)[0].trim() === id);
  const l = bloc.match(/^@reponses:\s*(.*)$/m)[1];
  return l.split(";").map(p => { const v = p.slice(p.lastIndexOf("=") + 1).trim().split("/"); return v.length === 2 ? v[0] / v[1] : +v[0]; });
};
const verif = (id, calc) => { const r = rep(id); ok(id + " nombre de réponses", r.length === calc.length); calc.forEach((v, i) => eq(`${id} #${i + 1}`, r[i], v, 1e-3)); };
const h1 = x => (x - 3) ** 2 + 1, x1 = argmax(x => -h1(x), -5, 10);
verif("5.1", [x1, h1(x1), h1(0)]);
const f2 = x => 3 * x - 1, g2 = x => x * x + 2;
verif("5.2", [f2(g2(2)), g2(f2(2))]);
meme("5.2 fg", x => f2(g2(x)), x => 3 * x * x + 5, -4, 4); meme("5.2 gf", x => g2(f2(x)), x => 9 * x * x - 6 * x + 3, -4, 4);
verif("5.3", [zeros(p => 4 * p - 8 - 20, 2, 50)[0]]); eq("5.3 S(2)", 4 * 2 - 8, 0);
verif("5.4", [hypot(3, 4), (4 - 1) ** 2 + (6 - 2) ** 2]); eq("5.4c", 2 ** 2 * 3 + 3 ** 3, 39);
const h5 = x => 3 - sqrt(x + 4);
verif("5.5", [zeros(h5, -4, 20)[0], h5(0)]); ok("5.5 image", grille(-4, 1000).every(x => h5(x) <= 3) && h5(-4) === 3);
const C6 = q => q * q + 6 * q + 80, P6 = q => 30 * q - C6(q);
z = zeros(P6, 0, 40); const q6 = argmax(P6, 0, 30);
verif("5.6", [z[0], z[1], q6, P6(q6), C6(10) / 10]); eq("5.6 gain", P6(10), 60);
const f7 = x => x ** 4 - 3 * x * x + 1, g7 = x => x ** 3 - 5 * x, q7 = x => x * x - 8 * x + 3;
meme("5.7 paire", f7, x => f7(-x), -4, 4); meme("5.7 impaire", g7, x => -g7(-x), -4, 4); eq("h(1)", 1 + 1, 2); eq("h(-1)", 1 - 1, 0);
verif("5.7", [argmax(x => -q7(x), -10, 10)]); meme("5.7 axe", x => q7(4 + x), x => x * x - 13, -5, 5);
const f8 = x => (2 * x + 1) / (x - 3), inv8 = y => (3 * y + 1) / (y - 2);
for (const x of [-4, 0, 1, 2.5, 7]) eq("5.8 inverse", inv8(f8(x)), x);
verif("5.8", [zeros(x => f8(x) - 5, 3.1, 50)[0]]);
const e9 = (x, y) => x * x + y * y - 6 * x + 4 * y - 12;
for (const t of grille(0, 6.28, 50)) eq("5.9 cercle", e9(3 + 5 * Math.cos(t), -2 + 5 * Math.sin(t)), 0);
verif("5.9", [3, -2, 5]); z = zeros(x => e9(x, 0), -10, 15); eq("5.9 x1", z[0], 3 - sqrt(21)); eq("5.9 x2", z[1], 3 + sqrt(21));
eq("5.9 approx1", z[0], -1.58, 5e-3); eq("5.9 approx2", z[1], 7.58, 5e-3); eq("5.9 y=3", e9(3, 3), 0); eq("5.9 y=-7", e9(3, -7), 0);
const F10 = y => y * y / 400, A = y => F10(y - 8), B = y => F10(y) - 2;
verif("5.10", [zeros(y => A(y) - B(y), 30, 200)[0], A(30), B(30), A(80), B(80)]);
meme("5.10 gain", y => F10(y) - F10(y - 8), y => (16 * y - 64) / 400, 30, 100);
const D = p => 40 / sqrt(p);
ok("5.11 décroissante", croissante(p => -D(p), 0.01, 1000));
for (const p of [1, 4, 25, 90]) { eq("5.11 inverse", 1600 / D(p) ** 2, p); eq("5.11 R(D)", p * D(p), 1600 / D(p)); eq("5.11 R(P)", p * D(p), 40 * sqrt(p)); }
verif("5.11", [D(25), 25 * D(25)]);
const k = x => x < 0 ? x + 2 : x * x + 2, ki = y => y < 2 ? y - 2 : sqrt(y - 2);
ok("5.12 croissante", croissante(k, -10, 10)); ok("5.12 inverse", grille(-10, 10).every(x => abs(ki(k(x)) - x) < 1e-6));
verif("5.12", [k(k(-1)), ki(6), ki(-1)]); eq("5.12e", (-1) ** 2 + 2, 1 ** 2 + 2);

// ---- QCM de calcul : la réponse cochée
const qcm = readFileSync(new URL("../../contenu/ch5/qcm.md", import.meta.url), "utf8").split(/^### /m).slice(1);
const coche = mot => qcm.find(q => q.includes(mot)).match(/^- \[x\] (.*)$/m)[1].trim();
const attendu = (mot, v) => ok(`qcm ${mot} : ${coche(mot)}`, coche(mot) === v);
ok("16 questions", qcm.length === 16);
ok("une seule bonne réponse", qcm.every(q => (q.match(/^- \[x\]/gm) || []).length === 1 && (q.match(/^- \[[ x]\]/gm) || []).length === 4));
eq("q sommet", argmax(x => 5 - (x - 1) ** 2, -5, 5), 1, 1e-3); attendu("5-(x-1)^2", "$(1, 5)$");
eq("q profit", 12 * 5 - (25 + 10 + 9), 16); attendu("\\pi(5)", "$16$");
eq("q composée", (3 + 1) ** 2, 16); attendu("(f\\circ g)(x)", "$(x+1)^2$");
ok("q domaine", 5 - 5 >= 0 && 5 - 6 < 0); attendu("g(x)=5-x", "$x\\le 5$");
meme("q impaire", x => x ** 3 - x, x => -((-x) ** 3 - (-x)), -4, 4); attendu("est impaire", "$x^3-x$");
eq("q axe", argmax(x => -(x * x + 4 * x + 1), -10, 10), -2, 1e-3); attendu("x^2+4x+1", "$x=-2$");
eq("q réciproque", (2 * 7 - 6) / 2 + 3, 7); attendu("f(x)=2x-6", "$\\dfrac{x}{2}+3$");
eq("q exp", exp(log(4) + log(2)), 8); attendu("\\ln 4", "$8$");
eq("q distance", hypot(5 - -1, -6 - 2), 10); attendu("distance entre", "$10$");
for (const t of grille(0, 6.28, 20)) { const x = 2 + 4 * Math.cos(t), y = -3 + 4 * Math.sin(t); eq("q cercle", x * x + y * y - 4 * x + 6 * y - 3, 0); }
attendu("centre et le rayon", "Centre $(2, -3)$, rayon 4");

console.log(`ch5 : ${n} contrôles, ${ko} échecs`);
process.exit(ko ? 1 : 0);
