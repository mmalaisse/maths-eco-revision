// Recherche dans les fiches (BM25), pour la barre de recherche et pour donner le bon passage à l'IA.
const VIDES = new Set('le la les un une des de du d l et ou où a à au aux en dans par pour sur que qui quoi quel quelle quels quelles est sont ce cet cette ces c s se sa son ses on il elle ils je tu te ta ton tes me ma mon mes nous vous ne n pas plus y si avec comment pourquoi quand donc alors fait faire peut être avoir expliquer explique moi'.split(' '));
export function mots(t) {
  return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').match(/[a-z]+|\d+(?:\.\d+)?/g)?.filter((m) => !VIDES.has(m))
    .map((m) => (m.length > 4 ? m.replace(/(es|s|e|x)$/, '') : m)) || [];
}
export function texteBrut(md) {
  return md.replace(/^```graph[\s\S]*?^```/gm, '').replace(/^:::\w*[ \t]*/gm, '').replace(/\$\$?/g, '')
    .replace(/\\(?:frac|dfrac|tfrac)\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\\(?:left|right|quad|,|;)/g, ' ').replace(/[*#|{}]/g, ' ').replace(/\\/g, '').replace(/\s+/g, ' ').trim();
}
export function indexer(chapitres) {
  const docs = [];
  for (const c of chapitres) for (const s of c.sections) {
    // Une section est découpée à chaque ### et tous les ~1 800 caractères, sans couper un bloc.
    const morceaux = []; let courant = '', dans = false;
    for (const ligne of s.md.split('\n')) {
      if (/^:::\w/.test(ligne) || /^```graph/.test(ligne)) dans = true;
      if (!dans && courant.length > 200 && (/^### /.test(ligne) || (courant.length > 1800 && !ligne.trim()))) { morceaux.push(courant); courant = ''; }
      courant += ligne + '\n';
      if (/^(:::|```)[ \t]*$/.test(ligne)) dans = false;
    }
    if (courant.trim()) morceaux.push(courant);
    for (const md of morceaux) {
      const t = [...mots(s.titre), ...mots(s.titre), ...mots(texteBrut(md))], tf = new Map();
      t.forEach((m) => tf.set(m, (tf.get(m) || 0) + 1));
      docs.push({ section: s, md, tf, longueur: t.length });
    }
  }
  const df = new Map(); docs.forEach((d) => d.tf.forEach((_, m) => df.set(m, (df.get(m) || 0) + 1)));
  const moyenne = docs.reduce((n, d) => n + d.longueur, 0) / (docs.length || 1);
  return (question, k = 6) => {
    const q = [...new Set(mots(question))];
    return docs.map((d) => ({
      ...d,
      score: q.reduce((n, m) => {
        const f = d.tf.get(m); if (!f) return n;
        return n + Math.log(1 + (docs.length - df.get(m) + 0.5) / (df.get(m) + 0.5)) * ((f * 2.4) / (f + 1.4 * (0.3 + (0.7 * d.longueur) / moyenne)));
      }, 0),
    })).filter((d) => d.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
  };
}
