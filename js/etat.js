// Progression, enregistrée dans le navigateur (localStorage).
const CLE = 'maths-eco';
const VIDE = { sections: {}, cartes: {}, qcm: {}, exos: {}, jours: {}, examens: [], reglages: {} };
export const INTERVALLES = [0, 1, 3, 7, 16, 35]; // jours avant de revoir une carte, selon sa boîte

export const jour = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const plusJours = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return jour(d); };

export let etat = lire();
function lire() {
  try { return { ...structuredClone(VIDE), ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch { return structuredClone(VIDE); }
}
const abonnes = new Set();
export const surChangement = (f) => abonnes.add(f);
export function sauver() {
  try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* stockage plein ou bloqué : on continue sans enregistrer */ }
  abonnes.forEach((f) => f());
}
const compter = () => { const j = jour(); etat.jours[j] = (etat.jours[j] || 0) + 1; };

export function marquerSection(id, lu) { if (lu) { etat.sections[id] = jour(); compter(); } else delete etat.sections[id]; sauver(); }
export function marquerExo(id, statut) { etat.exos[id] = statut; compter(); sauver(); }
export function noterQcm(id, juste) {
  const q = etat.qcm[id] || { ok: 0, ko: 0 };
  q[juste ? 'ok' : 'ko']++; q.dernier = juste; etat.qcm[id] = q; compter(); sauver();
}
// note : 0 = à revoir, 1 = difficile, 2 = je savais
export function noterCarte(id, note) {
  const c = etat.cartes[id] || { boite: 0 };
  c.boite = note === 0 ? 0 : note === 1 ? Math.max(1, c.boite) : Math.min(5, c.boite + 1);
  c.due = plusJours(INTERVALLES[c.boite]); etat.cartes[id] = c; compter(); sauver();
}
export const carteDue = (c) => { const e = etat.cartes[c.id]; return !!e && e.due <= jour(); };
export const carteNeuve = (c) => !etat.cartes[c.id];

const part = (liste, f) => (liste.length ? liste.reduce((n, x) => n + f(x), 0) / liste.length : 0);
export function maitrise(ch) {
  const lues = part(ch.sections.filter((s) => s.num), (s) => (etat.sections[s.id] ? 1 : 0));
  const cartes = part(ch.cartes, (c) => Math.min(1, (etat.cartes[c.id]?.boite || 0) / 3));
  const qcm = part(ch.qcm, (q) => (etat.qcm[q.id]?.dernier ? 1 : 0));
  const exos = part(ch.exercices, (e) => (etat.exos[e.id] === 'reussi' ? 1 : 0));
  return { lues, cartes, qcm, exos, total: 0.2 * lues + 0.25 * cartes + 0.25 * qcm + 0.3 * exos };
}
export function serie() {
  let n = 0; const d = new Date();
  if (!etat.jours[jour(d)]) d.setDate(d.getDate() - 1);
  while (etat.jours[jour(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export function importer(texte) {
  const d = JSON.parse(texte);
  if (!d || typeof d !== 'object' || !d.cartes || !d.qcm) throw new Error('Ce fichier n’est pas une sauvegarde de ce site.');
  etat = { ...structuredClone(VIDE), ...d }; sauver();
}
export function effacer() { etat = { ...structuredClone(VIDE), reglages: etat.reglages }; sauver(); }
