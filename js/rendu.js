// Markdown + maths + blocs + graphiques → HTML. Utilisé par le site et par outils/verifier.mjs.
import katex from '../vendor/katex/katex.mjs';
import { Marked } from '../vendor/marked.esm.js';
import { figure, echapper } from './graph.js';

export const BLOCS = {
  def: 'Définition', formule: 'À connaître', exemple: 'Exemple', methode: 'Méthode', piege: 'Piège',
  intuition: 'Intuition', eco: 'En économie', erratum: 'Erreur dans le cours',
};

const marked = new Marked({
  gfm: true,
  renderer: {
    link({ href, tokens }) {
      const texte = this.parser.parseInline(tokens);
      return /^(https?:|#)/.test(href) ? `<a href="${echapper(href)}">${texte}</a>` : texte;
    },
    image: ({ text }) => echapper(text),
  },
});

export function maths(tex, bloc, strict) {
  return katex.renderToString(tex.trim(), { displayMode: bloc, throwOnError: !!strict, strict: false, output: 'htmlAndMathml' });
}

const RE_BLOC = /^:::(\w+)[ \t]*(.*)\n([\s\S]*?)\n:::[ \t]*$/gm;
const RE_GRAPH = /^```graph[ \t]*\n([\s\S]*?)\n```[ \t]*$/gm;

// options.strict : lève une erreur au lieu d'afficher l'erreur dans la page.
// options.externe : texte non fiable (réponse de l'IA) → le HTML est neutralisé.
export function rendre(md, options = {}) {
  const garde = [];
  const mettre = (html, bloc) => { garde.push(html); return bloc ? `\n\n⟦${garde.length - 1}⟧\n\n` : `⟦${garde.length - 1}⟧`; };
  let t = String(md).replace(/\r\n/g, '\n').replace(/[⟦⟧]/g, '');

  t = t.replace(RE_GRAPH, (_, json) => {
    try { return mettre(figure(JSON.parse(json)), true); } catch (e) {
      if (options.strict) throw new Error(`Graphique : ${e.message}`);
      return mettre(`<p class="erreur">Graphique illisible : ${echapper(e.message)}</p>`, true);
    }
  });
  t = t.replace(RE_BLOC, (_, type, titre, corps) => {
    if (!Object.hasOwn(BLOCS, type)) { if (options.strict) throw new Error(`Bloc inconnu : ${type}`); type = 'def'; }
    // Les graphiques du bloc sont déjà remplacés par ⟦n⟧ : on les remet avant de rendre l'intérieur.
    const interieur = rendre(corps.replace(/⟦\d+⟧/g, (m) => `@@${m.slice(1, -1)}@@`), options)
      .replace(/<p>@@(\d+)@@<\/p>|@@(\d+)@@/g, (_m, a, b) => garde[a ?? b]);
    return mettre(`<section class="bloc b-${type}"><h4><span class="bloc-type">${BLOCS[type]}</span>${titre ? ` ${enLigne(titre, options)}` : ''}</h4>${interieur}</section>`, true);
  });
  if (options.externe) {
    // Les modèles locaux écrivent souvent \( \) et \[ \].
    t = t.replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => `$$${m}$$`).replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => `$${m}$`);
  }
  t = t.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => mettre(maths(m, true, options.strict), true));
  t = t.replace(/\$((?:\\.|[^$\\\n])+?)\$/g, (_, m) => mettre(maths(m, false, options.strict), false));
  if (options.strict && /\$/.test(t)) throw new Error(`Signe $ isolé près de : ${t.slice(Math.max(0, t.indexOf('$') - 40), t.indexOf('$') + 40)}`);
  if (options.externe) t = t.replace(/</g, '&lt;');
  // Espaces insécables de la typographie française
  t = t.replace(/« /g, '«\u00a0').replace(/(\S) ([»:;?!%€])(?=[\s.,)*]|$)/gm, '$1\u00a0$2');

  const html = options.enLigne ? marked.parseInline(t) : marked.parse(t);
  return html.replace(/<p>⟦(\d+)⟧<\/p>|⟦(\d+)⟧/g, (_, a, b) => garde[a ?? b])
    .replace(/<table>/g, '<div class="table"><table>').replace(/<\/table>/g, '</table></div>');
}

export const enLigne = (md, options = {}) => rendre(md, { ...options, enLigne: true });
