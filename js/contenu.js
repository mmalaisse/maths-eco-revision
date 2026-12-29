// Lit les fichiers de contenu/chN/ (format décrit dans FORMAT.md).

export const CHAPITRES = [
  { n: 1, titre: 'Logique et théorie des ensembles', pdf: 'c1', pages: 7 },
  { n: 2, titre: 'Algèbre', pdf: 'c2', pages: 16 },
  { n: 3, titre: 'La résolution d’équations', pdf: 'c3', pages: 6 },
  { n: 4, titre: 'Les fonctions d’une variable', pdf: 'c4bis', pages: 30 },
  { n: 5, titre: 'Les propriétés des fonctions', pdf: 'c5bis', pages: 29 },
  { n: 6, titre: 'La dérivation', pdf: 'c6', pages: 20 },
  { n: 7, titre: 'Les dérivées en action', pdf: 'c7', pages: 32 },
  { n: 8, titre: 'Fonctions concaves et convexes', pdf: 'c8', pages: 19 },
  { n: 9, titre: 'Optimisation', pdf: 'c9', pages: 20 },
];
export const FICHIERS = ['fiche', 'exercices', 'corriges', 'qcm', 'flashcards'];

// Identifiant stable tiré du texte : réordonner les questions ne fait pas perdre la progression.
export function empreinte(t) {
  let h = 0x811c9dc5;
  for (const c of t.replace(/\s+/g, ' ').trim()) h = Math.imul(h ^ c.codePointAt(0), 0x01000193) >>> 0;
  return h.toString(36);
}

const normaliser = (t) => t.replace(/^﻿/, '').replace(/\r\n/g, '\n');
const decouper = (t, re) => normaliser(t).split(re).slice(1);

export function pagesDe(liste) {
  return liste.split(',').flatMap((m) => {
    const [a, b = a] = m.trim().split('-').map(Number);
    return Array.from({ length: b - a + 1 }, (_, k) => a + k);
  });
}

export function lireFiche(texte, n) {
  return decouper(texte, /^## /m).map((bloc) => {
    const fin = bloc.indexOf('\n'), titre = bloc.slice(0, fin).trim();
    let md = bloc.slice(fin + 1), slides = [];
    md = md.replace(/^\{\{slides ([\d ,-]+)\}\}[ \t]*$/gm, (_, l) => { slides = slides.concat(pagesDe(l)); return ''; });
    const num = (titre.match(/^\d+\.\d+/) || [''])[0];
    return { id: `${n}-${num || empreinte(titre)}`, chapitre: n, num, titre, slides, md: md.trim() };
  });
}

export function lireBlocs(sections, type) {
  return sections.flatMap((s) => [...s.md.matchAll(new RegExp(`^:::${type}[ \\t]*(.*)\\n([\\s\\S]*?)\\n:::[ \\t]*$`, 'gm'))]
    .map((m) => ({ titre: m[1].trim(), md: m[2], brut: m[0], section: s })));
}

export function lireExercices(texte, n) {
  return decouper(texte, /^### /m).map((bloc) => {
    const fin = bloc.indexOf('\n');
    const [num, niveau = '', titre = ''] = bloc.slice(0, fin).split('|').map((x) => x.trim());
    let indice = '';
    const md = bloc.slice(fin + 1).replace(/^@indice:[ \t]*(.*)$/m, (_, i) => { indice = i.trim(); return ''; }).trim();
    return { id: `e${num}`, chapitre: n, num, niveau, titre, md, indice };
  });
}

export function lireNombre(t) {
  const m = String(t).trim().replace(/\s/g, '').replace('−', '-').replace(',', '.').match(/^([+-]?\d*\.?\d+)(?:\/(\d*\.?\d+))?(%?)$/);
  if (!m) return NaN;
  return (Number(m[1]) / (m[2] ? Number(m[2]) : 1));
}

export function lireCorriges(texte) {
  const res = {};
  for (const bloc of decouper(texte, /^### /m)) {
    const fin = bloc.indexOf('\n'), num = bloc.slice(0, fin).split('|')[0].trim();
    let reponses = [];
    const md = bloc.slice(fin + 1).replace(/^@reponses:[ \t]*(.*)$/m, (_, l) => {
      reponses = l.split(' ; ').map((r) => { const k = r.lastIndexOf('='); return { label: r.slice(0, k).trim(), valeur: lireNombre(r.slice(k + 1)) }; });
      return '';
    }).trim();
    res[num] = { num, reponses, md };
  }
  return res;
}

export function lireQcm(texte, n) {
  return decouper(texte, /^### /m).map((bloc) => {
    const lignes = bloc.split('\n'), question = lignes[0].trim(), choix = [], explication = [], suite = [];
    for (const l of lignes.slice(1)) {
      const c = l.match(/^- \[([ xX])\] (.*)$/);
      if (c) choix.push({ juste: c[1] !== ' ', md: c[2] });
      else if (/^>/.test(l)) explication.push(l.replace(/^> ?/, ''));
      else if (l.trim() && !/^-{3,}$/.test(l.trim())) suite.push(l);
    }
    return { id: `q${n}-${empreinte(question + choix.map((c) => c.md).join())}`, chapitre: n, question, suite, choix, explication: explication.join('\n') };
  });
}

export function lireCartes(texte, n) {
  return normaliser(texte).split(/\n(?=Q:)/).map((b) => b.match(/^Q:[ \t]*([\s\S]*?)\nR:[ \t]*([\s\S]*?)\s*(?:\n-{3,}\s*)?$/)).filter(Boolean)
    .map((m) => ({ id: `c${n}-${empreinte(m[1])}`, chapitre: n, q: m[1].trim(), r: m[2].trim() }));
}

export function assembler(n, f) {
  const sections = lireFiche(f.fiche, n), exercices = lireExercices(f.exercices, n);
  return { ...CHAPITRES[n - 1], sections, exercices, corriges: lireCorriges(f.corriges), qcm: lireQcm(f.qcm, n), cartes: lireCartes(f.flashcards, n) };
}

export async function charger() {
  return Promise.all(CHAPITRES.map(async ({ n }) => {
    const textes = await Promise.all(FICHIERS.map(async (nom) => {
      const r = await fetch(`contenu/ch${n}/${nom}.md`);
      if (!r.ok) throw new Error(`contenu/ch${n}/${nom}.md est introuvable`);
      return r.text();
    }));
    return assembler(n, Object.fromEntries(FICHIERS.map((nom, k) => [nom, textes[k]])));
  }));
}
