// Petit analyseur d'expressions mathématiques : compile("x^2 - 3*x") renvoie une fonction de x.
// Pas d'eval : seules les fonctions ci-dessous existent.

const FONCTIONS = {
  sqrt: [1, Math.sqrt], cbrt: [1, Math.cbrt], ln: [1, Math.log], exp: [1, Math.exp], abs: [1, Math.abs],
  min: [2, Math.min], max: [2, Math.max],
};
const CONSTANTES = { e: Math.E, pi: Math.PI };

export function compile(source) {
  const jetons = String(source).match(/\d+(?:\.\d+)?|[a-z]+|[-+*/^(),]|\S/gi) || [];
  let i = 0;
  const erreur = (m) => { throw new Error(`Expression « ${source} » : ${m}`); };
  const attendre = (t) => { if (jetons[i++] !== t) erreur(`« ${t} » attendu`); };

  function somme() {
    let g = produit();
    while (jetons[i] === '+' || jetons[i] === '-') {
      const op = jetons[i++], a = g, b = produit();
      g = op === '+' ? (x) => a(x) + b(x) : (x) => a(x) - b(x);
    }
    return g;
  }
  function produit() {
    let g = unaire();
    while (jetons[i] === '*' || jetons[i] === '/') {
      const op = jetons[i++], a = g, b = unaire();
      g = op === '*' ? (x) => a(x) * b(x) : (x) => a(x) / b(x);
    }
    return g;
  }
  function unaire() {
    if (jetons[i] === '-') { i++; const a = unaire(); return (x) => -a(x); }
    if (jetons[i] === '+') { i++; return unaire(); }
    return puissance();
  }
  function puissance() {
    const base = atome();
    if (jetons[i] !== '^') return base;
    i++;
    const exposant = unaire();
    return (x) => Math.pow(base(x), exposant(x));
  }
  function atome() {
    const t = jetons[i++];
    if (t === undefined) erreur('fin inattendue');
    if (t === '(') { const a = somme(); attendre(')'); return a; }
    if (/^\d/.test(t)) { const n = Number(t); return () => n; }
    if (t === 'x') return (x) => x;
    if (Object.hasOwn(CONSTANTES, t)) return () => CONSTANTES[t];
    if (Object.hasOwn(FONCTIONS, t)) {
      const [arite, f] = FONCTIONS[t];
      attendre('(');
      const args = [somme()];
      while (jetons[i] === ',') { i++; args.push(somme()); }
      attendre(')');
      if (args.length !== arite) erreur(`${t} prend ${arite} argument(s)`);
      return arite === 1 ? (x) => f(args[0](x)) : (x) => f(args[0](x), args[1](x));
    }
    return erreur(`symbole inconnu « ${t} »`);
  }

  const f = somme();
  if (i < jetons.length) erreur(`symbole inattendu « ${jetons[i]} »`);
  return f;
}
