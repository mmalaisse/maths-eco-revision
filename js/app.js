// Pages du site. Une page = une fonction qui remplit <main>, choisie d'après l'adresse (#/...).
import { charger, lireBlocs } from './contenu.js';
import { rendre, enLigne } from './rendu.js';
import { indexer, texteBrut } from './recherche.js';
import * as E from './etat.js';
import * as IA from './ia.js';
import { el, melanger, pluriel, jouerCartes, jouerQcm, vueExercice, boutonsBilan } from './jeux.js';
import { EXPERIENCES, monter } from './labo.js';

const $ = (s, r = document) => r.querySelector(s);
const main = $('#contenu'), nav = $('#nav');
const pc = (v) => `${Math.round(v * 100)} %`;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
let cours = [], chercher = () => [], slides = {}, arretPage = null;

const toutes = (cle) => cours.flatMap((c) => c[cle]);
const exo = (num) => toutes('exercices').find((e) => e.num === num);
const lienSection = (s) => `#/ch/${s.chapitre}/fiche/${s.id}`;
const page = (html) => { main.innerHTML = html; return main; };

/* ---------- Navigation ---------- */
const OUTILS = [['seance', 'Séance guidée'], ['cartes', 'Flashcards à revoir'], ['qcm', 'QCM mélangé'], ['examen', 'Examen blanc'], ['corriges', 'Corrigés'], ['formulaire', 'Formulaire'], ['labo', 'Labo de graphiques'], ['assistant', 'Poser une question'], ['errata', 'Erreurs du cours'], ['reglages', 'Réglages']];
function dessinerNav() {
  const ici = location.hash.split('?')[0], dues = toutes('cartes').filter(E.carteDue).length;
  const lien = (h, t, plus = '') => `<li><a href="${h}"${(h === '#/' ? ici === '#/' || !ici : ici === h || ici.startsWith(`${h}/`)) ? ' aria-current="page"' : ''}>${t}${plus}</a></li>`;
  nav.innerHTML = `<ul>${lien('#/', 'Accueil')}</ul><h2>Chapitres</h2><ul>${cours.map((c) => lien(`#/ch/${c.n}`, `<b>${c.n}</b><span>${c.titre}</span>`)).join('')}</ul>
    <h2>Outils</h2><ul>${OUTILS.map(([h, t]) => lien(`#/${h}`, t, h === 'cartes' && dues ? `<span class="compte">${dues}</span>` : '')).join('')}</ul>`;
}
$('#menu').onclick = (e) => e.target.setAttribute('aria-expanded', nav.classList.toggle('ouvert'));
$('#recherche').onsubmit = (e) => { e.preventDefault(); const q = e.target.q.value.trim(); if (q) location.hash = `#/recherche?q=${encodeURIComponent(q)}`; };

/* ---------- Minuteur ---------- */
const minuteur = { fin: 0, total: 25, t: 0 };
function dessinerMinuteur() {
  const z = $('#minuteur'), reste = Math.max(0, Math.round((minuteur.fin - Date.now()) / 1000));
  z.classList.toggle('fini', !!minuteur.fin && !reste);
  if (!minuteur.fin) { z.innerHTML = '<button title="Démarrer 25 minutes de concentration">25 min<span class="lib"> de focus</span></button>'; z.firstChild.onclick = () => lancerMinuteur(25); return; }
  z.innerHTML = `<time>${String(Math.floor(reste / 60)).padStart(2, '0')}:${String(reste % 60).padStart(2, '0')}</time><button>${reste ? 'Arrêter' : 'Pause faite'}</button>`;
  z.querySelector('button').onclick = () => { clearInterval(minuteur.t); minuteur.fin = 0; dessinerMinuteur(); };
  if (!reste) { clearInterval(minuteur.t); document.title = 'Pause ! Maths pour l’économie'; }
}
function lancerMinuteur(min) { clearInterval(minuteur.t); minuteur.fin = Date.now() + min * 6e4; minuteur.t = setInterval(dessinerMinuteur, 1000); dessinerMinuteur(); }

/* ---------- Slides ---------- */
const visionneuse = $('#visionneuse');
function ouvrirSlide(ch, liste, i) {
  const n = liste[i];
  visionneuse.innerHTML = `<img src="slides/${ch.pdf}-${n}.webp" alt="Slide ${n} du chapitre ${ch.n}"><div class="rang"><button data-d="-1"${i ? '' : ' disabled'}>Précédente</button><button data-d="0">Fermer</button><button data-d="1"${i < liste.length - 1 ? '' : ' disabled'}>Suivante</button></div>`;
  visionneuse.querySelectorAll('button').forEach((b) => { b.onclick = () => (b.dataset.d === '0' ? visionneuse.close() : ouvrirSlide(ch, liste, i + Number(b.dataset.d))); });
  visionneuse.onkeydown = (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && liste[i + d]) ouvrirSlide(ch, liste, i + d); };
  if (!visionneuse.open) visionneuse.showModal();
}
visionneuse.onclick = (e) => { if (e.target === visionneuse) visionneuse.close(); };

/* ---------- Accueil ---------- */
function courbeProgres() {
  const petit = innerWidth < 700, L = petit ? 560 : 1000, H = 330, g = 58, d = 30, h = 34, b = 46, X = (n) => g + ((n - 0.5) / 9) * (L - g - d), Y = (v) => h + (1 - v) * (H - h - b);
  const pts = cours.map((c) => ({ c, v: E.maitrise(c).total }));
  let grille = ''; for (let k = 0; k <= 18; k++) grille += `M${g + (k / 18) * (L - g - d)} ${h}V${H - b}`; for (let k = 0; k <= 8; k++) grille += `M${g} ${h + (k / 8) * (H - h - b)}H${L - d}`;
  const ligne = pts.map(({ c, v }) => `${X(c.n)} ${Y(v)}`).join('L');
  return `<div class="courbe-progres"><svg viewBox="0 0 ${L} ${H}" role="group" aria-label="Ta maîtrise de chaque chapitre"><path class="g-grille" d="${grille}"/>
    <path class="g-axe" d="M${g} ${H - b}H${L - d + 10}M${g} ${H - b}V${h - 12}"/>
    ${[0, 0.5, 1].map((v) => `<text class="p-num" x="${g - 10}" y="${Y(v) + 5}" text-anchor="end" style="font-weight:400">${v * 100}</text>`).join('')}
    <path class="p-aire" d="M${X(1)} ${Y(0)}L${ligne}L${X(9)} ${Y(0)}Z"/><path class="p-ligne" d="M${ligne}"/>
    ${pts.map(({ c, v }) => `<a href="#/ch/${c.n}" aria-label="Chapitre ${c.n}, ${c.titre} : ${pc(v)}"><title>${c.titre}</title><rect x="${X(c.n) - (petit ? 25 : 45)}" y="${h}" width="${petit ? 50 : 90}" height="${H - h}" fill="transparent"/><circle class="p-point" cx="${X(c.n)}" cy="${Y(v)}" r="7"/><text class="p-val" x="${X(c.n)}" y="${Y(v) - 16}" text-anchor="middle">${petit ? Math.round(v * 100) : pc(v)}</text><text class="p-num" x="${X(c.n)}" y="${H - 18}" text-anchor="middle">${c.n}</text></a>`).join('')}</svg></div>`;
}
function accueil() {
  const dues = toutes('cartes').filter(E.carteDue).length, erreurs = toutes('qcm').filter((q) => E.etat.qcm[q.id]?.dernier === false).length, s = E.serie(), ex = E.etat.reglages.examen;
  const jours = ex ? Math.round((new Date(`${ex}T12:00`) - new Date(`${E.jour()}T12:00`)) / 864e5) : null;
  const moyenne = cours.reduce((n, c) => n + E.maitrise(c).total, 0) / cours.length;
  page(`<h1>Ta maîtrise est une fonction du chapitre</h1>
    <p class="colonne">Elle vaut ${pc(moyenne)} en moyenne. Elle monte quand tu lis une section, retiens une carte, réussis un QCM ou un exercice.${s > 1 ? ` Tu as étudié ${s} jours de suite.` : ''}${jours > 0 ? ` Examen dans <b>${pluriel(jours, 'jour')}</b>.` : jours === 0 ? ' <b>Examen aujourd’hui.</b>' : ''}</p>
    ${courbeProgres()}
    <div class="accueil-actions">
      <div><h2>Séance guidée</h2><p>25 minutes : cartes à revoir, une section du cours, un QCM et un exercice, choisis pour toi.</p><a class="bouton plein" href="#/seance">Commencer la séance</a></div>
      <div><h2>Mémoriser</h2><p>${dues ? `${pluriel(dues, 'carte')} à revoir aujourd’hui.` : 'Aucune carte à revoir aujourd’hui.'} ${erreurs ? `${pluriel(erreurs, 'question')} de QCM à refaire.` : ''}</p><a class="bouton" href="#/cartes">Ouvrir les flashcards</a></div>
      <div><h2>Se tester</h2><p>Un examen chronométré sur les chapitres de ton choix, corrigé à la fin.</p><a class="bouton" href="#/examen">Préparer un examen blanc</a></div>
    </div>
    <h2>Les neuf chapitres</h2>
    <ul class="chapitres">${cours.map((c) => { const m = E.maitrise(c); return `<li><b>${c.n}</b><a class="titre" href="#/ch/${c.n}">${c.titre}</a><span>${pc(m.total)}</span>
      <div class="rang"><a href="#/ch/${c.n}/fiche">Fiche</a><a href="#/ch/${c.n}/exercices">${c.exercices.length} exercices</a><a href="#/ch/${c.n}/cartes">${c.cartes.length} flashcards</a><a href="#/ch/${c.n}/qcm">${c.qcm.length} QCM</a></div></li>`; }).join('')}</ul>`);
}

/* ---------- Chapitre ---------- */
function tete(c, onglet) {
  return `<header class="tete"><h1>${c.n}. ${c.titre}</h1><nav class="onglets" aria-label="Parties du chapitre">${[['fiche', 'Fiche'], ['exercices', 'Exercices'], ['cartes', 'Flashcards'], ['qcm', 'QCM']].map(([k, t]) => `<a href="#/ch/${c.n}/${k}"${k === onglet ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></header>`;
}
function chapitre(n, onglet = 'fiche', cible) {
  const c = cours[n - 1]; if (!c) return introuvable();
  ({ fiche, exercices, cartes: cartesChapitre, qcm: qcmChapitre }[onglet] || introuvable)(c, cible);
}
function sectionFiche(c, s) {
  const n = el(`<section class="section" id="${s.id}"><h2>${enLigne(s.titre)}</h2>${slides[c.pdf] && s.slides.length ? `<div class="vignettes" aria-label="Slides expliquées ici">${s.slides.map((p, i) => `<button data-i="${i}" aria-label="Voir la slide ${p}"><img loading="lazy" src="slides/${c.pdf}-${p}.webp" alt=""><span>${p}</span></button>`).join('')}</div>` : ''}
    ${rendre(s.md)}<div class="fin-section">${s.num ? `<label><input type="checkbox"${E.etat.sections[s.id] ? ' checked' : ''}>J’ai compris cette section</label>` : ''}<a href="#/assistant?section=${s.id}">Poser une question sur ce passage</a></div></section>`);
  n.querySelectorAll('.vignettes button').forEach((b) => { b.onclick = () => ouvrirSlide(c, s.slides, Number(b.dataset.i)); });
  return n;
}
function fiche(c, cible) {
  page(`${tete(c, 'fiche')}<div class="lecture"><div class="texte"></div><aside class="sommaire"><b>Dans cette fiche</b><ol>${c.sections.map((s) => `<li><a href="${lienSection(s)}" data-id="${s.id}" class="${E.etat.sections[s.id] ? 'lu' : ''}">${enLigne(s.titre)}</a></li>`).join('')}</ol></aside></div>`);
  const texte = $('.texte');
  for (const s of c.sections) {
    const n = sectionFiche(c, s), k = n.querySelector('input'); texte.append(n);
    if (k) k.onchange = () => { E.marquerSection(s.id, k.checked); $(`.sommaire [data-id="${s.id}"]`).classList.toggle('lu', k.checked); };
  }
  texte.append(el(`<div class="rang"><a class="bouton plein" href="#/ch/${c.n}/exercices">Passer aux exercices</a><a class="bouton" href="#/ch/${c.n}/qcm">Me tester avec le QCM</a></div>`));
  const obs = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) document.querySelectorAll('.sommaire a').forEach((a) => a.classList.toggle('ici', a.dataset.id === x.target.id)); }), { rootMargin: '-90px 0px -70% 0px' });
  texte.querySelectorAll('.section').forEach((s) => obs.observe(s)); arretPage = () => obs.disconnect();
  if (cible) document.getElementById(cible)?.scrollIntoView();
}
function exercices(c, cible) {
  page(`${tete(c, 'exercices')}<div class="colonne liste"><p>Fais-les sur papier. Quand le résultat est un nombre, vérifie-le ici sans voir la solution. Les <a href="#/corriges/${c.n}">corrigés complets</a> sont sur une autre page.</p></div>`);
  c.exercices.forEach((e) => $('.liste').append(vueExercice(e, c.corriges[e.num])));
  if (cible) document.getElementById(`exo-${cible}`)?.scrollIntoView();
}
function cartesChapitre(c) {
  page(`${tete(c, 'cartes')}<div class="zone"></div>`);
  const dues = c.cartes.filter(E.carteDue), neuves = c.cartes.filter(E.carteNeuve), zone = $('.zone');
  const lancer = (l) => jouerCartes(zone, melanger(l), (r) => finCartes(zone, r, () => cartesChapitre(c)));
  zone.append(el(`<div class="colonne"><p>${dues.length} à revoir, ${neuves.length} jamais vues, ${c.cartes.length} en tout. Une carte que tu connais revient de plus en plus tard : 1, 3, 7, 16 puis 35 jours.</p><div class="rang"></div></div>`));
  const ajouter = (t, l, plein) => { if (!l.length) return; const b = el(`<button class="${plein ? 'plein' : ''}">${t}</button>`); b.onclick = () => lancer(l); $('.zone .rang').append(b); };
  ajouter('Réviser les cartes du jour', [...dues, ...neuves.slice(0, 10)], true); ajouter('Tout revoir', c.cartes);
}
function finCartes(zone, r, encore) {
  zone.replaceChildren(el(`<div class="colonne"><p class="score">${r.total - r.ratees} sur ${r.total}</p><p>${r.ratees ? `${pluriel(r.ratees, 'carte')} à retravailler : ${r.ratees > 1 ? 'elles reviennent' : 'elle revient'} dès demain.` : 'Tout était su du premier coup.'}</p><div class="rang"><button class="plein">Continuer les flashcards</button><a class="bouton" href="#/">Retour à l’accueil</a></div></div>`));
  $('button', zone).onclick = encore;
}
function finQcm(zone, rep, encore) {
  const bons = rep.filter((r) => r.juste).length, rates = rep.filter((r) => !r.juste);
  zone.replaceChildren(el(`<div class="colonne"><p class="score">${bons} sur ${rep.length}</p><p>${rates.length ? 'À relire avant de recommencer :' : 'Aucune erreur. Passe au chapitre suivant ou à un examen blanc.'}</p>
    <ul>${rates.map((r) => { const p = chercher(texteBrut(r.q.question), 8).find((d) => d.section.chapitre === r.q.chapitre); return `<li>${enLigne(r.q.question)}${p ? ` <a href="${lienSection(p.section)}">Revoir « ${enLigne(p.section.titre)} »</a>` : ''}</li>`; }).join('')}</ul>
    <div class="rang"><button class="plein">Refaire un QCM</button><a class="bouton" href="#/">Retour à l’accueil</a></div></div>`));
  $('button', zone).onclick = encore;
}
function qcmChapitre(c) {
  page(`${tete(c, 'qcm')}<div class="zone"></div>`);
  const zone = $('.zone'), rates = c.qcm.filter((q) => E.etat.qcm[q.id] && !E.etat.qcm[q.id].dernier);
  zone.append(el(`<div class="colonne"><p>${c.qcm.length} questions. Chaque réponse est expliquée tout de suite, juste ou non.</p><div class="rang"><button class="plein">Commencer le QCM</button>${rates.length ? `<button>Refaire mes erreurs (${rates.length})</button>` : ''}</div></div>`));
  const [a, b] = zone.querySelectorAll('button'), lancer = (l) => jouerQcm(zone, melanger(l), (r) => finQcm(zone, r, () => qcmChapitre(c)));
  a.onclick = () => lancer(c.qcm); if (b) b.onclick = () => lancer(rates);
}

/* ---------- Corrigés ---------- */
function corriges(n, num) {
  if (!n) return page(`<h1>Corrigés</h1><p class="colonne">Cherche d’abord, même dix minutes sans réussir : c’est là que tu apprends. Chaque corrigé reste fermé tant que tu ne l’ouvres pas.</p><ul class="chapitres">${cours.map((c) => `<li><b>${c.n}</b><a class="titre" href="#/corriges/${c.n}">${c.titre}</a><span>${c.exercices.filter((e) => E.etat.exos[e.id] === 'reussi').length} réussis sur ${c.exercices.length}</span></li>`).join('')}</ul>`);
  const c = cours[n - 1]; if (!c) return introuvable();
  page(`<p><a href="#/corriges">Tous les corrigés</a></p><h1>Corrigés du chapitre ${c.n}</h1><div class="colonne liste"></div>`);
  c.exercices.forEach((e) => {
    const a = el(`<article class="exo" id="cor-${e.num}"><h2>${e.num} ${enLigne(e.titre)}</h2><details class="enonce"><summary>Relire l’énoncé</summary>${rendre(e.md)}</details><details class="corrige"${e.num === num ? ' open' : ''}><summary>Voir le corrigé</summary>${rendre(c.corriges[e.num].md)}</details></article>`);
    a.querySelector('.corrige').append(boutonsBilan(e)); $('.liste').append(a);
  });
  if (num) document.getElementById(`cor-${num}`)?.scrollIntoView();
}

/* ---------- Cartes et QCM mélangés ---------- */
function cartes() {
  const dues = toutes('cartes').filter(E.carteDue), neuves = toutes('cartes').filter(E.carteNeuve);
  page(`<h1>Flashcards à revoir</h1><div class="zone"></div>`);
  const zone = $('.zone'), lancer = (l) => jouerCartes(zone, l, (r) => finCartes(zone, r, cartes));
  zone.append(el(`<div class="colonne"><p>${dues.length ? `${pluriel(dues.length, 'carte')} à revoir aujourd’hui.` : 'Rien à revoir aujourd’hui.'} Il reste ${neuves.length} cartes jamais vues.</p><div class="rang">${dues.length ? '<button class="plein" data-q="d">Revoir les cartes du jour</button>' : ''}${neuves.length ? `<button data-q="n"${dues.length ? '' : ' class="plein"'}>Découvrir ${pluriel(Math.min(12, neuves.length), 'nouvelle carte', 'nouvelles cartes')}</button>` : ''}</div></div>`));
  zone.querySelectorAll('button').forEach((b) => { b.onclick = () => lancer(b.dataset.q === 'd' ? melanger(dues) : neuves.slice(0, 12)); });
}
const casesChapitres = () => `<fieldset class="cases"><legend class="saut">Chapitres</legend>${cours.map((c) => `<label><input type="checkbox" name="ch" value="${c.n}" checked>${c.n}. ${c.titre}</label>`).join('')}</fieldset>`;
const coches = (f) => [...f.querySelectorAll('[name=ch]:checked')].map((x) => Number(x.value));
function qcm() {
  const rates = toutes('qcm').filter((q) => E.etat.qcm[q.id]?.dernier === false);
  page(`<h1>QCM mélangé</h1><div class="zone"><form class="colonne"><p>Mélanger les chapitres t’oblige à reconnaître la méthode, comme à l’examen.</p>${casesChapitres()}<label class="reglage">Nombre de questions<select name="n"><option>10</option><option selected>20</option><option>40</option></select></label><p class="erreur" role="alert"></p><div class="rang"><button class="plein">Commencer le QCM</button>${rates.length ? `<button type="button" class="rates">Refaire mes erreurs (${rates.length})</button>` : ''}</div></form></div>`);
  const zone = $('.zone'), f = $('form', zone), lancer = (l) => jouerQcm(zone, l, (r) => finQcm(zone, r, qcm));
  f.onsubmit = (e) => { e.preventDefault(); const ch = coches(f); if (!ch.length) { $('.erreur', f).textContent = 'Coche au moins un chapitre.'; return; } lancer(melanger(toutes('qcm').filter((q) => ch.includes(q.chapitre))).slice(0, Number(f.n.value))); };
  if (rates.length) $('.rates').onclick = () => lancer(melanger(rates));
}

/* ---------- Examen blanc ---------- */
function examen() {
  page(`<h1>Examen blanc</h1><div class="zone"><form class="colonne"><p>15 QCM puis 3 exercices, sans correction en cours de route. Prends du papier, range ton cours.</p>${casesChapitres()}<label class="reglage">Durée<select name="d"><option value="45">45 minutes</option><option value="60" selected>1 heure</option><option value="90">1 heure 30</option></select></label><p class="erreur" role="alert"></p><button class="plein">Commencer l’examen</button></form>
    ${E.etat.examens.length ? `<h2 style="margin-top:44px">Tes derniers examens</h2><div class="table"><table><tr><th>Date</th><th>Chapitres</th><th>Note</th></tr>${E.etat.examens.slice(-8).reverse().map((x) => `<tr><td>${new Date(`${x.date}T12:00`).toLocaleDateString('fr-BE')}</td><td>${esc(x.ch.join(', '))}</td><td><b>${String(x.note).replace('.', ',')}/20</b></td></tr>`).join('')}</table></div>` : ''}</div>`);
  const f = $('form', main);
  f.onsubmit = (e) => {
    e.preventDefault(); const ch = coches(f); if (!ch.length) { $('.erreur', f).textContent = 'Coche au moins un chapitre.'; return; }
    const dans = (l) => melanger(l.filter((x) => ch.includes(x.chapitre))), ex = dans(toutes('exercices'));
    const choisis = ['facile', 'moyen', 'examen'].map((n) => ex.find((x) => x.niveau === n)).filter(Boolean), zone = $('.zone');
    lancerMinuteur(Number(f.d.value));
    jouerQcm(zone, dans(toutes('qcm')).slice(0, 15), (rep) => {
      zone.replaceChildren(el('<div class="colonne"><p>Partie 2 : rédige ces exercices sur papier, puis passe à la correction.</p><div class="liste"></div><button class="plein">Terminer et corriger</button></div>'));
      choisis.forEach((x) => { const v = vueExercice(x, null, { lienCorrige: false }); v.querySelector(':scope > .rang').remove(); $('.liste', zone).append(v); });
      scrollTo(0, 0); $('button.plein', zone).onclick = () => corrigerExamen(zone, rep, choisis, ch);
    }, { examen: true });
  };
}
function corrigerExamen(zone, rep, exos, ch) {
  clearInterval(minuteur.t); minuteur.fin = 0; dessinerMinuteur();
  rep.forEach((r) => E.noterQcm(r.q.id, r.juste));
  const bons = rep.filter((r) => r.juste).length;
  zone.replaceChildren(el(`<div class="colonne"><h2>QCM : ${bons} sur ${rep.length}</h2>${rep.filter((r) => !r.juste).map((r) => `<div class="exo"><p><b>${enLigne(r.q.question)}</b></p><p>Ta réponse : ${enLigne(r.donne.md)}<br>Bonne réponse : ${enLigne(r.q.choix.find((x) => x.juste).md)}</p>${rendre(r.q.explication)}</div>`).join('')}
    <h2>Exercices</h2><p>Compare avec le corrigé et note-toi honnêtement.</p><form>${exos.map((e, i) => `<div class="exo"><h3>${e.num} ${enLigne(e.titre)}</h3>${rendre(cours[e.chapitre - 1].corriges[e.num].md)}<label class="reglage">Ma note<select name="e${i}"><option value="0">0 : pas su démarrer</option><option value="0.5">La moitié : bonne méthode, résultat faux</option><option value="1">Tout juste</option></select></label></div>`).join('')}<button class="plein">Calculer ma note</button></form></div>`));
  scrollTo(0, 0);
  $('form', zone).onsubmit = (ev) => {
    ev.preventDefault(); const notes = exos.map((_, i) => Number(ev.target[`e${i}`].value));
    exos.forEach((e, i) => E.marquerExo(e.id, notes[i] === 1 ? 'reussi' : 'revoir'));
    const partE = notes.length ? notes.reduce((a, b) => a + b, 0) / notes.length : 0, note = Math.round((10 * bons / rep.length + 10 * partE) * 2) / 2;
    E.etat.examens.push({ date: E.jour(), ch, note }); E.sauver();
    zone.replaceChildren(el(`<div class="colonne"><p class="score">${String(note).replace('.', ',')}/20</p><p>QCM ${bons} sur ${rep.length}, exercices ${String(partE * exos.length).replace('.', ',')} sur ${exos.length}. Tes erreurs sont gardées dans « Refaire mes erreurs ».</p><div class="rang"><a class="bouton plein" href="#/qcm">Refaire mes erreurs</a><a class="bouton" href="#/">Retour à l’accueil</a></div></div>`)); scrollTo(0, 0);
  };
}

/* ---------- Séance guidée ---------- */
function seance() {
  const parMaitrise = [...cours].sort((a, b) => E.maitrise(a).total - E.maitrise(b).total || a.n - b.n);
  const prochaine = toutes('sections').find((s) => s.num && !E.etat.sections[s.id]);
  const auto = prochaine ? prochaine.chapitre : parMaitrise[0].n;
  page(`<h1>Séance guidée</h1><div class="zone"><form class="colonne"><p>Quatre étapes, environ 25 minutes. Le chapitre proposé est le premier que tu n’as pas fini de lire.</p><label class="reglage">Chapitre<select name="ch">${cours.map((c) => `<option value="${c.n}"${c.n === auto ? ' selected' : ''}>${c.n}. ${c.titre} (${pc(E.maitrise(c).total)})</option>`).join('')}</select></label><ol><li>Tes cartes à revoir, plus quelques nouvelles</li><li>Une section de la fiche</li><li>Cinq questions de QCM</li><li>Un exercice</li></ol><button class="plein">Commencer la séance</button></form></div>`);
  $('form', main).onsubmit = (e) => {
    e.preventDefault(); const c = cours[e.target.ch.value - 1], zone = $('.zone'); lancerMinuteur(25);
    const titre = (n, t) => { $('h1', main).textContent = `Étape ${n} sur 4 : ${t}`; scrollTo(0, 0); };
    const suite = (t, f) => { const b = el(`<button class="plein">${t}</button>`); b.onclick = f; return b; };
    const s = c.sections.find((x) => x.num && !E.etat.sections[x.id]) || melanger(c.sections.filter((x) => x.num))[0];
    const e1 = () => { titre(1, 'les cartes'); const l = [...melanger(toutes('cartes').filter(E.carteDue)).slice(0, 12), ...c.cartes.filter(E.carteNeuve).slice(0, 5)]; if (!l.length) return e2(); jouerCartes(zone, l, e2); };
    const e2 = () => { titre(2, 'la fiche'); const n = sectionFiche(c, s); n.querySelector('.fin-section').replaceWith(suite('J’ai compris, passer au QCM', () => { E.marquerSection(s.id, true); e3(); })); zone.replaceChildren(el('<div class="colonne"></div>')); zone.firstChild.append(n); };
    const e3 = () => { titre(3, 'le QCM'); const poids = (q) => { const x = E.etat.qcm[q.id]; return !x ? 1 : x.dernier ? 2 : 0; }; jouerQcm(zone, melanger(c.qcm).sort((a, b) => poids(a) - poids(b)).slice(0, 5), (r) => e4(r)); };
    const e4 = (rep) => {
      titre(4, 'un exercice'); const x = c.exercices.find((k) => E.etat.exos[k.id] !== 'reussi') || melanger(c.exercices)[0], k = c.corriges[x.num];
      zone.replaceChildren(el('<div class="colonne"></div>')); const z = zone.firstChild; z.append(vueExercice(x, k, { lienCorrige: false }));
      z.append(suite('J’ai fini, voir le corrigé', (ev) => { ev.target.replaceWith(el(`<div class="corrige"><h2>Corrigé</h2>${rendre(k.md)}</div>`), boutonsBilan(x, () => bilan(rep))); }));
    };
    const bilan = (rep) => { $('h1', main).textContent = 'Séance terminée'; const m = E.maitrise(c); zone.replaceChildren(el(`<div class="colonne"><p class="score">${pc(m.total)}</p><p>C’est ta maîtrise du chapitre ${c.n}. QCM du jour : ${rep.filter((r) => r.juste).length} sur ${rep.length}. Fais une vraie pause de cinq minutes avant de recommencer.</p><div class="rang"><a class="bouton plein" href="#/">Voir ma courbe</a></div></div>`)); scrollTo(0, 0); };
    e1();
  };
}

/* ---------- Formulaire, errata, labo, recherche ---------- */
function formulaire() {
  page(`<div class="rang" style="justify-content:space-between"><h1>Formulaire</h1><button class="sans-impression">Imprimer</button></div><p class="colonne sans-impression">Tout ce qu’il faut savoir par cœur, tiré des fiches.</p>
    ${cours.map((c) => `<h2 style="margin:36px 0 16px">${c.n}. ${c.titre}</h2><div class="fiches-formules">${lireBlocs(c.sections, 'formule').map((b) => rendre(b.brut)).join('')}</div>`).join('')}`);
  $('button', main).onclick = () => print();
}
function errata() {
  page(`<h1>Erreurs du cours</h1><p class="colonne">Coquilles des slides, imprécisions et erreurs de tes propres notes, repérées en rédigeant les fiches. En cas de doute sur une slide, demande confirmation au professeur.</p><div class="colonne">${cours.map((c) => { const l = lireBlocs(c.sections, 'erratum'); return l.length ? `<h2 style="margin:36px 0 8px">${c.n}. ${c.titre}</h2>${l.map((b) => `${rendre(b.brut)}<p class="doux" style="margin-top:-8px"><a href="${lienSection(b.section)}">Section ${b.section.num || enLigne(b.section.titre)}</a></p>`).join('')}` : ''; }).join('')}</div>`);
}
function labo(id) {
  const x = EXPERIENCES.find((e) => e.id === id) || EXPERIENCES[0];
  page(`<h1>Labo de graphiques</h1><nav class="onglets" aria-label="Expériences" style="margin-top:16px">${EXPERIENCES.map((e) => `<a href="#/labo/${e.id}"${e === x ? ' aria-current="page"' : ''}>${e.titre}</a>`).join('')}</nav>`);
  main.append(monter(x)); const s = toutes('sections').find((k) => k.num === x.chapitre);
  if (s) main.append(el(`<p><a href="${lienSection(s)}">Lire la section « ${enLigne(s.titre)} »</a></p>`));
}
function recherche(p) {
  const q = p.get('q') || '', r = chercher(q, 12); $('#recherche').q.value = q;
  page(`<h1>Résultats pour « ${esc(q)} »</h1><div class="colonne">${r.length ? r.map((d) => `<div class="exo"><h2><a href="${lienSection(d.section)}">${enLigne(d.section.titre)}</a></h2><p class="doux">${esc(texteBrut(d.md).slice(0, 220))}…</p></div>`).join('') : '<p>Rien dans les fiches. Essaie un mot du cours, par exemple « tangente » ou « discriminant ».</p>'}<p><a class="bouton" href="#/assistant?q=${encodeURIComponent(q)}">Poser la question à l’IA</a></p></div>`);
}

/* ---------- Assistant ---------- */
let conversation = [];
async function assistant(p) {
  const section = toutes('sections').find((s) => s.id === p.get('section')), e = exo(p.get('exo'));
  let mode = e ? 'indice' : 'explique', arret = null;
  if (section || e) conversation = [];
  page(`<h1>Poser une question</h1><div class="colonne"><p>L’IA tourne sur ton PC : rien ne part sur internet. Elle lit d’abord les fiches, mais elle peut se tromper dans un calcul. Vérifie avec le corrigé.</p>
    <div class="etat-ia" aria-live="polite"><p class="doux">Recherche de l’IA locale…</p></div>${section ? `<p>Sujet : <a href="${lienSection(section)}">${enLigne(section.titre)}</a></p>` : ''}${e ? `<p>Sujet : <a href="#/ch/${e.chapitre}/exercices/${e.num}">exercice ${e.num}, ${enLigne(e.titre)}</a></p>` : ''}
    <div class="fil" aria-live="polite"></div>
    <form class="saisie"><textarea name="q" aria-label="Ta question" placeholder="${e ? 'Dis où tu bloques' : 'Par exemple : pourquoi f(x+2) déplace le graphique vers la gauche ?'}"></textarea><div class="rang"><button class="plein">Envoyer</button><select name="mode" aria-label="Type d’aide"><option value="explique">Explique-moi</option><option value="indice"${e ? ' selected' : ''}>Juste un indice</option><option value="interroge">Interroge-moi</option></select><button type="button" class="lien neuf">Nouvelle conversation</button></div></form></div>`);
  const fil = $('.fil'), f = $('.saisie'), envoi = f.querySelector('button');
  if (p.get('q')) f.q.value = p.get('q');
  const bulle = (m) => { const n = m.role === 'user' ? el('<div class="message moi"></div>') : el('<div class="message ia"></div>'); if (m.role === 'user') n.textContent = m.content; else n.innerHTML = rendre(m.content, { externe: true }) + sources(m.passages || []); fil.append(n); return n; };
  const sources = (l) => (l.length ? `<p class="sources">Passages du cours : ${[...new Map(l.map((d) => [d.section.id, d.section])).values()].map((s) => `<a href="${lienSection(s)}">${enLigne(s.titre)}</a>`).join('')}</p>` : '');
  conversation.forEach(bulle);
  $('.neuf').onclick = () => { arret?.abort(); conversation = []; fil.replaceChildren(); };
  let modele = null;
  const rafraichir = async () => {
    const s = await IA.statut(), z = $('.etat-ia'); if (!z) return;
    modele = s.modeles.includes(E.etat.reglages.modele) ? E.etat.reglages.modele : s.modeles[0] || null;
    if (s.etat === 'pret') {
      z.innerHTML = `<label class="rang doux">Modèle<select>${s.modeles.map((m) => `<option${m === modele ? ' selected' : ''}>${esc(m)}</option>`).join('')}</select></label>`;
      $('select', z).onchange = (ev) => { modele = E.etat.reglages.modele = ev.target.value; E.sauver(); };
    } else if (s.etat === 'sans-modele') {
      z.innerHTML = `<div class="encart"><h3>Il manque un modèle</h3><p>Ollama est installé, mais aucun modèle n’est téléchargé. Choisis-en un : il restera sur ton PC.</p>${IA.MODELES.map((m, i) => `<p><label><input type="radio" name="m" value="${m.nom}"${i ? '' : ' checked'}><b>${m.nom}</b>, ${m.taille} : ${m.note}</label></p>`).join('')}<button class="plein">Télécharger le modèle</button><p class="progres" role="status"></p></div><p>En attendant, tes questions affichent les passages du cours qui y répondent.</p>`;
      $('button', z).onclick = async (ev) => {
        ev.target.disabled = true; const pr = $('.progres', z);
        try { await IA.telecharger($('[name=m]:checked', z).value, (l) => { pr.textContent = l.total ? `Téléchargement : ${Math.round((100 * (l.completed || 0)) / l.total)} % de ${(l.total / 1e9).toFixed(1).replace('.', ',')} Go` : 'Préparation…'; }); rafraichir(); } catch (x) { pr.textContent = `Le téléchargement a échoué : ${x.message}`; ev.target.disabled = false; }
      };
    } else z.innerHTML = `<div class="encart"><h3>${s.etat === 'eteint' ? 'Ollama n’est pas lancé' : 'L’IA ne marche que depuis ton PC'}</h3><p>${s.etat === 'eteint' ? 'Ouvre l’application Ollama depuis le menu Démarrer, puis recharge cette page.' : 'Lance le site avec le fichier Lancer.bat, puis rouvre cette page.'}</p><p>En attendant, tes questions affichent les passages du cours qui y répondent.</p></div>`;
  };
  rafraichir();
  f.q.onkeydown = (ev) => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); f.requestSubmit(); } };
  f.onsubmit = async (ev) => {
    ev.preventDefault(); if (arret) { arret.abort(); return; }
    const q = f.q.value.trim(); if (!q) return; f.q.value = ''; mode = f.mode.value;
    const sujet = [q, section?.titre, e && texteBrut(`${e.titre} ${e.md}`)].filter(Boolean).join(' ');
    let passages = chercher(sujet, 3); const propres = section ? chercher(`${q} ${section.titre}`, 60).filter((d) => d.section.id === section.id).slice(0, 2) : [];
    passages = [...propres, ...passages.filter((d) => !propres.some((x) => x.md === d.md))].slice(0, 3);
    const moi = { role: 'user', content: q }; bulle(moi);
    if (!modele) {
      const n = el('<div class="message ia"></div>'); n.innerHTML = passages.length ? `<p>Voici ce que dit le cours :</p>${passages.slice(0, 2).map((d) => rendre(d.md)).join('')}${sources(passages)}` : '<p>Je ne trouve rien dans les fiches avec ces mots. Essaie un terme du cours.</p>'; fil.append(n); n.scrollIntoView({ block: 'start' }); return;
    }
    conversation.push(moi); const rep = { role: 'assistant', content: '', passages }, n = bulle(rep); n.innerHTML = '<p class="doux">L’IA lit le cours…</p>'; n.scrollIntoView({ block: 'nearest' });
    arret = new AbortController(); envoi.textContent = 'Arrêter'; let dernier = 0;
    try {
      const messages = [{ role: 'system', content: IA.consigne(mode, passages, e && `${e.titre}\n${e.md}`) }, ...conversation.slice(-7).map(({ role, content }) => ({ role, content }))];
      for await (const t of IA.discuter(modele, messages, arret.signal)) { rep.content += t; if (Date.now() - dernier > 120) { n.innerHTML = rendre(rep.content, { externe: true }); dernier = Date.now(); } }
    } catch (x) { if (x.name !== 'AbortError') rep.erreur = x.message; }
    arret = null; envoi.textContent = 'Envoyer';
    n.innerHTML = (rep.content ? rendre(rep.content, { externe: true }) : '') + (rep.erreur ? `<p class="erreur">L’IA s’est arrêtée : ${esc(rep.erreur)}</p>` : rep.content ? '' : '<p class="doux">Réponse arrêtée.</p>') + sources(passages);
    if (rep.content) conversation.push(rep); else conversation.pop();
  };
  arretPage = () => arret?.abort();
}

/* ---------- Réglages ---------- */
function reglages() {
  const r = E.etat.reglages;
  page(`<h1>Réglages</h1><div class="colonne"><label class="reglage">Date de l’examen<input type="date" name="examen" value="${esc(r.examen || '')}"></label>
    <label class="reglage">Apparence<select name="theme"><option value="">Comme mon PC</option><option value="clair">Clair</option><option value="sombre">Sombre</option></select></label>
    <h2 style="margin-top:36px">Ta progression</h2><p>Elle est enregistrée dans ce navigateur, sur ce PC. Garde une copie avant de changer d’ordinateur.</p><div class="rang"><button class="exp">Enregistrer une copie</button><label class="bouton">Reprendre une copie<input type="file" accept=".json" hidden></label><button class="eff">Tout remettre à zéro</button></div><p role="status"></p></div>`);
  const dit = (t) => { $('[role=status]', main).textContent = t; };
  $('[name=theme]').value = r.theme || '';
  $('[name=examen]').onchange = (e) => { r.examen = e.target.value; E.sauver(); dit('Date enregistrée.'); };
  $('[name=theme]').onchange = (e) => { r.theme = e.target.value; E.sauver(); appliquerTheme(); };
  $('.exp').onclick = () => { const a = el(`<a download="maths-eco-${E.jour()}.json"></a>`); a.href = URL.createObjectURL(new Blob([JSON.stringify(E.etat)], { type: 'application/json' })); a.click(); URL.revokeObjectURL(a.href); };
  $('[type=file]').onchange = async (e) => { try { E.importer(await e.target.files[0].text()); appliquerTheme(); reglages(); dit('Progression reprise.'); } catch (x) { dit(`Copie illisible. ${x.message}`); } };
  $('.eff').onclick = () => { if (confirm('Effacer toute ta progression ? C’est définitif.')) { E.effacer(); dit('Progression effacée.'); } };
}
function appliquerTheme() { const t = E.etat.reglages.theme; if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }
function introuvable() { page('<h1>Page introuvable</h1><p><a href="#/">Retour à l’accueil</a></p>'); }

/* ---------- Routage ---------- */
const ROUTES = { '': accueil, ch: chapitre, corriges, cartes, qcm, examen, seance, formulaire, errata, labo, reglages };
let precedente = null;
function aller() {
  const [chemin, req = ''] = location.hash.replace(/^#\/?/, '').split('?'), [r, ...args] = chemin.split('/').map(decodeURIComponent);
  // Même fiche, autre section : on fait défiler sans tout redessiner.
  if (r === 'ch' && args[1] === 'fiche' && args[2] && precedente === `ch/${args[0]}/fiche` && document.getElementById(args[2])) { document.getElementById(args[2]).scrollIntoView(); return; }
  precedente = r === 'ch' ? `ch/${args[0]}/${args[1] || 'fiche'}` : r;
  arretPage?.(); arretPage = null; scrollTo(0, 0);
  if (r !== 'recherche') $('#recherche').q.value = '';
  if (r === 'recherche') recherche(new URLSearchParams(req)); else if (r === 'assistant') assistant(new URLSearchParams(req));
  else (Object.hasOwn(ROUTES, r) ? ROUTES[r] : introuvable)(...args);
  nav.classList.remove('ouvert'); $('#menu').setAttribute('aria-expanded', 'false'); dessinerNav();
  document.title = `${$('h1', main)?.textContent || 'Accueil'} | Maths pour l’économie`;
}

appliquerTheme(); dessinerMinuteur();
try {
  [cours, slides] = await Promise.all([charger(), fetch('slides/index.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({}))]);
  chercher = indexer(cours); E.surChangement(dessinerNav); addEventListener('hashchange', aller); aller();
} catch (e) {
  page(`<h1>Le cours ne s’est pas chargé</h1><p class="colonne">${location.protocol === 'file:' ? 'Ouvre le site avec le fichier Lancer.bat, pas directement index.html.' : esc(e.message)}</p>`);
}
