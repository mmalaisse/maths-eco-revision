// Recalcul numérique des résultats du chapitre 2 (aucune dépendance).
let total = 0, fails = 0;
const ok = (name, cond) => { total++; if (!cond) { fails++; console.log('ECHEC ' + name); } };
const eq = (name, a, b, tol = 1e-9) => ok(`${name} : ${a} != ${b}`, Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const sum = (arr) => arr.reduce((s, v) => s + v, 0);
const S = (a, b, f) => sum(range(a, b).map(f));
const pow = (a, n) => { let r = 1; for (let i = 0; i < Math.abs(n); i++) r *= a; return n < 0 ? 1 / r : r; };
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const C = (m, k) => fact(m) / (fact(m - k) * fact(k));
// Égalité d'expressions sur des points variés.
const PTS = [-7.3, -4.5, -2.6, -0.7, 0.3, 1.7, 2.9, 5.2, 8.8];
const same = (name, f, g) => PTS.forEach((x) => PTS.forEach((y) => eq(`${name} (${x},${y})`, f(x, y), g(x, y), 1e-8)));
// Ensemble de solutions : grille fine, bornes comprises.
const grid = range(-3000, 3000).map((i) => i / 100);
const set = (name, pred, sol) => { const bad = grid.filter((x) => pred(x) !== sol(x)); ok(`${name} (ex. x=${bad[0]})`, bad.length === 0); };

// ---- Fiche
eq('0,4545', 5 / 11, 0.4545454545454545);
eq('-10/11', -10 / 11, -0.9090909090909091);
ok('sqrt2/10 entre 0,1 et 0,2', Math.SQRT2 / 10 > 0.1 && Math.SQRT2 / 10 < 0.2);
same('puissances ex', (x) => pow(2 * pow(x, 3), 2) * pow(x, -1) / (8 * x * x), (x) => pow(x, 3) / 2);
eq('K 3 ans', 1000 * pow(1.05, 3), 1157.625);
eq('K 10 ans', Math.round(1000 * pow(1.05, 10) * 100) / 100, 1628.89);
eq('K passé', Math.round(1000 * pow(1.05, -3) * 100) / 100, 863.84);
eq('hausse baisse', 1.1 * 0.9, 0.99);
eq('15,76', Math.round((pow(1.05, 3) - 1) * 10000) / 100, 15.76);
same('réduction', (x, y) => 3*x*y - 5*x*x*y**3 + 2*x*y + 6*y**3*x*x - 3*x + 5*y*x + 8, (x, y) => x*x*y**3 + 10*x*y - 3*x + 8);
same('(a+b)^2', (a, b) => (a + b) ** 2, (a, b) => a*a + 2*a*b + b*b);
eq('51^2', 51 * 51, 2601); eq('49^2', 49 * 49, 2401); eq('52x48', 52 * 48, 2496);
same('fact slide', (x, y) => 5*x*x*y**3 - 15*x*y*y, (x, y) => 5*x*y*y*(x*y - 3));
same('3x3-12x', (x) => 3*x**3 - 12*x, (x) => 3*x*(x - 2)*(x + 2));
same('groupement', (x, y) => 4.2*x + 4.2*y + 2*x + 2*y, (x, y) => (x + y) * (4.2 + 2));
eq('18/24', 18 / 24, 3 / 4); eq('1/6+3/4', 1/6 + 3/4, 11/12); eq('mult', (2/3)*(9/4), 3/2); eq('div', (3/5)/(9/10), 2/3);
same('soustraction', (x) => 2/(x - 1) - 1/(x + 1), (x) => (x + 3)/(x*x - 1));
same('simplif', (x) => (x*x - 4)/(x*x + 2*x), (x) => (x - 2)/x);
eq('sqrt72', Math.sqrt(72), 6 * Math.SQRT2); eq('1/sqrt3', 1/Math.sqrt(3), Math.sqrt(3)/3);
eq('conj', 1/(Math.sqrt(5) - 2), Math.sqrt(5) + 2);
eq('8^(2/3)', 8 ** (2/3), 4); eq('25^1.5', 25 ** 1.5, 125); eq('16^-.75', 16 ** -0.75, 1/8);
eq('croissance', Math.cbrt(1.331), 1.1); eq('cbrt-8', Math.cbrt(-8), -2); eq('64^(1/6)', 64 ** (1/6), 2);
set('7-3x>1', (x) => 7 - 3*x > 1, (x) => x < 2);
set('1/x<1', (x) => x !== 0 && 1/x < 1, (x) => x < 0 || x > 1);
set('(x-1)(3-x)>0', (x) => (x - 1)*(3 - x) > 0, (x) => x > 1 && x < 3);
set('|x-2|<3', (x) => Math.abs(x - 2) < 3, (x) => x > -1 && x < 5);
set('|2x+1|>=7', (x) => Math.abs(2*x + 1) >= 7, (x) => x <= -4 || x >= 3);
set('(x-4)(x+2)>0', (x) => (x - 4)*(x + 2) > 0, (x) => x < -2 || x > 4);
set('(x-2)/(x+1)<=0', (x) => x !== -1 && (x - 2)/(x + 1) <= 0, (x) => x > -1 && x <= 2);
ok('profit', range(0, 1500).map((i) => i / 10).every((q) => ((q - 20)*(100 - q) > 0) === (q > 20 && q < 100)));
eq('somme carrés', S(1, 4, (i) => i*i), 30); eq('somme impairs', S(3, 6, (k) => 2*k - 1), 32);
{
  const x = [8, 12, 13], m = sum(x) / 3;
  eq('moyenne notes', m, 11); eq('écarts', sum(x.map((v) => v - m)), 0);
  eq('var 1', sum(x.map((v) => (v - m) ** 2)) / 3, 14/3); eq('var 2', sum(x.map((v) => v*v)) / 3 - m*m, 14/3);
}
eq('gauss100', S(1, 100, (i) => i), 5050);
eq('C42', C(4, 2), 6);
for (let m = 0; m <= 6; m++) {
  const pascal = [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1],[1,5,10,10,5,1],[1,6,15,20,15,6,1]][m];
  pascal.forEach((v, k) => eq(`pascal ${m},${k}`, v, C(m, k)));
}
same('(x+3)^4', (x) => (x + 3) ** 4, (x) => x**4 + 12*x**3 + 54*x*x + 108*x + 81);
same('(x-2)^3', (x) => (x - 2) ** 3, (x) => x**3 - 6*x*x + 12*x - 8);
eq('1.03^4', pow(1.03, 4), 1.12550881);
{
  const A = [[3,5,2],[4,1,6]];
  [10, 11].forEach((v, i) => eq('ligne', sum(A[i]), v));
  [7, 6, 8].forEach((v, j) => eq('colonne', A[0][j] + A[1][j], v));
  eq('total', sum(A.flat()), 21);
}
eq('somme ij', S(1, 2, (i) => S(1, 3, (j) => i*j)), 18);

ok('soustraction inégalités', 5 > 4 && 3 > 1 && 5 - 3 < 4 - 1);
{ // choix de 2 parenthèses sur 4, compté à la main
  let n = 0; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j) n++;
  eq('choix ordonnés', n, 12); eq('choix 2 parmi 4', n/2, C(4, 2));
}
same('(√a+√b)²', (a, b) => (Math.sqrt(a*a) + Math.sqrt(b*b))**2, (a, b) => a*a + b*b + 2*Math.abs(a)*Math.abs(b));

// ---- Exercices
eq('2.1a', pow(2,5)*pow(2,-3)/pow(2,4), 0.25);
same('2.1b', (x, y) => (3*x*x*y)**3 / (9*x**4*y**5), (x, y) => 3*x*x/(y*y));
eq('2.1c', (3*4*3)**3 / (9*16*243), 4/3);
eq('2.2a', 5/6 - 3/8 + 1/4, 17/24); eq('2.2b', (4/9)/(8/3), 1/6);
same('2.2c', (x) => (x*x - 9)/(x*x + 6*x + 9), (x) => (x - 3)/(x + 3));
eq('2.2d', 3/11, 0.2727272727272727);
same('2.3a', (x, y) => (3*x - 2*y)**2, (x, y) => 9*x*x - 12*x*y + 4*y*y);
same('2.3b', (x) => 4*x*x - 25, (x) => (2*x - 5)*(2*x + 5));
same('2.3c', (a, b) => 6*a**3*b - 9*a*a*b*b, (a, b) => 3*a*a*b*(2*a - 3*b));
eq('2.3d', 103*97, 9991);
{
  let k = 2000, s = 2000;
  for (let i = 0; i < 5; i++) { k += k*0.03; s += 60; }
  eq('2.4a', Math.round(k*100)/100, 2318.55); eq('2.4b', s, 2300); eq('2.4c', Math.round((k - s)*100)/100, 18.55);
}
eq('2.5a', 16 ** 0.75, 8); eq('2.5b', 27 ** (-2/3), 1/9); eq('2.5c', pow(-2, 5), -32);
eq('2.5d', Math.sqrt(50) + Math.sqrt(18) - Math.sqrt(8), 6*Math.SQRT2);
eq('2.5e', 6/(Math.sqrt(7) - 1), Math.sqrt(7) + 1);
eq('2.6a', 5000*1.08*1.08, 5832); eq('2.6b', Math.round(5000/(1.08**3)*100)/100, 3969.16); eq('2.6c', (1.2*0.8 - 1)*100, -4);
set('2.7a', (x) => 5 - 2*x >= 11, (x) => x <= -3);
set('2.7b', (x) => 3*(x - 1) < 5*x + 7, (x) => x > -5);
ok('2.7c', range(0, 1000).every((q) => (20*q - (1200 + 8*q) > 0) === (q > 100)));
set('2.8a', (x) => Math.abs(2*x - 5) === 9, (x) => x === -2 || x === 7);
set('2.8b', (x) => Math.abs(x - 3) < 4, (x) => x > -1 && x < 7);
set('2.8c', (x) => Math.abs(2*x + 1) >= 5, (x) => x <= -3 || x >= 2);
ok('2.8d', range(400, 600).every((m) => (Math.abs(m - 500) <= 8) === (m >= 492 && m <= 508)));
{
  const x = [12, 15, 9, 18, 16], m = sum(x)/5;
  eq('2.9a', m, 14); eq('2.9b', sum(x.map((v) => v - m)), 0);
  eq('2.9c1', sum(x.map((v) => (v - m)**2))/5, 10); eq('2.9c2', sum(x.map((v) => v*v))/5 - m*m, 10);
  eq('2.9d', sum(x.map((v) => 2*v - 3)), 125);
}
set('2.10a', (x) => x !== 4 && (2*x - 6)*(x + 1)/(4 - x) >= 0, (x) => x <= -1 || (x >= 3 && x < 4));
set('2.10b', (x) => x !== 2 && (x + 3)/(x - 2) <= 2, (x) => x < 2 || x >= 7);
same('2.11a', (x) => (x + 2)**5, (x) => x**5 + 10*x**4 + 40*x**3 + 80*x*x + 80*x + 32);
{
  let p = [1];
  for (let i = 0; i < 6; i++) { const q = Array(p.length + 1).fill(0); p.forEach((c, d) => { q[d] += -3*c; q[d+1] += 2*c; }); p = q; }
  eq('2.11b', p[3], -4320);
}
eq('2.11c approx', 1 + 6*0.02 + 15*0.0004, 1.126);
eq('2.11c exact', Math.round(pow(1.02, 6)*1e6)/1e6, 1.126162);
ok('2.11c écart', pow(1.02, 6) - 1.126 < 0.0002);
eq('2.12a', S(1, 50, (k) => 3*k - 2), 3725);
eq('2.12b', S(1, 3, (i) => S(1, 4, (j) => 2*i + j)), 78);
eq('2.12c', S(1, 4, (i) => S(1, i, (j) => j)), 20);
eq('2.12d', S(1, 6, () => S(1, 4, () => 5)), 120);

// ---- QCM
eq('q2', 1 + 1/5, 1.2);
same('q3', (a) => (a**3)**4 / a**2, (a) => a**10);
eq('q4', 100*pow(1.1, 3), 133.1);
same('q5', (x) => (2*x - 3)**2, (x) => 4*x*x - 12*x + 9);
same('q6', (x) => (x*x - 16)/(x - 4), (x) => x + 4);
eq('q7', 1/2 + 1/3, 5/6);
eq('q8', 64 ** (-2/3), 1/16);
eq('q9', Math.sqrt((-5)**2), 5);
set('q10', (x) => -4*x < 12, (x) => x > -3);
set('q11', (x) => (x - 2)*(x - 5) < 0, (x) => x > 2 && x < 5);
set('q12', (x) => x !== 3 && (x - 1)/(x - 3) <= 0, (x) => x >= 1 && x < 3);
set('q13', (x) => Math.abs(x + 2) < 5, (x) => x > -7 && x < 3);
eq('q14', S(1, 4, (i) => i + 2), 18);
eq('q15', 25 - 4*4, 9);
eq('q16', C(5, 3), 10);

console.log(`ch2 : ${total} contrôles, ${fails} échecs`);
process.exit(fails ? 1 : 0);
