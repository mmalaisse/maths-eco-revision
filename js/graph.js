// Transforme la description d'un graphique (voir FORMAT.md) en SVG, sous forme de texte.
import { compile } from './expr.js';

const L = 560, H = 360, MARGE = { g: 34, d: 18, h: 18, b: 28 };
let compteur = 0;

export const echapper = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const nombre = (v, d = 2) => {
  const n = Number(Number(v).toFixed(d));
  return (Object.is(n, -0) ? 0 : n).toString().replace('.', ',').replace('-', '−');
};

function pas(etendue, cible) {
  const brut = etendue / cible, p = 10 ** Math.floor(Math.log10(brut)), r = brut / p;
  return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p;
}

function echantillonner(f, a, b, bas, haut) {
  const N = 480, ecart = haut - bas, morceaux = [];
  let courant = [];
  const finir = () => { if (courant.length > 1) morceaux.push(courant); courant = []; };
  // Cherche par dichotomie où la fonction commence ou cesse d'exister (ex. √x en 0).
  const bord = (existe, nexistePas) => {
    for (let k = 0; k < 30; k++) { const m = (existe + nexistePas) / 2; if (Number.isFinite(f(m))) existe = m; else nexistePas = m; }
    return existe;
  };
  let xp = null, yp = null;
  for (let k = 0; k <= N; k++) {
    const x = a + ((b - a) * k) / N, y = f(x), ok = Number.isFinite(y);
    if (ok) {
      if (xp !== null && !Number.isFinite(yp)) { const xb = bord(x, xp); courant.push([xb, f(xb)]); }
      if (Number.isFinite(yp) && ((yp > haut && y < bas) || (yp < bas && y > haut))) finir();
      courant.push([x, y]);
    } else {
      if (Number.isFinite(yp)) { const xb = bord(xp, x); courant.push([xb, f(xb)]); }
      finir();
    }
    xp = x; yp = y;
  }
  finir();
  return morceaux.map((m) => m.map(([x, y]) => [x, Math.max(bas - ecart, Math.min(haut + ecart, y))]));
}

export function tracer(spec) {
  let [x0, x1] = spec.x, [y0, y1] = spec.y;
  if (!(x1 > x0) || !(y1 > y0)) throw new Error('Graphique : bornes x ou y invalides');
  const id = `g${++compteur}`;
  const W = L - MARGE.g - MARGE.d, T = H - MARGE.h - MARGE.b;
  if (spec.orthonorme) { // même échelle sur les deux axes : on élargit le côté trop serré
    const u = Math.max((x1 - x0) / W, (y1 - y0) / T), mx = (u * W - (x1 - x0)) / 2, my = (u * T - (y1 - y0)) / 2;
    x0 -= mx; x1 += mx; y0 -= my; y1 += my;
  }
  const X = (x) => MARGE.g + ((x - x0) / (x1 - x0)) * W;
  const Y = (y) => MARGE.h + ((y1 - y) / (y1 - y0)) * T;
  const p = (n) => n.toFixed(1);
  const s = [];
  const occupe = []; // rectangles déjà pris par du texte
  const largeur = (t, taille) => t.length * taille * 0.54;
  const gene = (r) => occupe.reduce((n, o) => n + (r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1] ? 1 : 0), 0)
    + (r[0] < 4 || r[2] > L - 4 || r[1] < 4 || r[3] > H - 4 ? 3 : 0);

  // Papier quadrillé
  const px = pas(x1 - x0, 9), py = pas(y1 - y0, 6), dx = Math.max(0, -Math.log10(px) + 0.99) | 0, dy = Math.max(0, -Math.log10(py) + 0.99) | 0;
  let grille = '';
  for (let v = Math.ceil(x0 / (px / 2) - 1e-9) * (px / 2); v <= x1 + 1e-9; v += px / 2) grille += `M${p(X(v))} ${MARGE.h}V${H - MARGE.b}`;
  for (let v = Math.ceil(y0 / (py / 2) - 1e-9) * (py / 2); v <= y1 + 1e-9; v += py / 2) grille += `M${MARGE.g} ${p(Y(v))}H${L - MARGE.d}`;
  s.push(`<path class="g-grille" d="${grille}"/>`);

  // Axes
  const ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1);
  s.push(`<path class="g-axe" marker-end="url(#${id}f)" d="M${MARGE.g} ${p(Y(ay))}H${L - MARGE.d + 8}"/>`);
  s.push(`<path class="g-axe" marker-end="url(#${id}f)" d="M${p(X(ax))} ${H - MARGE.b}V${MARGE.h - 8}"/>`);
  // Le nom de l'axe x se met sous l'axe, à droite ; les graduations lui laissent la place.
  const nomX = spec.xlabel ? largeur(spec.xlabel, 14) : 0, finNomX = L - 8 - nomX;
  if (spec.graduations !== false) {
    for (let v = Math.ceil(x0 / px - 1e-9) * px; v <= x1 + 1e-9; v += px) {
      if (Math.abs(v - ax) < px / 1e3 || X(v) + 12 > finNomX) continue;
      s.push(`<text class="g-grad" x="${p(X(v))}" y="${p(Math.min(Y(ay) + 15, H - 6))}" text-anchor="middle">${nombre(v, dx)}</text>`);
    }
    for (let v = Math.ceil(y0 / py - 1e-9) * py; v <= y1 + 1e-9; v += py) {
      if (Math.abs(v - ay) < py / 1e3) continue;
      s.push(`<text class="g-grad" x="${p(Math.max(X(ax) - 6, 28))}" y="${p(Y(v) + 4)}" text-anchor="end">${nombre(v, dy)}</text>`);
    }
  }
  const poserTexte = (t, cx, cy, classe, taille = 14) => {
    const w = largeur(t, taille), r = [cx - w / 2, cy - taille, cx + w / 2, cy + 4];
    occupe.push(r);
    return `<text class="${classe}" x="${p(cx)}" y="${p(cy)}" text-anchor="middle">${echapper(t)}</text>`;
  };
  const textes = [];
  if (spec.xlabel) textes.push(poserTexte(spec.xlabel, L - 6 - nomX / 2, Math.min(Y(ay) + 17, H - 7), 'g-axe-nom'));
  if (spec.ylabel) { const w = largeur(spec.ylabel, 14); textes.push(poserTexte(spec.ylabel, X(ax) + w / 2 + 10, MARGE.h + 4, 'g-axe-nom')); }

  // Zones
  for (const z of spec.zones || []) {
    const [f, g] = z.entre.map((e) => compile(String(e)));
    const a = Math.max(z.de ?? x0, x0), b = Math.min(z.a ?? x1, x1), haut = [], bas = [];
    for (let k = 0; k <= 160; k++) {
      const x = a + ((b - a) * k) / 160, u = f(x), v = g(x);
      if (!Number.isFinite(u) || !Number.isFinite(v)) continue;
      const borne = (y) => Math.max(y0, Math.min(y1, y));
      haut.push(`${p(X(x))} ${p(Y(borne(u)))}`); bas.unshift(`${p(X(x))} ${p(Y(borne(v)))}`);
    }
    if (haut.length) s.push(`<path class="g-zone c-${z.couleur || 'bleu'}" d="M${haut.concat(bas).join('L')}Z"/>`);
  }

  const segments = (spec.segments || []).map((g) =>
    `<line class="g-segment c-${g.couleur || 'gris'}${g.pointille ? ' pointille' : ''}" x1="${p(X(g.de[0]))}" y1="${p(Y(g.de[1]))}" x2="${p(X(g.a[0]))}" y2="${p(Y(g.a[1]))}"/>`);

  // Courbes
  const courbes = [], traces = [];
  for (const c of spec.courbes || []) {
    const f = compile(c.f), morceaux = echantillonner(f, Math.max(c.de ?? x0, x0), Math.min(c.a ?? x1, x1), y0, y1);
    traces.push([c, morceaux]);
    const d = morceaux.map((m) => 'M' + m.map(([x, y]) => `${p(X(x))} ${p(Y(y))}`).join('L')).join('');
    courbes.push(`<path class="g-courbe c-${c.couleur || 'bleu'}${c.pointille ? ' pointille' : ''}" d="${d}"/>`);
  }
  const passage = traces.flatMap(([, ms]) => ms.flatMap((m) => m.filter((_, k) => k % 4 === 0).map(([x, y]) => [X(x), Y(y)])));
  const croisement = (r) => passage.reduce((n, [u, v]) => n + (u > r[0] && u < r[2] && v > r[1] && v < r[3] ? 1 : 0), 0);
  const surAxe = (r) => (r[1] < Y(ay) && r[3] > Y(ay) ? 1 : 0) + (r[0] < X(ax) && r[2] > X(ax) ? 1 : 0);
  const hors = (r) => (r[3] > H - MARGE.b + 2 && Y(ay) > H - MARGE.b - 4 ? 1 : 0); // évite la bande des graduations

  // Points et textes libres d'abord : leurs positions sont imposées, les noms de courbes s'adaptent.
  const points = [];
  for (const q of spec.points || []) {
    const cx = X(q.x), cy = Y(q.y);
    occupe.push([cx - 6, cy - 6, cx + 6, cy + 6]);
    points.push(`<circle class="g-point${q.ouvert ? ' ouvert' : ''}" cx="${p(cx)}" cy="${p(cy)}" r="4.5"/>`);
  }
  for (const q of spec.points || []) if (q.label) {
    const cx = X(q.x), cy = Y(q.y), w = largeur(q.label, 14) / 2;
    const essais = [[0, -12], [w + 10, -8], [-w - 10, -8], [w + 10, 16], [-w - 10, 16], [0, 22]];
    const m = essais.map(([a, b]) => { const r = [cx + a - w, cy + b - 14, cx + a + w, cy + b + 4]; return [gene(r) * 10 + croisement(r) + hors(r) * 4, a, b]; }).sort((u, v) => u[0] - v[0])[0];
    textes.push(poserTexte(q.label, cx + m[1], cy + m[2], 'g-label'));
  }
  for (const t of spec.textes || []) textes.push(poserTexte(t.t, X(t.x), Y(t.y), 'g-label'));

  for (const [c, morceaux] of traces) if (c.label) {
    const w = largeur(c.label, 14) / 2;
    let mieux = null;
    const pts = morceaux.flat().filter(([, y]) => y >= y0 && y <= y1);
    const pasPts = Math.max(1, Math.floor(pts.length / 40));
    for (let k = pts.length - 1; k >= 0; k -= pasPts) {
      const cx = X(pts[k][0]), cy = Y(pts[k][1]);
      for (const [a, b] of [[w + 10, 5], [-w - 10, 5], [0, -12], [0, 24], [w + 8, -10], [-w - 8, -10], [w + 8, 20], [-w - 8, 20]]) {
        const r = [cx + a - w - 2, cy + b - 13, cx + a + w + 2, cy + b + 4];
        const note = gene(r) * 40 + croisement(r) * 3 + hors(r) * 30 + surAxe(r) * 8 + (pts.length - k) / pts.length;
        if (!mieux || note < mieux[0]) mieux = [note, cx + a, cy + b];
      }
    }
    if (mieux) textes.push(poserTexte(c.label, mieux[1], mieux[2], `g-nom c-${c.couleur || 'bleu'}`));
  }

  return `<svg class="graphique" viewBox="0 0 ${L} ${H}" role="img" aria-label="${echapper(spec.legende || 'Graphique')}">`
    + `<defs><clipPath id="${id}c"><rect x="${MARGE.g}" y="${MARGE.h - 4}" width="${W}" height="${T + 8}"/></clipPath>`
    + `<marker id="${id}f" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="g-fleche" d="M0 .5L7 4L0 7.5Z"/></marker></defs>`
    + `${s.join('')}<g clip-path="url(#${id}c)">${segments.join('')}${courbes.join('')}</g>${points.join('')}${textes.join('')}</svg>`;
}

export function figure(spec) {
  return `<figure class="figure">${tracer(spec)}<figcaption>${echapper(spec.legende || '')}</figcaption></figure>`;
}
