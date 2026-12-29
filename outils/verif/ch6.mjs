// Vérification numérique indépendante du chapitre 6 (différences finies, évaluation directe).
let n = 0, ko = 0;
const eq = (nom, obtenu, attendu, tol = 1e-5) => {
  n++;
  if (!(Math.abs(obtenu - attendu) <= tol * Math.max(1, Math.abs(attendu)))) {
    ko++; console.log(`ÉCHEC ${nom} : ${obtenu} au lieu de ${attendu}`);
  }
};
const vrai = (nom, c) => { n++; if (!c) { ko++; console.log(`ÉCHEC ${nom}`); } };
const d = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const d2 = (f, x, h = 1e-4) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
const lim = (f, a, h = 1e-6) => (f(a - h) + f(a + h)) / 2;
// compare une formule de dérivée à la différence finie en plusieurs points
const der = (nom, f, g, xs = [0.7, 1.3, 2.4]) => xs.forEach((x) => eq(`${nom} en ${x}`, d(f, x), g(x), 1e-4));
const { exp, log: ln, sqrt, E, abs } = Math;

// ---------- Fiche : figures et pentes ----------
const f11 = (x) => 3.5 - (x - 6) ** 2 / 8;
eq('fig1 f(4)', f11(4), 3); eq('fig1 pente', d(f11, 4), 0.5);
const f12 = (x) => (x <= 4 ? 3 + (x - 4) ** 3 / 27 : 3 - (x - 4) ** 3 / 54);
eq('P', f12(1), 2); eq('Q', f12(4), 3); eq('R', f12(7), 2.5);
eq("f'(1)", d(f12, 1), 1); eq("f'(4)", d(f12, 4), 0); eq("f'(7)", d(f12, 7), -0.5);

// ---------- 6.2 ----------
const sq = (x) => x * x;
[[1, 3], [0.5, 2.5], [0.1, 2.1], [0.01, 2.01], [-0.01, 1.99]].forEach(([h, p]) => eq(`sécante h=${h}`, (sq(1 + h) - 1) / h, p, 1e-9));
der('x²', sq, (x) => 2 * x);
eq('(1/x)\'(2)', d((x) => 1 / x, 2), -0.25); eq('racine\'(4)', d(sqrt, 4), 0.25);
[[1, 2, -1], [-1, -2, -1], [0.5, 1, -0.25]].forEach(([a, m, p]) => { eq('pente tg', d(sq, a), m); eq('ord tg', sq(a) - d(sq, a) * a, p); });

// ---------- 6.3 ----------
const c = (x) => x ** 3 - 3 * x * x - 9 * x + 5;
der('cubique', c, (x) => 3 * (x + 1) * (x - 3), [-3, 0, 4]);
eq('f(-1)', c(-1), 10); eq('f(3)', c(3), -22);
vrai('variations', d(c, -2) > 0 && d(c, 1) < 0 && d(c, 4) > 0);

// ---------- 6.4 ----------
const C = (x) => 100 + 20 * x + 0.5 * x * x;
eq('C10', C(10), 350); eq('C20', C(20), 700); eq('moyen', (C(20) - C(10)) / 10, 35);
eq('marg', d(C, 10), 30); eq('rel', d(C, 10) / C(10), 0.0857, 1e-4); eq('C11', C(11), 380.5);

// ---------- 6.5 ----------
const g = (x) => (exp(x) - 1) / x;
[[-1, 0.6321], [-0.1, 0.9516], [-0.01, 0.995], [-0.001, 0.9995], [0.001, 1.0005], [0.01, 1.005], [0.1, 1.0517], [1, 1.7183]]
  .forEach(([x, v]) => eq(`table ${x}`, Number(g(x).toFixed(4)), v, 1e-9));
eq('lim subst', lim((x) => (x * x + 3 * x) / (x + 1), 2), 10 / 3);
eq('lim a', lim((x) => (x * x - 9) / (x - 3), 3), 6);
eq('lim b', lim((x) => (x * x - 5 * x + 6) / (x * x - 4), 2), -0.25);
eq('lim c', lim((x) => (sqrt(x) - 2) / (x - 4), 4), 0.25);

// ---------- 6.6 à 6.8 ----------
der('x^3+5', (x) => x ** 3 + 5, (x) => 3 * x * x);
der('4x^5', (x) => 4 * x ** 5, (x) => 20 * x ** 4);
der('1/x', (x) => 1 / x, (x) => -1 / x ** 2);
der('x^-3', (x) => x ** -3, (x) => -3 / x ** 4);
der('x√x', (x) => x * sqrt(x), (x) => 1.5 * sqrt(x));
der('poly', (x) => 3 * x ** 4 - 5 * x * x + 7 * x - 2, (x) => 12 * x ** 3 - 10 * x + 7);
der('produit', (x) => (x * x + 1) * (x ** 3 - 2 * x), (x) => 5 * x ** 4 - 3 * x * x - 2);
der('R', (q) => (50 - 2 * q) * q, (q) => 50 - 4 * q);
der('quot a', (x) => (2 * x + 1) / (x - 3), (x) => -7 / (x - 3) ** 2, [0, 1, 5]);
der('quot b', (x) => x * x / (x * x + 1), (x) => 2 * x / (x * x + 1) ** 2);
der('CM', (q) => C(q) / q, (q) => -100 / q ** 2 + 0.5, [5, 14, 20]);
eq('CM min', d((q) => C(q) / q, sqrt(200)), 0); eq('racine 200', sqrt(200), 14.14, 1e-3);
der('comp a', (x) => (x * x + 1) ** 5, (x) => 10 * x * (x * x + 1) ** 4);
der('comp b', (x) => sqrt(3 * x + 4), (x) => 3 / (2 * sqrt(3 * x + 4)));
der('comp c', (x) => 1 / (x ** 3 + 2) ** 2, (x) => -6 * x * x / (x ** 3 + 2) ** 3);
der('comp d', (x) => (1 + sqrt(x)) ** 4, (x) => 2 * (1 + sqrt(x)) ** 3 / sqrt(x));
der('comp e', (x) => x * x * sqrt(1 + x * x), (x) => (3 * x ** 3 + 2 * x) / sqrt(1 + x * x));
der('(3x+1)^4', (x) => (3 * x + 1) ** 4, (x) => 12 * (3 * x + 1) ** 3);
eq('dC/dt', d((t) => { const q = 10 + 2 * t; return 0.5 * q * q + 20 * q; }, 5), 80);

// ---------- 6.9 ----------
const q4 = (x) => x ** 4 - 2 * x ** 3;
[-1, 0.5, 2].forEach((x) => eq("f''", d2(q4, x), 12 * x * (x - 1), 1e-4));
der("f'''", (x) => 12 * x * x - 12 * x, (x) => 24 * x - 12);
vrai('concavité', d2(q4, 0.5) < 0 && d2(q4, 2) > 0 && d2(q4, -1) > 0);
[1, 4].forEach((L) => eq("Q''", d2(sqrt, L), -0.25 * L ** -1.5, 1e-4));

// ---------- 6.10 et 6.11 ----------
der('e^-3x', (x) => exp(-3 * x), (x) => -3 * exp(-3 * x));
der('e^x²', (x) => exp(x * x), (x) => 2 * x * exp(x * x), [0.5, 1]);
der('xe^x', (x) => x * exp(x), (x) => (1 + x) * exp(x));
der('e^x/x', (x) => exp(x) / x, (x) => (x - 1) * exp(x) / x ** 2);
der('x²e^-x', (x) => x * x * exp(-x), (x) => x * (2 - x) * exp(-x));
der('2^x', (x) => 2 ** x, (x) => 2 ** x * ln(2));
der('3^x²', (x) => 3 ** (x * x), (x) => 3 ** (x * x) * ln(3) * 2 * x, [0.5, 1.2]);
const K = (t) => 1000 * 1.05 ** t;
eq("K'(0)", d(K, 0), 48.79, 1e-4); eq('ln1.05', ln(1.05), 0.0488, 1e-3);
der('ln5x', (x) => ln(5 * x), (x) => 1 / x);
der('ln(x²+1)', (x) => ln(x * x + 1), (x) => 2 * x / (x * x + 1));
der('xlnx', (x) => x * ln(x), (x) => ln(x) + 1);
der('ln^3', (x) => ln(x) ** 3, (x) => 3 * ln(x) ** 2 / x);
der('lnx/x', (x) => ln(x) / x, (x) => (1 - ln(x)) / x ** 2);
const yl = (x) => x * x * sqrt(x + 1) / (x + 3) ** 3;
eq('y(3)', yl(3), 1 / 12); eq("y'(3)", d(yl, 3), 7 / 288); eq('parenthèse', 2 / 3 + 1 / 8 - 3 / 6, 7 / 24);
der('x^x', (x) => x ** x, (x) => x ** x * (ln(x) + 1));
eq('x^x en 2', d((x) => x ** x, 2), 6.77, 1e-3);
eq('log10', d(Math.log10, 10), 0.0434, 1e-3);

// ---------- Ajouts de la reprise ----------
for (let x = -0.019; x <= 0.019; x += 0.0007) vrai('précision 0,01', abs(g(x) - 1) < 0.01);
eq('lim racine', lim((x) => sqrt(x * x + 5), 2), 3);
eq('lim (x²-1)/(x-1)', lim((x) => (x * x - 1) / (x - 1), 1), 2);
eq('rectangle', 3.01 * 5.02 - 15, 0.1102, 1e-9);
eq('(x²+1)^5 en 1', d((x) => (x * x + 1) ** 5, 1), 160);
eq('gain en un an', K(1) - K(0), 50, 1e-9);
[-1.5, 0.3, 2].forEach((a) => der(`x^${a}`, (x) => x ** a, (x) => a * x ** (a - 1)));

// ---------- Exercices ----------
// 6.1
eq('6.1a', d((x) => 3 * x ** 4 - 2 * x * x + 5 * x - 7, 1), 13);
eq('6.1b', d((x) => 4 * sqrt(x) + 6 / x ** 2, 4), 13 / 16);
// 6.2
const e2 = (x) => x * x - 3 * x;
eq('6.2a', d(e2, 2), 1); eq('6.2b', e2(2) - d(e2, 2) * 2, -4);
// 6.3
const m3 = (3 - 5) / (6 - 2); eq('6.3a', m3, -0.5); eq('6.3b', 5 - m3 * 2, 6);
// 6.4
eq('6.4a', lim((x) => (2 * x * x - 5) / (x + 1), 3), 13 / 4);
eq('6.4b', lim((x) => (x * x - 25) / (x - 5), 5), 10);
eq('6.4c', lim((x) => (x * x + x - 2) / (x * x - 1), 1), 1.5);
eq('6.4d', lim((h) => (exp(3 * h) - 1) / h, 0), 3);
// 6.5
eq('6.5a', d((x) => (2 * x - 1) * (x * x + 4), 1), 12);
eq('6.5b', d((x) => (3 * x + 2) / (x * x + 1), 1), -1);
eq('6.5c', d((x) => (x * x - 1) / (x + 2), 1), 2 / 3);
// 6.6
eq('6.6a', d((x) => (2 * x ** 3 - 1) ** 4, 1), 24);
eq('6.6b', d((x) => sqrt(x * x + 9), 4), 0.8);
eq('6.6c', d((x) => exp(1 - x * x), 1), -2);
eq('6.6d', d((x) => ln(3 * x * x + 1), 1), 1.5);
// 6.7 : intervalle de croissance trouvé sur grille
const f7 = (x) => -(x ** 3) + 6 * x * x + 15 * x - 4;
const montee = [];
for (let i = -1000; i <= 1000; i++) { const x = i / 100; if (f7(x + 0.01) > f7(x)) montee.push(x); }
eq('6.7 p', montee[0], -1); eq('6.7 q', montee[montee.length - 1] + 0.01, 5);
eq('6.7 f(p)', f7(-1), -12); eq('6.7 f(q)', f7(5), 96);
// 6.8
const C8 = (q) => 0.1 * q ** 3 - 2 * q * q + 30 * q + 500;
eq('6.8a', d(C8, 10), 20); eq('6.8b', C8(11) - C8(10), 21.1); eq('6.8c', (C8(20) - C8(10)) / 10, 40);
eq('6.8d', 100 * d(C8, 10) / C8(10), 2.86, 2e-3); eq('C8(10)', C8(10), 700); eq('C8(20)', C8(20), 1100);
// 6.9
const P = (t) => 5000 * exp(0.03 * t), V = (t) => 8000 * 0.85 ** t;
eq('6.9a', d(P, 10), 202.48, 1e-4); eq('6.9b', d(P, 10) / P(10), 0.03);
eq('6.9c', d(V, 0), -1300.15, 1e-5); eq('6.9d', d(V, 0) / V(0), -0.1625, 1e-3);
// 6.10
const f10 = (x) => x * exp(-x);
eq('6.10a', d(f10, 1), 0);
[0, 1, 3].forEach((x) => eq("6.10b", d2(f10, x), (x - 2) * exp(-x), 1e-4));
eq('6.10c', d2(f10, 2), 0, 1e-4); vrai('6.10 convexe', d2(f10, 3) > 0 && d2(f10, 1) < 0);
// 6.11 : minimum sur grille
const C11 = (q) => 2 * q * q + 10 * q + 200, CM = (q) => C11(q) / q;
let best = 0.01;
for (let i = 1; i <= 5000; i++) if (CM(i / 100) < CM(best)) best = i / 100;
eq('6.11b', best, 10); eq('6.11c moyen', CM(10), 50); eq('6.11c marg', d(C11, 10), 50);
[4, 17].forEach((q) => eq('6.11a', d(CM, q), (d(C11, q) - CM(q)) / q));
// 6.12
eq('6.12a', d((x) => (x + 1) ** 3 * (2 * x - 1) ** 2 / sqrt(x * x + 3), 1), 21);
const z = (x) => x ** sqrt(x);
eq('6.12b', d(z, 4), 13.545, 1e-4);
der('6.12b formule', z, (x) => z(x) * (ln(x) + 2) / (2 * sqrt(x)));
// 6.13
const f13 = (x) => ln(x) / x;
eq('6.13a', d(f13, 1), 1); eq('6.13a f(1)', f13(1), 0);
let xm = 1;
for (let i = 100; i <= 1000; i++) if (f13(i / 100) > f13(xm)) xm = i / 100;
eq('6.13b x', xm, E, 2e-3); eq('6.13b max', f13(E), 0.368, 2e-3);
[1, 3, 6].forEach((x) => eq("6.13c f''", d2(f13, x), (2 * ln(x) - 3) / x ** 3, 1e-4));
eq('6.13c x', E ** 1.5, 4.482, 2e-4); eq('6.13c zéro', d2(f13, E ** 1.5), 0, 1e-4);
// 6.14
const R = (p) => p * 100 * exp(-0.05 * p);
let pm = 1;
for (let p = 1; p <= 60; p += 0.01) if (R(p) > R(pm)) pm = p;
eq('6.14a', pm, 20, 1e-3); eq('6.14b', R(20), 735.76, 1e-5);
eq('6.14c R(10)', R(10), 606.53, 1e-5); eq('6.14c pente', d(R, 10), 30.33, 2e-4);
eq('6.14d', d((t) => R(10 + 2 * t), 0), 60.65, 1e-4);

// ---------- QCM ----------
eq('q tangente', 2 - 4 * 3, -10);
eq('q x^-4', d((x) => x ** -4, 1.5), -4 / 1.5 ** 5);
der('q produit', (x) => (x * x + 1) * (x - 3), (x) => 3 * x * x - 6 * x + 1);
der('q quotient', (x) => x / (x + 1), (x) => 1 / (x + 1) ** 2);
der('q compo', (x) => (5 * x - 2) ** 3, (x) => 15 * (5 * x - 2) ** 2);
der('q e4x', (x) => exp(4 * x), (x) => 4 * exp(4 * x), [0.2, 0.8]);
der('q 3^x', (x) => 3 ** x, (x) => 3 ** x * ln(3));
der('q ln', (x) => ln(x * x + 5), (x) => 2 * x / (x * x + 5));
eq('q lim', lim((x) => (x * x - 4) / (x - 2), 2), 4);
const q13 = (x) => x ** 3 - 12 * x;
vrai('q décroissance', d(q13, -3) > 0 && d(q13, -1.9) < 0 && d(q13, 1.9) < 0 && d(q13, 3) > 0);
const Cq = (q) => q * q + 3 * q + 10;
eq('q marg', d(Cq, 5), 13); eq('q total', Cq(5), 50); eq('q moyen', Cq(5) / 5, 10); eq('q diff', Cq(6) - Cq(5), 14);
eq('q relatif', 2 / 50, 0.04);
[0.3, 1].forEach((x) => eq('q seconde', d2((t) => t ** 4 + exp(2 * t), x), 12 * x * x + 4 * exp(2 * x), 1e-4));
der('q log10', Math.log10, (x) => 1 / (x * ln(10)));
vrai('q abs', Math.sign((abs(1e-6)) / 1e-6) !== Math.sign(abs(-1e-6) / -1e-6));

console.log(`ch6 : ${n} contrôles, ${ko} échecs`);
process.exit(ko ? 1 : 0);
