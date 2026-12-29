// Composants réutilisés : cartes, QCM, exercice, corrigé.
import { rendre, enLigne } from './rendu.js';
import { lireNombre } from './contenu.js';
import { etat, noterCarte, noterQcm, marquerExo, INTERVALLES } from './etat.js';

export function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
export const melanger = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pluriel = (n, un, des = `${un}s`) => `${n} ${n > 1 ? des : un}`;

// Un seul jeu écoute le clavier à la fois.
let touches = null;
document.addEventListener('keydown', (e) => {
  if (!touches || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.querySelector('dialog[open]')) return;
  if (!touches.zone.isConnected) { touches = null; return; }
  const f = touches[e.key];
  if (f) { e.preventDefault(); f(); }
});

export function jouerCartes(zone, cartes, fin) {
  const file = [...cartes]; let faites = 0, ratees = new Set();
  const suivant = () => {
    if (!file.length) { touches = null; return fin({ total: cartes.length, ratees: ratees.size }); }
    const c = file[0], total = faites + file.length;
    const boite = etat.cartes[c.id]?.boite || 0;
    const delai = (b) => (INTERVALLES[b] === 0 ? 'encore aujourd’hui' : `dans ${pluriel(INTERVALLES[b], 'jour')}`);
    zone.replaceChildren(el(`<div class="jeu"><div class="rang doux"><span>Carte ${faites + 1} sur ${total}</span><span>Chapitre ${c.chapitre}</span></div>
      <div class="avance"><i style="width:${(100 * faites) / total}%"></i></div>
      <button class="carte"><div>${enLigne(c.q)}</div><span class="rappel">Réponds dans ta tête, puis clique ou appuie sur <kbd>Espace</kbd></span></button></div>`));
    const carte = zone.querySelector('.carte');
    const retourner = () => {
      if (carte.classList.contains('verso')) return;
      carte.classList.add('verso');
      carte.innerHTML = `<div class="rappel">${enLigne(c.q)}</div><div>${enLigne(c.r)}</div>`;
      const notes = el(`<div class="notes"><button class="n0">1. À revoir<small>${delai(0)}</small></button><button class="n1">2. Difficile<small>${delai(Math.max(1, boite))}</small></button><button class="n2">3. Je savais<small>${delai(Math.min(5, boite + 1))}</small></button></div>`);
      const noter = (n) => {
        noterCarte(c.id, n); file.shift();
        if (n === 0) { ratees.add(c.id); file.splice(Math.min(3, file.length), 0, c); } else faites++;
        suivant();
      };
      notes.querySelectorAll('button').forEach((b, n) => { b.onclick = () => noter(n); });
      carte.after(notes);
      touches = { zone: carte, 1: () => noter(0), 2: () => noter(1), 3: () => noter(2), ' ': () => {} };
    };
    carte.onclick = retourner;
    touches = { zone: carte, ' ': retourner, Enter: retourner };
  };
  suivant();
}

// examen : pas de correction immédiate, tout est corrigé par la page d'examen.
export function jouerQcm(zone, questions, fin, { examen = false } = {}) {
  let i = 0; const reponses = [];
  const suivant = () => {
    if (i >= questions.length) { touches = null; return fin(reponses); }
    const q = questions[i], choix = melanger(q.choix);
    zone.replaceChildren(el(`<div class="jeu"><div class="rang doux"><span>Question ${i + 1} sur ${questions.length}</span><span>Chapitre ${q.chapitre}</span></div>
      <div class="avance"><i style="width:${(100 * i) / questions.length}%"></i></div>
      <p class="question" tabindex="-1">${enLigne(q.question)}</p>
      <div class="choix">${choix.map((c, k) => `<button><b>${'ABCD'[k]}</b><span>${enLigne(c.md)}</span></button>`).join('')}</div><div class="suite" aria-live="polite"></div></div>`));
    const boutons = [...zone.querySelectorAll('.choix button')], suite = zone.querySelector('.suite');
    const continuer = () => { i++; suivant(); };
    const repondre = (k) => {
      if (boutons[0].disabled) return;
      const juste = choix[k].juste;
      if (examen) {
        reponses[i] = { q, juste, donne: choix[k] }; boutons[k].classList.add('pris'); boutons.forEach((b) => { b.disabled = true; });
        return continuer();
      }
      reponses[i] = { q, juste, donne: choix[k] }; noterQcm(q.id, juste);
      boutons.forEach((b, j) => { b.disabled = true; if (choix[j].juste) b.classList.add('juste'); else if (j === k) b.classList.add('faux'); });
      suite.append(el(`<div class="explication${juste ? '' : ' non'}"><b>${juste ? 'Juste.' : 'Pas tout à fait.'}</b>${rendre(q.explication)}</div>`));
      const b = el(`<button class="plein">${i + 1 < questions.length ? 'Question suivante' : 'Voir mon résultat'}</button>`);
      b.onclick = continuer; suite.append(b); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
      touches = null;
    };
    boutons.forEach((b, k) => { b.onclick = () => repondre(k); });
    touches = { zone: zone.firstElementChild, ...Object.fromEntries([0, 1, 2, 3].flatMap((k) => ['abcd'[k], 'ABCD'[k], String(k + 1)].map((t) => [t, () => boutons[k] && repondre(k)]))) };
  };
  suivant();
}

export const memeNombre = (a, b) => Math.abs(a - b) <= Math.max(0.005, Math.abs(b) * 0.005) + 1e-9;

export function vueExercice(e, corrige, { lienCorrige = true, titre = 'h2' } = {}) {
  const statut = etat.exos[e.id];
  const n = el(`<article class="exo" id="exo-${e.num}"><${titre}>${e.num} ${enLigne(e.titre)} <span class="niveau ${e.niveau}">${e.niveau}</span></${titre}>
    ${statut ? `<p class="statut ${statut}">${statut === 'reussi' ? 'Réussi' : 'À refaire'}</p>` : ''}
    ${rendre(e.md)}<div class="aide"></div>
    <div class="rang"><button class="lien voir-indice">Voir un indice</button>
    <a href="#/assistant?exo=${e.num}">Demander de l’aide à l’IA</a>${lienCorrige ? `<a href="#/corriges/${e.chapitre}/${e.num}">Corrigé</a>` : ''}</div></article>`);
  n.querySelector('.voir-indice').onclick = (ev) => { ev.target.replaceWith(el(`<span class="indice">${enLigne(e.indice)}</span>`)); };
  if (corrige?.reponses.length) {
    const f = el(`<form class="verif">${corrige.reponses.map((r) => `<label>${enLigne(r.label.replace(/</g, '&lt;'))}<input inputmode="text" autocomplete="off" placeholder="ex. −1,5 ou 2/3"></label>`).join('')}<button>Vérifier</button><span role="status"></span></form>`);
    f.onsubmit = (ev) => {
      ev.preventDefault(); let bons = 0;
      const champs = [...f.querySelectorAll('input')];
      const remplis = champs.filter((c, k) => {
        c.classList.remove('juste', 'faux'); if (!c.value.trim()) return false;
        const ok = memeNombre(lireNombre(c.value), corrige.reponses[k].valeur); c.classList.add(ok ? 'juste' : 'faux'); bons += ok; return true;
      });
      f.querySelector('[role=status]').textContent = !remplis.length ? 'Écris d’abord un résultat.' : bons === champs.length ? 'Tout est juste. Compare ta rédaction avec le corrigé.' : `${bons} sur ${champs.length}. Relis ton calcul avant d’ouvrir le corrigé.`;
    };
    n.querySelector('.aide').append(f);
  }
  return n;
}

export function boutonsBilan(e, apres) {
  const n = el(`<div class="rang"><span>As-tu trouvé sans aide ?</span><button data-s="reussi">Oui, réussi</button><button data-s="revoir">Non, à refaire</button><span class="statut" role="status"></span></div>`);
  const maj = () => { const s = etat.exos[e.id], t = n.querySelector('.statut'); t.className = `statut ${s || ''}`; t.textContent = s ? (s === 'reussi' ? 'Noté : réussi' : 'Noté : à refaire') : ''; };
  n.querySelectorAll('button').forEach((b) => { b.onclick = () => { marquerExo(e.id, b.dataset.s); maj(); apres?.(b.dataset.s); }; });
  maj(); return n;
}
