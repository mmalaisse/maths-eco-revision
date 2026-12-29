// Vérification numérique indépendante du chapitre 9 (recherche sur grille, différences finies).
let n = 0, ko = 0;
const ok = (nom, c) => { n++; if (!c) { ko++; console.log('ÉCHEC', nom); } };
const eq = (nom, a, b, tol = 1e-3) => ok(`${nom} : obtenu ${a}, attendu ${b}`, Math.abs(a - b) <= tol);
const d = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const d2 = (f, x, h = 1e-4) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
function best(f, a, b, signe = 1, N = 600000) {
  let x = a, v = -Infinity;
  for (let i = 0; i <= N; i++) { const t = a + (b - a) * i / N; const y = signe * f(t); if (y > v) { v = y; x = t; } }
  return { x, v: signe * v };
}
const max = (f, a, b) => best(f, a, b, 1), min = (f, a, b) => best(f, a, b, -1);
function ext(nom, r, x, v) { eq(nom + ' point', r.x, x); eq(nom + ' valeur', r.v, v); }
function zeros(f, a, b, N = 20000) { // changements de signe de f'
  const z = []; const h = (b - a) / N;
  for (let i = 0; i < N; i++) {
    let l = a + i * h + h / 3, r = l + h; if (d(f, l) * d(f, r) >= 0) continue;
    for (let k = 0; k < 60; k++) { const m = (l + r) / 2; if (d(f, l) * d(f, m) <= 0) r = m; else l = m; }
    z.push((l + r) / 2);
  }
  return z;
}
const local = (f, c, s, e = 1e-2) => s * f(c) > s * f(c - e) && s * f(c) > s * f(c + e);

// Fiche 9.1 et 9.2
ext('fiche parabole', max(x => -x*x+6*x-5, -4, 10), 3, 4);
ext('fiche -f', min(x => x*x-6*x+5, -4, 10), 3, -4);
ext('fiche 2x+1 min', min(x => 2*x+1, 0, 4), 0, 1);
ext('fiche 2x+1 max', max(x => 2*x+1, 0, 4), 4, 9);
ext('fiche |x-2| min', min(x => Math.abs(x-2), 0, 5), 2, 0);
ext('fiche |x-2| max', max(x => Math.abs(x-2), 0, 5), 5, 3);
ext('fiche xe^-x', max(x => x*Math.exp(-x), -3, 20), 1, 0.368);
ext('fiche cuvette', min(x => 2*x*x-12*x+25, -10, 10), 3, 7);
// Figures
const fg1 = x => -(x**3)+6*x*x-9*x+5; eq('fig1 d', fg1(1), 1); eq('fig1 c', fg1(3), 5);
const fg3 = x => x**5/5-9*x**4/4+29*x**3/3-39*x*x/2+18*x;
[[0.4,4.643],[1,6.117],[2,5.733],[3,5.85],[3.8,6.564]].forEach(([x,y]) => eq('fig3 '+x, fg3(x), y));
ext('fig3 min en a', min(fg3, 0.4, 3.8), 0.4, 4.643); ext('fig3 max en b', max(fg3, 0.4, 3.8), 3.8, 6.564);
// Bornes atteintes
eq('1/x', 1/0.001, 1000); eq('x/(x+1) 9', 9/10, 0.9); eq('x/(x+1) 99', 99/100, 0.99);
const rec = x => x**3-3*x*x-9*x+5;
ext('recherche max', max(rec,-2,6), 6, 59); ext('recherche min', min(rec,-2,6), 3, -22);
[[-2,3],[-1,10],[3,-22],[6,59]].forEach(([x,y]) => eq('recherche f('+x+')', rec(x), y));
eq('TAF x²', d(x=>x*x, 2.5), (16-1)/3); eq('tangente', 5*2.5-6.25, 2.5**2);
// Économie
const pc = q => 20*q-(q*q+4*q+10);
ext('concurrence', max(pc,0,15), 8, 54); eq('pi0', pc(0), -10); eq('pi15', pc(15), 5); eq('pi6-pi5', pc(6)-pc(5), 5); eq('pi5', pc(5), 45);
ext('capacité 6', max(pc,0,6), 6, 50); ext('prix 3', max(q=>3*q-(q*q+4*q+10),0,15), 0, -10);
const mo = q => (100-2*q)*q-(20*q+300); ext('monopole', max(mo,0,50), 20, 500); eq('P*', 100-2*20, (100+20)/2);
const cm = q => (2*q*q+8*q+50)/q; ext('CM fiche', min(cm,0.5,50), 5, 28); eq('Cm(5)', d(q=>2*q*q+8*q+50,5), 28);
// Locaux
const lc = x => x**3-6*x*x+9*x+1; ok('loc max', local(lc,1,1)); ok('loc min', local(lc,3,-1)); eq('lc1', lc(1), 5); eq('lc3', lc(3), 1); eq('lc5', lc(5), 21); eq('lc-1', lc(-1), -15);
const q4 = x => x**4-4*x**3; ok('q4 min', local(q4,3,-1)); eq('q4(3)', q4(3), -27); eq("q4''(3)", d2(q4,3), 36, 1e-2); ok('q4 pas extremum en 0', q4(-0.01) > 0 && q4(0.01) < 0);
// Figure 9.6.1 : raccords
const s = t => 3*t*t-2*t**3;
eq('r1', 3-1.5*s(1), 1.5); eq('r2', 1.5+3.5*s(1), 5); eq('r3', 5-(3-2), 4); eq('r4', 4+2.5, 6.5);

// Exercices
let f = x => x**3-12*x+4, z = zeros(f,-10,10); eq('9.1 z1', z[0], -2); eq('9.1 z2', z[1], 2); eq('9.1 f(-2)', f(-2), 20); eq('9.1 f(2)', f(2), -12); eq('9.1 f(10)', f(10), 884);
ext('9.2', max(x=>-2*x*x+12*x-7,-10,15), 3, 11);
f = x => Math.abs(x-3)+1; ext('9.3 max', max(f,0,5), 0, 4); ext('9.3 min', min(f,0,5), 3, 1);
f = x => x*x+2*x; const p = (f(5)-f(1))/4; eq('9.4 pente', p, 8); eq('9.4 x*', d(f,3), p);
f = x => x**3-3*x*x-24*x+2; z = zeros(f,-10,10); eq('9.5 a', z[0], -2); eq('9.5 b', z[1], 4); ok('9.5 max', local(f,-2,1)); ok('9.5 min', local(f,4,-1)); eq('9.5 v1', f(-2), 30); eq('9.5 v2', f(4), -78);
f = x => 2*x**3-9*x*x+12*x-1; ext('9.6 max', max(f,0,3), 3, 8); ext('9.6 min', min(f,0,3), 0, -1);
eq('9.7a', 1/(2.001-2), 1000, 1e-6); eq('9.7a-', 1/(1.999-2), -1000, 1e-6);
ext('9.7b max', max(x=>x*x,-0.999999,2), 2, 4); ext('9.7b min', min(x=>x*x,-0.999999,2), 0, 0);
ext('9.7c', max(x=>Math.exp(-x),0,50), 0, 1);
const C8 = q => 0.5*q*q+3*q+72; ext('9.8', min(q=>C8(q)/q,0.5,60), 12, 15); eq('9.8 Cm', d(C8,12), 15);
const m9 = q => (120-3*q)*q-30*q-100; ext('9.9a', max(m9,0,40), 15, 575); eq('9.9 P', 120-45, 75); ext('9.9b', max(m9,0,10), 10, 500);
f = x => x*x*Math.exp(-x); ok('9.10 min', local(f,0,-1)); ok('9.10 max', local(f,2,1)); eq('9.10 v', f(2), 0.5413, 1e-4); eq('9.10 f(-1)', f(-1), Math.E); z = zeros(f,-5,10); eq('9.10 z', z.length, 2); ext('9.10 min global', min(f,-5,5), 0, 0);
f = x => x**4-8*x*x+3; ext('9.11 max', max(f,-1,3), 3, 12); ext('9.11 min', min(f,-1,3), 2, -13); eq('9.11 f(-1)', f(-1), -4); eq('9.11 f(0)', f(0), 3);
ok('9.11 locaux', f(-0.99) > f(-1) && local(f,0,1) && local(f,2,-1) && f(2.99) < f(3));
const C12 = q => q**3/3-5*q*q+30*q+10;
ext('9.12a', max(q=>14*q-C12(q),0,12), 8, 34/3); ext('9.12b', max(q=>8*q-C12(q),0,12), 0, -10); eq('9.12b loc', 8*(5+Math.sqrt(3))-C12(5+Math.sqrt(3)), -33.20, 1e-2);
f = x => x**3-3*x*x-9*x; eq('9.13 f\'(-1)', d(f,-1), 0); eq('9.13 f\'(3)', d(f,3), 0); ext('9.13 min', min(f,-2,5), 3, -27); eq('9.13 max', max(f,-2,5).v, 5); eq('9.13 f(-1)', f(-1), 5); eq('9.13 f(5)', f(5), 5); eq('9.13 f(-2)', f(-2), -2);
const Qt = t => max(q=>(200-4*q)*q-40*q-t*q, 0, 50, 1).x;
let bt = 0, bv = -1; for (let t = 0; t <= 160; t += 1) { const v = t*Qt(t); if (v > bv) { bv = v; bt = t; } }
eq('9.14 t', bt, 80); eq('9.14 T', bv, 800, 0.05); eq('9.14 Q', Qt(80), 10); eq('9.14 P', 200-4*Qt(80), 160, 0.01);

// Ajouts de la fiche
const fg2 = x => x <= 2 ? 3.5-0.5*(x-1)-(x-1)**2 : 2+2.5*Math.sqrt(x-2); ext('fig2 min', min(fg2,1,4), 2, 2); ok('fig2 sans point stationnaire', [1.001,1.5,1.99,2.01,3,3.99].every(x => Math.abs(d(fg2,x)) > 0.4));
for (const s of [1,-1]) eq('TAF x³', d(x=>x**3, s*1.1547), 4);
const p2 = q => 13*q-(q**3/3-4*q*q+20*q+5); ext('deux solutions', max(p2,0,10), 7, 27.667); [[0,-5],[1,-8.333],[10,-8.333]].forEach(([q,v]) => eq('p2 '+q, p2(q), v)); eq("p2''(1)", d2(p2,1), 6, 1e-2);
eq('9.12b racines', d(q=>8*q-C12(q),5-Math.sqrt(3)), 0); eq('x² bord', max(x=>x*x,0,1).x, 1);

// QCM
ext('qcm1', max(x=>7-(x-2)**2,-5,9), 2, 7);
ext('qcm3', max(x=>x*x,-1,3), 3, 9);
eq('qcm8', d(x=>x*x,3), 36/6);
ext('qcm9', max(x=>3*x-x**3,-3,1), -3, 18);
eq('qcm10', max(q=>30*q-(q*q+6*q+20),0,40).x, 12);
eq('qcm11', max(q=>(50-q)*q-10*q,0,50).x, 20);
const fp16 = x => (x-1)**2*(x-4); ok('qcm16', fp16(0.9)<0 && fp16(1.1)<0 && fp16(3.9)<0 && fp16(4.1)>0);
ext('qcm19', min(x=>x+9/x,0.1,30), 3, 6);

console.log(`ch9 : ${n} contrôles, ${ko} échecs`);
process.exit(ko ? 1 : 0);
