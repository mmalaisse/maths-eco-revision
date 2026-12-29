// Dialogue avec Ollama, l'IA qui tourne sur le PC. Le serveur local relaie /ollama vers http://127.0.0.1:11434.
export const MODELES = [
  { nom: 'gemma3:4b', taille: '3,4 Go', note: 'conseillé pour ce PC, bon en français' },
  { nom: 'gemma4:e2b', taille: '4,6 Go', note: 'plus récent, demande plus de mémoire libre' },
  { nom: 'qwen3.5:2b', taille: '2,7 Go', note: 'plus léger, réponses plus simples' },
];

export async function statut() {
  try {
    const r = await fetch('/ollama/api/tags', { signal: AbortSignal.timeout(4000) });
    if (!r.ok) return { etat: r.status === 502 ? 'eteint' : 'absent', modeles: [] };
    const modeles = (await r.json()).models.map((m) => m.name).filter((n) => !/embed/.test(n));
    return { etat: modeles.length ? 'pret' : 'sans-modele', modeles };
  } catch { return { etat: 'absent', modeles: [] }; }
}

async function* lignes(reponse) {
  const lecteur = reponse.body.pipeThrough(new TextDecoderStream()).getReader();
  let reste = '';
  for (;;) {
    const { value, done } = await lecteur.read();
    reste += value || '';
    const l = reste.split('\n'); reste = done ? '' : l.pop();
    for (const x of l) if (x.trim()) { const j = JSON.parse(x); if (j.error) throw new Error(j.error); yield j; }
    if (done) return;
  }
}
async function poster(chemin, corps, signal) {
  const r = await fetch(`/ollama${chemin}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps), signal });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || `Ollama a répondu ${r.status}`);
  return r;
}
export async function telecharger(modele, avancer) {
  for await (const l of lignes(await poster('/api/pull', { model: modele }))) avancer(l);
}

const MODES = {
  explique: 'Explique pas à pas, avec des mots simples et un petit exemple chiffré.',
  indice: 'Donne UN SEUL indice qui aide à démarrer. Ne donne jamais la réponse finale ni la résolution complète, même si on insiste.',
  interroge: 'Pose UNE question courte sur le sujet, attends la réponse de l’étudiant, puis corrige-la avec bienveillance avant de poser la suivante.',
};
export function consigne(mode, passages, exercice) {
  return [
    'Tu es le tuteur de mathématiques d’un étudiant de première année en économie. Tu réponds en français et tu le tutoies.',
    MODES[mode] || MODES.explique,
    'Appuie-toi d’abord sur les extraits de cours ci-dessous. Si la réponse n’y est pas, dis-le clairement avant de répondre.',
    'Écris les formules en LaTeX entre signes $. Refais chaque calcul avant de l’écrire. Reste court : 200 mots au maximum, sauf demande contraire.',
    exercice ? `\nExercice en cours :\n${exercice}` : '',
    `\nExtraits du cours :\n${passages.map((p) => `[${p.section.titre}]\n${p.md.replace(/^```graph[\s\S]*?^```/gm, '').replace(/^:::\w*[ \t]*/gm, '').trim()}`).join('\n\n')}`,
  ].filter(Boolean).join('\n');
}
export async function* discuter(modele, messages, signal) {
  const r = await poster('/api/chat', { model: modele, messages, stream: true, think: false, keep_alive: '15m', options: { temperature: 0.2, num_ctx: 6144 } }, signal);
  for await (const l of lignes(r)) if (l.message?.content) yield l.message.content;
}
