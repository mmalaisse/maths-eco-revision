# Format du contenu

Tout le cours est en texte simple dans `contenu/chN/`. Le site lit ces fichiers tels quels : pour corriger ou ajouter
quelque chose, il suffit de modifier le fichier et de recharger la page. `node outils/verifier.mjs` contrôle tout.

| Fichier | Contenu |
|---|---|
| `fiche.md` | la fiche développée |
| `exercices.md` | les énoncés, **sans aucune réponse** |
| `corriges.md` | les corrigés détaillés, à part |
| `qcm.md` | les questions à choix multiples |
| `flashcards.md` | les cartes question/réponse |

## Règles communes

- Maths en LaTeX (KaTeX) : `$...$` dans une ligne, `$$...$$` seul sur sa ou ses lignes pour une formule centrée.
  Virgule décimale : `$3{,}5$`. Intervalles à la française : `$]a, b[$`. Pas de `$` pour l'argent : écrire « euros » ou `€`.
- `**gras**`, `*italique*`, listes, tableaux Markdown. Pas de HTML.
- Pas de titre `#`. Les fiches utilisent `##` (sections du cours) et `###` (sous-parties).

## fiche.md

```
## 4.4 Les fonctions du premier degré
{{slides 8-12}}

Texte...

:::def La pente d'une droite
Contenu (Markdown + maths).
:::
```

- `{{slides 8-12}}` ou `{{slides 3}}` ou `{{slides 3, 5-7}}` : juste sous chaque `##`, les numéros de page du PDF expliqués.
  Toutes les pages du PDF (sauf la page de titre) doivent être couvertes une fois.
- Blocs `:::type Titre` … `:::` (jamais imbriqués). Types :
  - `def` définition ; `formule` résultat ou formule à connaître par cœur (repris automatiquement dans le Formulaire) ;
  - `exemple` exemple résolu pas à pas ; `methode` marche à suivre numérotée ; `piege` erreur classique ;
  - `intuition` l'idée avec des mots simples ; `eco` lien avec l'économie ;
  - `erratum` erreur repérée dans les slides ou les notes (repris automatiquement dans la page Errata).
- Graphiques : bloc de code `graph` contenant du JSON strict :

~~~
```graph
{
  "x": [-3, 4], "y": [-2, 9], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^2", "label": "y = x²", "couleur": "bleu"},
    {"f": "2*x-1", "label": "tangente", "couleur": "rose", "de": -1, "a": 3, "pointille": true}
  ],
  "points": [{"x": 1, "y": 1, "label": "P"}, {"x": 2, "y": 4, "ouvert": true}],
  "segments": [{"de": [1, 0], "a": [1, 1], "pointille": true, "couleur": "gris"}],
  "zones": [{"entre": ["x^2", "0"], "de": 0, "a": 2, "couleur": "vert"}],
  "textes": [{"x": 3, "y": 1, "t": "texte libre"}],
  "graduations": true,
  "legende": "Phrase qui dit ce qu'il faut voir."
}
```
~~~

  - Obligatoire : `x`, `y`, `legende`. Tout le reste est optionnel.
  - Expressions : `+ - * / ^ ( )`, `sqrt cbrt ln exp abs min max`, `e`, `pi`, variable `x`. Multiplication explicite (`2*x`).
  - `min(a,b)` et `max(a,b)` prennent deux arguments. Une fonction par morceaux = plusieurs courbes avec `de`/`a`.
  - Couleurs : `bleu`, `rose`, `vert`, `orange`, `violet`, `gris`. Deux courbes d'un même graphique = deux couleurs.
  - Labels et textes en Unicode simple (x², √x, ≤, π), pas de LaTeX. Une courbe coupée par une asymptote est gérée seule.
  - `"orthonorme": true` donne la même échelle aux deux axes (indispensable pour un cercle).
  - `"graduations": false` pour un schéma sans valeurs.

## exercices.md

```
### 4.1 | facile | Trouver un domaine de définition
Énoncé...

@indice: Un coup de pouce qui ne donne pas la réponse.
```

Niveaux : `facile`, `moyen`, `examen`. Sous-questions `**a)** …`, chacune dans son propre paragraphe. L'indice tient sur une ligne.

## corriges.md

```
### 4.1
@reponses: a) x = 3 ; b) pente = -0.5

Résolution détaillée, étape par étape, en disant quelle règle on utilise.
```

- Même numéro que l'énoncé, un corrigé pour chaque exercice.
- `@reponses:` est optionnel : liste `libellé = nombre` séparée par ` ; `, pour que le site vérifie un résultat tapé
  **sans montrer le corrigé**. Nombres seulement, avec un point décimal (ou une fraction `-5/9`). Le libellé ne doit rien révéler.
  Une seule ligne, sans LaTeX. À mettre dès que l'exercice a un résultat numérique.

## qcm.md

```
### Quelle est la dérivée de $x^3$ ?
- [ ] $x^2$
- [x] $3x^2$
- [ ] $3x$
- [ ] $x^4/4$
> Explication : pourquoi c'est juste ET d'où vient chaque erreur tentante.
```

Quatre propositions, une seule juste, position de la bonne réponse variée. Question sur une ligne ; explication sur une ou plusieurs lignes `>`.

## flashcards.md

```
Q: Définition de la dérivée de $f$ en $a$ ?
R: $f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}$
```

Une ligne `Q:`, une ligne `R:`, une ligne vide entre les cartes. Réponse courte.
