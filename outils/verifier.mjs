// Contrôle le format de tout le contenu : node outils/verifier.mjs [ch4 ...]
import { readFileSync, existsSync } from 'node:fs';
import { CHAPITRES, FICHIERS, assembler } from '../js/contenu.js';
import { rendre, enLigne } from '../js/rendu.js';

const demande = process.argv.slice(2).map((a) => Number(a.replace('ch', '')));
let erreurs = 0;
for (const { n, pages } of CHAPITRES) {
  if (demande.length && !demande.includes(n)) continue;
  const ko = (m) => { erreurs++; console.log(`  ch${n} : ${m}`); };
  const base = new URL(`../contenu/ch${n}/`, import.meta.url);
  const manquants = FICHIERS.filter((f) => !existsSync(new URL(`${f}.md`, base)));
  if (manquants.length) { ko(`fichiers manquants : ${manquants.join(', ')}`); continue; }
  const brut = Object.fromEntries(FICHIERS.map((f) => [f, readFileSync(new URL(`${f}.md`, base), 'utf8')]));
  const c = assembler(n, brut);
  const essai = (ou, md, ligne) => {
    if (/\{\{|^:::|^@\w+:|^```/m.test(md.replace(/^:::\w+.*\n[\s\S]*?\n:::[ \t]*$/gm, '').replace(/^```graph[ \t]*\n[\s\S]*?\n```[ \t]*$/gm, ''))) ko(`${ou} : balise mal fermée ou mal placée`);
    try { (ligne ? enLigne : rendre)(md, { strict: true }); } catch (e) { ko(`${ou} : ${e.message}`); }
  };
  const unique = (ids, quoi) => ids.forEach((x, i) => ids.indexOf(x) !== i && ko(`${quoi} en double : ${x}`));

  const vues = c.sections.flatMap((s) => s.slides);
  for (let p = 2; p <= pages; p++) if (!vues.includes(p)) ko(`fiche : la slide ${p} n'est expliquée nulle part`);
  vues.filter((p) => p > pages || p < 1).forEach((p) => ko(`fiche : la slide ${p} n'existe pas`));
  c.sections.forEach((s) => { essai(`fiche « ${s.titre} »`, s.md); essai(`titre « ${s.titre} »`, s.titre, true); });
  unique(c.sections.map((s) => s.id), 'section');
  c.exercices.forEach((e) => {
    essai(`exercice ${e.num}`, e.md); essai(`exercice ${e.num} (titre)`, e.titre, true); essai(`exercice ${e.num} (indice)`, e.indice, true);
    if (!['facile', 'moyen', 'examen'].includes(e.niveau)) ko(`exercice ${e.num} : niveau « ${e.niveau} » inconnu`);
    if (!e.titre || !e.md) ko(`exercice ${e.num} : titre ou énoncé vide`);
    if (!e.indice) ko(`exercice ${e.num} : pas d'indice`);
    if (!c.corriges[e.num]?.md) ko(`exercice ${e.num} : pas de corrigé`);
  });
  unique(c.exercices.map((e) => e.num), 'exercice');
  for (const k of Object.values(c.corriges)) {
    if (!c.exercices.some((e) => e.num === k.num)) ko(`corrigé ${k.num} sans exercice`);
    essai(`corrigé ${k.num}`, k.md);
    k.reponses.forEach((r) => (!r.label || !Number.isFinite(r.valeur) || /\$/.test(r.label)) && ko(`corrigé ${k.num} : réponse illisible « ${r.label} »`));
  }
  c.qcm.forEach((q, i) => {
    const ou = `QCM ${i + 1}`;
    [q.question, ...q.choix.map((x) => x.md)].forEach((m) => essai(ou, m, true));
    essai(ou, q.explication);
    if (q.choix.length !== 4 || q.choix.filter((x) => x.juste).length !== 1) ko(`${ou} : il faut 4 propositions dont 1 juste`);
    if (new Set(q.choix.map((x) => x.md)).size !== q.choix.length) ko(`${ou} : deux propositions identiques`);
    if (!q.explication) ko(`${ou} : pas d'explication`);
    if (q.suite.length) ko(`${ou} : texte hors format « ${q.suite[0].slice(0, 50)} »`);
  });
  c.cartes.forEach((k, i) => { essai(`carte ${i + 1}`, k.q); essai(`carte ${i + 1}`, k.r); });
  if ((brut.flashcards.match(/^Q:/gm) || []).length !== c.cartes.length) ko('flashcards : une carte est mal formée');
  unique([...c.qcm, ...c.cartes].map((x) => x.id), 'question');
  const mots = c.sections.map((s) => s.md).join(' ').split(/\s+/).length;
  const place = [0, 1, 2, 3].map((k) => c.qcm.filter((q) => q.choix[k]?.juste).length).join('/');
  console.log(`ch${n} : ${c.sections.length} sections, ${mots} mots, ${c.exercices.length} exercices (${Object.values(c.corriges).filter((k) => k.reponses.length).length} vérifiables), ${c.qcm.length} QCM (bonnes réponses en ${place}), ${c.cartes.length} cartes`);
}
console.log(erreurs ? `${erreurs} erreur(s)` : 'Aucune erreur de format');
process.exit(erreurs ? 1 : 0);
