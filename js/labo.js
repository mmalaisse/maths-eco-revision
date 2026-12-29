// Le labo : des graphiques qu'on manipule avec des curseurs.
import { compile } from './expr.js';
import { tracer, nombre } from './graph.js';
import { rendre } from './rendu.js';
import { el } from './jeux.js';

const BASES = { 'x²': 'x^2', '√x': 'sqrt(x)', '|x|': 'abs(x)', '1/x': '1/x', 'x³': 'x^3', 'eˣ': 'exp(x)', 'ln x': 'ln(x)' };
const c = (v) => `(${v})`;
const signe = (v, d = 2) => `${v < 0 ? '−' : '+'} ${nombre(Math.abs(v), d)}`;
const facto = (n) => (n < 2 ? 1 : n * facto(n - 1));

const TAYLOR = {
  'eˣ autour de 0': { f: 'exp(x)', d: () => 1, x: [-4, 4], y: [-3, 12] },
  'ln(1+x) autour de 0': { f: 'ln(1+x)', d: (k) => (k ? (-1) ** (k + 1) * facto(k - 1) : 0), x: [-1.5, 3], y: [-4, 4] },
  '√(1+x) autour de 0': { f: 'sqrt(1+x)', d: (k) => { let r = 1; for (let i = 0; i < k; i++) r *= 0.5 - i; return r; }, x: [-1.5, 4], y: [-1, 3.5] },
};

export const EXPERIENCES = [
  {
    id: 'transformations', titre: 'Déplacer et étirer un graphique', chapitre: '5.1',
    intro: 'La courbe pointillée est $f$, la courbe pleine est $y = c\\,f(x+a)+b$. Trouve quel curseur va « dans le mauvais sens ».',
    choix: Object.keys(BASES), curseurs: [['a', 'a (dans la parenthèse)', -4, 4, 0.5, 0], ['b', 'b (ajouté à la fin)', -4, 4, 0.5, 0], ['c', 'c (multiplie)', -3, 3, 0.25, 1]],
    dessin({ choix, a, b, c: k }) {
      const f = BASES[choix], g = `${c(k)}*${c(f.replace(/(?<![a-z])x(?!p)/g, `(x+${c(a)})`))}+${c(b)}`;
      return {
        spec: { x: [-6, 6], y: [-6, 6], xlabel: 'x', ylabel: 'y', courbes: [{ f, couleur: 'gris', pointille: true, label: 'f' }, { f: g, couleur: 'bleu' }], legende: 'Graphique de départ et graphique transformé' },
        texte: [a ? `Horizontalement : ${nombre(Math.abs(a))} vers la **${a > 0 ? 'gauche' : 'droite'}**.` : 'Pas de déplacement horizontal.',
          b ? `Verticalement : ${nombre(Math.abs(b))} vers le **${b > 0 ? 'haut' : 'bas'}**.` : 'Pas de déplacement vertical.',
          k === 0 ? 'c = 0 : tout est aplati sur une droite horizontale.' : `${Math.abs(k) === 1 ? 'Pas d’étirement' : Math.abs(k) > 1 ? 'Étiré verticalement' : 'Comprimé verticalement'}${k < 0 ? ', puis réfléchi par rapport à l’axe des x' : ''}.`],
      };
    },
  },
  {
    id: 'tangente', titre: 'De la sécante à la tangente', chapitre: '6.2',
    intro: 'Rapproche $h$ de 0 : la pente de la sécante devient la dérivée $f\'(a)$.',
    choix: ['x²', '√x', 'x³', 'eˣ', 'ln x'], curseurs: [['a', 'a (le point)', 0.25, 2, 0.25, 1], ['h', 'h (l’écart)', 0.01, 2, 0.01, 1.5]],
    dessin({ choix, a, h }) {
      const F = BASES[choix], f = compile(F), p = (f(a + h) - f(a)) / h, d = (f(a + 1e-5) - f(a - 1e-5)) / 2e-5;
      return {
        spec: { x: [-1, 4.5], y: [-2, 8], xlabel: 'x', ylabel: 'y', courbes: [{ f: F, couleur: 'bleu', label: 'f' }, { f: `${c(f(a))}+${c(d)}*(x-${c(a)})`, couleur: 'gris', pointille: true }, { f: `${c(f(a))}+${c(p)}*(x-${c(a)})`, couleur: 'rose' }],
          points: [{ x: a, y: f(a), label: 'P' }, { x: a + h, y: f(a + h), label: h > 0.25 ? 'Q' : '' }], legende: 'Sécante (rose) et tangente (pointillés)' },
        texte: [`Pente de la sécante : $\\dfrac{f(a+h)-f(a)}{h} \\approx ${nombre(p, 4).replace(',', '{,}').replace('−', '-')}$`, `Dérivée : $f'(a) \\approx ${nombre(d, 4).replace(',', '{,}').replace('−', '-')}$`, `Écart : ${nombre(Math.abs(p - d), 4)}`],
      };
    },
  },
  {
    id: 'taylor', titre: 'L’approximation de Taylor', chapitre: '7.5',
    intro: 'Augmente le degré du polynôme et regarde sur quelle zone il colle à la fonction.',
    choix: Object.keys(TAYLOR), curseurs: [['n', 'n (degré)', 1, 8, 1, 1], ['x', 'x (où comparer)', -0.9, 2, 0.1, 1]],
    dessin({ choix, n, x }) {
      const t = TAYLOR[choix], coef = Array.from({ length: n + 1 }, (_, k) => t.d(k) / facto(k));
      const P = coef.map((v, k) => `${c(v.toFixed(10))}*x^${k}`).join('+'), vrai = compile(t.f)(x), app = compile(P)(x);
      return {
        spec: { x: t.x, y: t.y, xlabel: 'x', ylabel: 'y', courbes: [{ f: t.f, couleur: 'bleu', label: 'f' }, { f: P, couleur: 'rose', label: `degré ${n}` }], points: [{ x, y: vrai }], segments: [{ de: [x, vrai], a: [x, app], couleur: 'rose' }], legende: 'La fonction et son polynôme de Taylor' },
        texte: [`Valeur exacte : ${nombre(vrai, 5)}`, `Polynôme de degré ${n} : ${nombre(app, 5)}`, `Erreur : ${nombre(Math.abs(vrai - app), 5)}`],
      };
    },
  },
  {
    id: 'concavite', titre: 'Le segment et la courbe', chapitre: '8.2',
    intro: 'Fais glisser $\\lambda$ : le point du segment vaut $\\lambda f(a)+(1-\\lambda)f(b)$, celui de la courbe $f(\\lambda a+(1-\\lambda)b)$.',
    choix: ['√x', 'ln x', 'x²', 'eˣ', '1/x'], curseurs: [['a', 'a', 0.25, 1.5, 0.25, 0.5], ['b', 'b', 2, 4, 0.25, 3.5], ['l', 'λ', 0, 1, 0.05, 0.5]],
    dessin({ choix, a, b, l }) {
      const F = BASES[choix], f = compile(F), x = l * a + (1 - l) * b, corde = l * f(a) + (1 - l) * f(b), haut = Math.max(f(a), f(b), 2.5) * 1.15;
      const cmp = Math.abs(f(x) - corde) < 1e-9 ? '=' : f(x) > corde ? '>' : '<';
      return {
        spec: { x: [-0.3, 4.6], y: [Math.min(-0.3, f(a) * 1.3), haut], xlabel: 'x', ylabel: 'y', courbes: [{ f: F, couleur: 'bleu', label: 'f' }], segments: [{ de: [a, f(a)], a: [b, f(b)], couleur: 'rose' }, { de: [x, corde], a: [x, f(x)], couleur: 'gris', pointille: true }],
          points: [{ x: a, y: f(a), label: 'A' }, { x: b, y: f(b), label: 'B' }, { x, y: f(x) }, { x, y: corde, ouvert: true }], legende: 'Point plein : sur la courbe. Point vide : sur le segment.' },
        texte: [`Sur la courbe : ${nombre(f(x), 3)}`, `Sur le segment : ${nombre(corde, 3)}`, cmp === '=' ? 'Aux extrémités, les deux points se confondent.' : `Courbe **${cmp === '>' ? 'au-dessus' : 'en dessous'}** du segment : c’est le comportement d’une fonction **${cmp === '>' ? 'concave' : 'convexe'}**.`],
      };
    },
  },
  {
    id: 'profit', titre: 'Maximiser le profit', chapitre: '9.5',
    intro: 'Un monopole fait face à $P = a - bQ$ et supporte le coût $C(Q) = 20 + cQ + 0{,}5\\,Q^2$. Le meilleur $Q$ est là où $R\'(Q)=C\'(Q)$.',
    curseurs: [['a', 'a (prix maximal)', 15, 40, 1, 30], ['b', 'b (pente de la demande)', 0.5, 3, 0.25, 1], ['c', 'c (coût par unité)', 0, 20, 1, 6], ['Q', 'Q (ta production)', 0, 20, 0.5, 4]],
    dessin({ a, b, c: k, Q }) {
      const R = `(${a}-${b}*x)*x`, C = `20+${k}*x+0.5*x^2`, pi = compile(`${R}-(${C})`), Qo = Math.max(0, (a - k) / (2 * b + 1)), Rm = a - 2 * b * Q, Cm = k + Q;
      return {
        spec: { x: [0, 20], y: [-60, Math.max(120, (a * a) / (4 * b) * 1.15)], xlabel: 'Q', ylabel: '€', courbes: [{ f: R, couleur: 'violet', label: 'Recette R' }, { f: C, couleur: 'orange', label: 'Coût C' }, { f: `${R}-(${C})`, couleur: 'rose', label: 'Profit π' }],
          points: [{ x: Q, y: pi(Q) }, { x: Qo, y: pi(Qo), ouvert: true, label: 'Q*' }], segments: [{ de: [Qo, 0], a: [Qo, pi(Qo)], pointille: true }], legende: 'Recette, coût et profit' },
        texte: [`Avec Q = ${nombre(Q)} : profit ${nombre(pi(Q))} €, $R'(Q) = ${nombre(Rm).replace(',', '{,}').replace('−', '-')}$ et $C'(Q) = ${nombre(Cm).replace(',', '{,}')}$.`,
          Math.abs(Rm - Cm) < 0.01 ? '$R\' = C\'$ : tu es à l’optimum.' : Rm > Cm ? '$R\' > C\'$ : une unité de plus rapporte plus qu’elle ne coûte, **produis plus**.' : '$R\' < C\'$ : la dernière unité coûte plus qu’elle ne rapporte, **produis moins**.',
          `Optimum : $Q^* = \\dfrac{a-c}{2b+1} \\approx ${nombre(Qo).replace(',', '{,}')}$, profit ${nombre(pi(Qo))} €.`],
      };
    },
  },
];

export function monter(exp) {
  const n = el(`<div><p class="colonne">${rendre(exp.intro).replace(/^<p>|<\/p>\s*$/g, '')}</p><div class="labo"><div class="ecran"></div><div class="commandes">
    ${exp.choix ? `<label class="reglage">Fonction<select name="choix">${exp.choix.map((x) => `<option>${x}</option>`).join('')}</select></label>` : ''}
    ${exp.curseurs.map(([k, t, a, b, s, v]) => `<label class="curseur"><span>${t}</span><output></output><input type="range" name="${k}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`).join('')}
    <div class="lecture-valeurs" aria-live="polite"></div></div></div></div>`);
  const maj = () => {
    const v = {};
    n.querySelectorAll('select,input').forEach((i) => { v[i.name] = i.type === 'range' ? Number(i.value) : i.value; const o = i.parentElement.querySelector('output'); if (o) o.textContent = nombre(i.value); });
    const { spec, texte } = exp.dessin(v);
    n.querySelector('.ecran').innerHTML = tracer(spec);
    n.querySelector('.lecture-valeurs').innerHTML = texte.map((t) => rendre(t)).join('');
  };
  n.addEventListener('input', maj); maj();
  return n;
}
