## 6.1 Les pentes des courbes
{{slides 2}}

Une droite a une seule pente. Elle dit de combien $y$ change quand $x$ augmente de 1. Une courbe, elle, monte plus ou moins vite selon l'endroit : sa pente change d'un point à l'autre.

L'idée du chapitre est de mesurer la pente d'une courbe **en un point**. On trace la droite qui « colle » à la courbe en ce point : la **tangente**. La pente de la courbe en ce point est la pente de cette droite.

On note $f'(a)$ (on lit « f prime de a ») la pente de la tangente à la courbe $y = f(x)$ au point $(a, f(a))$. Ici $a$ est l'abscisse du point choisi et $f(a)$ sa hauteur.

:::intuition La tangente, c'est la courbe vue de très près
Zoome fortement sur un point d'une courbe lisse. Ce que tu vois ressemble de plus en plus à une droite. Cette droite est la tangente. Sa pente est $f'(a)$.
:::

La première figure de la slide montre une courbe et sa tangente $\ell$ au point $P$, avec $f'(a) = 1/2$. Cela veut dire : en suivant la tangente, quand $x$ augmente de 2, $y$ augmente de 1.

```graph
{
  "x": [0, 10], "y": [0, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "3.5-(x-6)^2/8", "label": "y = f(x)", "couleur": "bleu", "de": 0.8, "a": 9},
    {"f": "0.5*x+1", "label": "tangente", "couleur": "rose", "de": 1, "a": 8}
  ],
  "points": [{"x": 4, "y": 3, "label": "P"}],
  "segments": [{"de": [4, 0], "a": [4, 3], "pointille": true, "couleur": "gris"}],
  "legende": "Au point P d'abscisse a = 4, la tangente a une pente de 1/2."
}
```

### Lire une pente sur un graphique

La deuxième figure demande les pentes en trois points $P$, $Q$ et $R$.

```graph
{
  "x": [0, 8], "y": [0, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "3+(x-4)^3/27", "label": "y = f(x)", "couleur": "bleu", "de": 0.2, "a": 4},
    {"f": "3-(x-4)^3/54", "couleur": "bleu", "de": 4, "a": 8},
    {"f": "x+1", "label": "pente 1", "couleur": "rose", "de": 0, "a": 2.3},
    {"f": "3", "label": "pente 0", "couleur": "vert", "de": 2.5, "a": 5.5},
    {"f": "6-0.5*x", "label": "pente -1/2", "couleur": "orange", "de": 5.8, "a": 8}
  ],
  "points": [{"x": 1, "y": 2, "label": "P"}, {"x": 4, "y": 3, "label": "Q"}, {"x": 7, "y": 2.5, "label": "R"}],
  "graduations": true,
  "legende": "La tangente monte en P, est horizontale en Q et descend en R."
}
```

:::methode Lire f'(a) sur un dessin
1. Repère le point d'abscisse $a$ et la tangente en ce point.
2. Choisis deux points faciles à lire **sur la tangente**, pas sur la courbe.
3. Calcule la différence des $y$ divisée par la différence des $x$, dans le même ordre.
4. Vérifie le signe : tangente qui monte, résultat positif ; qui descend, résultat négatif.
:::

:::exemple Les trois pentes de la figure
En $P(1, 2)$, la tangente passe aussi par $(2, 3)$ : $f'(1) = \dfrac{3-2}{2-1} = 1$.

En $Q(4, 3)$, la tangente est horizontale : $f'(4) = 0$.

En $R(7; 2{,}5)$, la tangente passe aussi par $(8, 2)$ : $f'(7) = \dfrac{2 - 2{,}5}{8-7} = -\dfrac12$.
:::

## 6.2 Les tangentes et les dérivées
{{slides 3-4}}

Dessiner une tangente à la main est imprécis. On veut un calcul. Le problème : pour la pente d'une droite, il faut deux points, et la tangente n'en donne qu'un de façon sûre.

### De la sécante à la tangente

On prend un deuxième point sur la courbe, d'abscisse $a+h$. La lettre $h$ est un petit écart, positif ou négatif, mais jamais nul. La droite qui passe par les deux points s'appelle une **sécante**. Sa pente vaut

$$\frac{f(a+h) - f(a)}{h}$$

Ce quotient est le **quotient différentiel** (ou taux d'accroissement) : variation de $y$ divisée par variation de $x$.

Ensuite, on rapproche le deuxième point du premier : $h$ tend vers 0. La sécante pivote et vient se confondre avec la tangente.

:::def La dérivée en un point
$$f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}$$
Le symbole $\lim_{h \to 0}$ se lit « limite quand $h$ tend vers 0 » : c'est la valeur dont le quotient s'approche quand $h$ devient très petit (voir 6.5).
:::

```graph
{
  "x": [-0.5, 2.5], "y": [-1, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^2", "label": "y = x²", "couleur": "bleu"},
    {"f": "3*x-2", "label": "sécante (h = 1)", "couleur": "orange"},
    {"f": "2.5*x-1.5", "label": "sécante (h = 0,5)", "couleur": "vert"},
    {"f": "2*x-1", "label": "tangente", "couleur": "rose"}
  ],
  "points": [{"x": 1, "y": 1, "label": "P"}, {"x": 2, "y": 4, "label": "Q"}],
  "segments": [{"de": [1, 1], "a": [2, 1], "pointille": true, "couleur": "gris"}, {"de": [2, 1], "a": [2, 4], "pointille": true, "couleur": "gris"}],
  "legende": "Quand Q glisse vers P, les sécantes se rapprochent de la tangente en P."
}
```

### La dérivée de x² par la définition

C'est le calcul de la figure 6.2.4. On fait tout, sans sauter d'étape.

**Étape 1**, on calcule $f(a+h)$ : $(a+h)^2 = a^2 + 2ah + h^2$.

**Étape 2**, on soustrait $f(a) = a^2$ : il reste $2ah + h^2$.

**Étape 3**, on divise par $h$ (permis car $h \neq 0$) :
$$\frac{2ah + h^2}{h} = \frac{h(2a+h)}{h} = 2a + h$$

**Étape 4**, on fait tendre $h$ vers 0 : $2a + h$ s'approche de $2a$. Donc $f'(a) = 2a$.

En $a = 1$, les pentes des sécantes confirment le résultat :

| $h$ | 1 | 0,5 | 0,1 | 0,01 | $-0{,}01$ |
|---|---|---|---|---|---|
| pente $2 + h$ | 3 | 2,5 | 2,1 | 2,01 | 1,99 |

Toutes s'approchent de 2.

:::piege Remplacer h par 0 trop tôt
Dans le quotient de départ, $h = 0$ donne $\frac{0}{0}$, qui n'a aucun sens. Il faut d'abord simplifier par $h$, et seulement ensuite faire tendre $h$ vers 0.
:::

:::exemple Deux autres dérivées par la définition
**Pour $f(x) = 1/x$ en $a = 2$.**
$$\frac{\frac{1}{2+h} - \frac12}{h} = \frac{\frac{2 - (2+h)}{2(2+h)}}{h} = \frac{-1}{2(2+h)}$$
Quand $h$ tend vers 0 : $f'(2) = -\dfrac14$.

**Pour $f(x) = \sqrt{x}$ en $a = 4$.** On multiplie en haut et en bas par $\sqrt{4+h} + 2$ (le conjugué) :
$$\frac{\sqrt{4+h} - 2}{h} = \frac{(4+h) - 4}{h(\sqrt{4+h}+2)} = \frac{1}{\sqrt{4+h}+2}$$
Quand $h$ tend vers 0 : $f'(4) = \dfrac14$.
:::

### Les notations

Si $y = f(x)$, toutes ces écritures désignent la même dérivée :

$$f'(x) = y' = \frac{dy}{dx} = \frac{df(x)}{dx} = \frac{d}{dx} f(x)$$

L'écriture $\frac{dy}{dx}$ rappelle « petite variation de $y$ divisée par petite variation de $x$ ». Le symbole $\frac{d}{dx}$ veut dire « dérive par rapport à $x$ ».

Note la différence : $f'(a)$ est un **nombre** (la pente en un point). $f'(x)$ est une **fonction**, qui donne la pente en chaque point. Pour $f(x) = x^2$, la fonction dérivée est $f'(x) = 2x$.

### L'équation de la tangente

La tangente passe par $(a, f(a))$ et a pour pente $f'(a)$. L'équation d'une droite de pente $m$ passant par $(x_0, y_0)$ est $y - y_0 = m(x - x_0)$. On remplace.

:::formule Équation de la tangente en a
$$y - f(a) = f'(a)\,(x - a)$$
c'est-à-dire $y = f(a) + f'(a)(x-a)$, où $(a, f(a))$ est le point de contact et $f'(a)$ la pente.
:::

:::exemple Trois tangentes à y = x²
On utilise $f'(a) = 2a$.

- En $a = 1$ : point $(1, 1)$, pente 2, donc $y = 2x - 1$.
- En $a = -1$ : point $(-1, 1)$, pente $-2$, donc $y = -2x - 1$.
- En $a = 0{,}5$ : point $(0{,}5; 0{,}25)$, pente 1, donc $y = x - 0{,}25$.
:::

```graph
{
  "x": [-2.2, 2.2], "y": [-1.5, 4.5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^2", "label": "y = x²", "couleur": "bleu"},
    {"f": "-2*x-1", "label": "en -1", "couleur": "rose"},
    {"f": "x-0.25", "label": "en 0,5", "couleur": "vert"}
  ],
  "points": [{"x": -1, "y": 1}, {"x": 0.5, "y": 0.25}],
  "graduations": true,
  "legende": "À gauche de 0 les tangentes descendent, à droite elles montent."
}
```

:::piege Une dérivée n'existe pas toujours
Pour $f(x) = |x|$ en 0, le quotient vaut $\frac{|h|}{h}$ : il vaut 1 si $h > 0$ et $-1$ si $h < 0$. Il ne s'approche d'aucun nombre unique. La courbe a un « coin » : pas de tangente, pas de dérivée en 0.
:::

## 6.3 Les fonctions croissantes et décroissantes
{{slides 5-6}}

Les lettres $I \subseteq D_f$ veulent dire : $I$ est une partie du domaine de définition de $f$, c'est-à-dire des $x$ pour lesquels $f(x)$ existe. Le symbole $\forall$ se lit « pour tout » et $\in$ « appartient à ».

:::def Fonctions croissantes et décroissantes sur I
Pour tous $x_1$ et $x_2$ de $I$ avec $x_2 > x_1$ :
- croissante : $f(x_2) \geq f(x_1)$ ;
- strictement croissante : $f(x_2) > f(x_1)$ ;
- décroissante : $f(x_2) \leq f(x_1)$ ;
- strictement décroissante : $f(x_2) < f(x_1)$.
:::

« Croissante » autorise des paliers plats. « Strictement croissante » les interdit.

### Le lien avec le signe de la dérivée

Si toutes les tangentes montent ou sont horizontales, la courbe ne peut pas descendre. C'est tout le contenu de la slide 6.

:::formule Signe de f' et variations (sur un intervalle I)
- $f'(x) \geq 0$ sur $I$ $\iff$ $f$ croissante sur $I$.
- $f'(x) \leq 0$ sur $I$ $\iff$ $f$ décroissante sur $I$.
- $f'(x) = 0$ sur $I$ $\iff$ $f$ constante sur $I$.
- $f'(x) > 0$ sur $I$ $\Rightarrow$ $f$ strictement croissante sur $I$.
- $f'(x) < 0$ sur $I$ $\Rightarrow$ $f$ strictement décroissante sur $I$.
:::

Le symbole $\iff$ veut dire « si et seulement si » : les deux affirmations sont vraies ensemble. Le symbole $\Rightarrow$ ne va que dans un sens.

**Pourquoi « $f$ croissante » donne $f' \geq 0$ ?** Dans le quotient $\frac{f(x+h) - f(x)}{h}$, le numérateur et $h$ ont alors le même signe (ou le numérateur est nul). Le quotient est donc positif ou nul, et sa limite $f'(x)$ aussi.

**Pourquoi pas $f' > 0$ quand la croissance est stricte ?** Des quotients strictement positifs peuvent avoir 0 pour limite. Pour $x^3$ en 0, le quotient vaut $\frac{h^3}{h} = h^2$ : positif, mais il tend vers 0.

:::erratum Il faut que I soit un intervalle
La slide 6 écrit seulement $I \subseteq D_f$. Les règles ne sont vraies que si $I$ est un **intervalle** (en un seul morceau). Contre-exemple : $f(x) = -1/x$ sur $I = D_f$, tous les réels sauf 0. On a $f'(x) = 1/x^2 > 0$ partout, pourtant $f(-1) = 1$ et $f(1) = -1$ : $f$ n'est pas croissante sur $I$. Elle l'est sur $]-\infty, 0[$ et sur $]0, +\infty[$ séparément.
:::

La slide précise aussi que $f' > 0$ est **suffisante mais pas nécessaire** pour la croissance stricte. Exemple : $f(x) = x^3$ est strictement croissante, alors que $f'(x) = 3x^2$ s'annule en 0. La slide donne donc une condition plus souple : $f' \geq 0$ sur $I$, avec $f' = 0$ en un nombre fini de points seulement. Il n'y a alors aucun palier, car un palier demanderait $f' = 0$ sur tout un morceau d'intervalle.

```graph
{
  "x": [-2, 2], "y": [-5, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "x^3", "label": "y = x³", "couleur": "bleu"}],
  "points": [{"x": 0, "y": 0, "label": "pente nulle"}],
  "legende": "x³ monte toujours, même si sa tangente est horizontale en 0."
}
```

:::methode Faire un tableau de signes
1. Calcule $f'(x)$.
2. Factorise $f'(x)$.
3. Cherche les valeurs qui annulent chaque facteur (et les valeurs hors domaine).
4. Étudie le signe de chaque facteur entre ces valeurs, puis le signe du produit.
5. Conclus : $+$ donne « $f$ monte », $-$ donne « $f$ descend ».
:::

:::exemple Variations de f(x) = x³ − 3x² − 9x + 5
On dérive (les règles sont en 6.6 et 6.7) : $f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3)$. Deux nombres de somme 2 et de produit $-3$ : $-1$ et 3. Donc $f'(x) = 3(x+1)(x-3)$.

| $x$ | $]-\infty, -1[$ | $-1$ | $]-1, 3[$ | $3$ | $]3, +\infty[$ |
|---|---|---|---|---|---|
| $x+1$ | $-$ | 0 | $+$ | $+$ | $+$ |
| $x-3$ | $-$ | $-$ | $-$ | 0 | $+$ |
| $f'(x)$ | $+$ | 0 | $-$ | 0 | $+$ |
| $f$ | croît | 10 | décroît | $-22$ | croît |

$f$ est croissante sur $]-\infty, -1]$, décroissante sur $[-1, 3]$, croissante sur $[3, +\infty[$.
:::

## 6.4 Les taux de variation
{{slides 7}}

La dérivée ne sert pas qu'à dessiner. Elle mesure une **vitesse de changement** : du coût quand la production augmente, du PIB quand le temps passe.

:::formule Les trois taux de variation
- Taux moyen sur $[a, a+h]$ : $\dfrac{f(a+h) - f(a)}{h}$ (pente de la sécante).
- Taux instantané en $a$ : $f'(a)$ (pente de la tangente).
- Taux relatif en $a$ : $\dfrac{f'(a)}{f(a)}$, avec $f(a) \neq 0$.
:::

- Le **taux moyen** répond à « combien en moyenne par unité, sur tout l'intervalle ? ».
- Le **taux instantané** répond à « à quelle vitesse, exactement ici ? ».
- Le **taux relatif** répond à « quel pourcentage de la valeur actuelle ? ». Multiplié par 100, c'est un pourcentage par unité de $x$.

:::exemple Un coût de production
Le coût, en euros, de $x$ unités est $C(x) = 100 + 20x + 0{,}5x^2$, donc $C'(x) = 20 + x$.

- $C(10) = 350$ et $C(20) = 700$. Taux moyen entre 10 et 20 : $\dfrac{700 - 350}{10} = 35$ euros par unité.
- Taux instantané en 10 : $C'(10) = 30$ euros par unité.
- Taux relatif en 10 : $\dfrac{30}{350} \approx 0{,}0857$, soit environ $8{,}57\ \%$ par unité.
:::

:::eco Le coût marginal
En économie, $C'(x)$ s'appelle le **coût marginal**. Il approche le coût de l'unité suivante : $C'(x) \approx C(x+1) - C(x)$. Ici $C(11) - C(10) = 380{,}5 - 350 = 30{,}5$, très proche de $C'(10) = 30$. De même, on parle de recette marginale, de profit marginal, de propension marginale à consommer. « Marginal » veut dire « dérivée ».
:::

:::piege Taux absolu ou taux relatif
Une hausse de 30 euros par unité est énorme sur un coût de 50 euros et minime sur un coût de 100 000 euros. Le taux relatif $f'/f$ permet de comparer. Il ne s'exprime pas dans la même unité que $f'$.
:::

## 6.5 Une brève introduction aux limites
{{slides 8-11}}

La dérivée est définie par une limite. Il faut donc savoir ce que c'est.

### L'exemple de départ

La fonction $f(x) = \dfrac{e^x - 1}{x}$ n'existe pas en $x = 0$ : on obtiendrait $0/0$. Le nombre $e \approx 2{,}718$ est la base de l'exponentielle. La question de la slide : que vaut $f(x)$ quand $x$ est tout proche de 0 ? On calcule.

| $x$ | $-1$ | $-0{,}1$ | $-0{,}01$ | $-0{,}001$ | $0{,}001$ | $0{,}01$ | $0{,}1$ | $1$ |
|---|---|---|---|---|---|---|---|---|
| $f(x)$ | 0,6321 | 0,9516 | 0,9950 | 0,9995 | 1,0005 | 1,0050 | 1,0517 | 1,7183 |

Des deux côtés, les valeurs s'approchent de 1. On écrit $\lim_{x \to 0} f(x) = 1$.

```graph
{
  "x": [-2, 2], "y": [0, 3.5], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "(exp(x)-1)/x", "label": "(eˣ − 1)/x", "couleur": "bleu"}],
  "points": [{"x": 0, "y": 1, "ouvert": true}],
  "legende": "La courbe a un trou en x = 0, mais elle se dirige vers la hauteur 1."
}
```

Un tableau de valeurs ne **démontre** pas la limite : il la suggère. Le cours admet ce résultat, qui servira en 6.10.

### La définition

:::def La limite
S'il est possible de rendre $f(x)$ aussi proche de $A$ que l'on veut pour tout $x$ suffisamment proche de $a$, mais différent de $a$, alors $A$ est la limite de $f(x)$ quand $x$ tend vers $a$ :
$$\lim_{x \to a} f(x) = A \quad \text{ou} \quad f(x) \to A \text{ lorsque } x \to a$$
:::

:::erratum Lorsque x tend vers a, pas vers A
La slide 9 écrit « $f(x) \to A$ lorsque $x \to A$ ». Il faut lire « lorsque $x \to a$ ». $a$ est l'endroit vers lequel va $x$ ; $A$ est la valeur vers laquelle va $f(x)$. La majuscule change le sens.
:::

« Aussi proche que l'on veut » est un défi : tu choisis une précision, je trouve une zone autour de $a$ où elle est respectée. Pour $\frac{e^x - 1}{x}$ en 0, tu veux être à moins de $0{,}01$ de 1 ? Il suffit de prendre $x$ entre $-0{,}019$ et $0{,}019$. Tu veux mieux ? Je prends une zone plus petite.

Point clé : la valeur **en** $a$ ne compte pas. Elle peut ne pas exister, comme ici. Seul compte le comportement **autour** de $a$.

### Les règles de calcul

:::formule Règles sur les limites
Si $\lim_{x\to a} f(x) = A$ et $\lim_{x\to a} g(x) = B$ :
- $\lim (f \pm g) = A \pm B$ ;
- $\lim (f \cdot g) = A \cdot B$ ;
- $\lim \dfrac{f}{g} = \dfrac{A}{B}$ si $B \neq 0$ ;
- $\lim f^r = A^r$ si $A^r$ est défini, $r$ réel.

De plus $\lim_{x\to a} x = a$ et $\lim_{x\to a} c = c$ pour une constante $c$.
:::

Ces règles disent que, tant que rien ne pose problème, on remplace $x$ par $a$.

:::exemple Substitution directe
$$\lim_{x \to 2} \frac{x^2 + 3x}{x+1} = \frac{4 + 6}{3} = \frac{10}{3}$$
Le dénominateur tend vers 3, pas vers 0 : aucun problème. Avec la règle de la puissance ($r = \frac12$) : $\displaystyle\lim_{x\to 2}\sqrt{x^2+5} = 9^{1/2} = 3$.
:::

### Lever une indétermination

Si la substitution donne $0/0$, on ne peut rien conclure : c'est une **forme indéterminée**. La slide 11 donne l'outil.

:::formule Fonctions égales autour de a
Si $f(x) = g(x)$ pour tout $x$ proche de $a$ (sauf peut-être en $a$), alors $\lim_{x\to a} f(x) = \lim_{x\to a} g(x)$.
:::

C'est une conséquence du point clé : la limite ignore ce qui se passe en $a$. On remplace donc la fonction gênante par une fonction plus simple, égale partout sauf en $a$. Exemple : $\dfrac{x^2-1}{x-1}$ n'existe pas en 1, mais elle est égale à $x+1$ partout ailleurs. Sa limite en 1 est donc $1 + 1 = 2$.

:::methode Traiter une forme 0/0
1. Vérifie que numérateur et dénominateur s'annulent tous les deux en $a$.
2. Factorise : $(x - a)$ est alors un facteur des deux (avec des polynômes). S'il y a une racine carrée, multiplie par le conjugué.
3. Simplifie par $(x - a)$, permis car $x \neq a$.
4. Remplace $x$ par $a$ dans ce qui reste.
:::

:::exemple Trois indéterminations
**a)** $\dfrac{x^2 - 9}{x - 3} = x + 3$ pour $x \neq 3$. La limite en 3 vaut **6**.

**b)** $\dfrac{x^2 - 5x + 6}{x^2 - 4} = \dfrac{(x-2)(x-3)}{(x-2)(x+2)} = \dfrac{x-3}{x+2}$. La limite en 2 vaut $-\dfrac14$.

**c)** $\dfrac{\sqrt{x} - 2}{x - 4} = \dfrac{\sqrt x - 2}{(\sqrt x - 2)(\sqrt x + 2)} = \dfrac{1}{\sqrt x + 2}$. La limite en 4 vaut $\dfrac14$.
:::

:::piege 0/0 ne vaut ni 0 ni 1
Les trois exemples donnent $0/0$ au départ et trois résultats différents. À ne pas confondre avec $A/0$ où $A \neq 0$ : là, le quotient grandit sans borne en valeur absolue et il n'y a pas de limite finie (pense à $1/x$ près de 0).
:::

## 6.6 Les règles simples de dérivation
{{slides 12}}

On dit que $f$ est **dérivable en $x$** si la limite $\lim_{h\to 0} \frac{f(x+h) - f(x)}{h}$ existe (et est un nombre). Calculer cette limite à chaque fois serait long. On utilise des règles, démontrées une fois pour toutes.

:::formule Les quatre règles simples
$A$ et $a$ sont des constantes.
1. $f(x) = A \Rightarrow f'(x) = 0$
2. $y = A + f(x) \Rightarrow y' = f'(x)$
3. $y = A f(x) \Rightarrow y' = A f'(x)$
4. $f(x) = x^a \Rightarrow f'(x) = a\,x^{a-1}$
:::

**Règle 1.** Une constante a un graphique horizontal : pente nulle. Exemple : $f(x) = 7$ donne $f'(x) = 0$.

**Règle 2.** Ajouter une constante déplace la courbe vers le haut sans changer sa forme. Les pentes sont les mêmes. Exemple : $y = x^3 + 5$ donne $y' = 3x^2$.

**Règle 3.** Multiplier par $A$ étire la courbe verticalement : toutes les pentes sont multipliées par $A$. Exemple : $y = 4x^5$ donne $y' = 4 \cdot 5x^4 = 20x^4$.

**Règle 4.** On descend l'exposant devant, puis on retire 1 à l'exposant. Elle redonne les calculs de 6.2 : $(x^2)' = 2x$ ; $(x^{-1})' = -x^{-2}$, soit $-\frac14$ en 2 ; $(x^{1/2})' = \frac12x^{-1/2}$, soit $\frac14$ en 4. La preuve générale est à la fin de 6.11. La règle vaut pour tout exposant réel, là où l'expression a un sens (pour un exposant quelconque, prends $x > 0$).

:::exemple La règle de la puissance avec tous les exposants
- $x$ : c'est $x^1$, dérivée $1$.
- $\sqrt x = x^{1/2}$ : dérivée $\frac12 x^{-1/2} = \dfrac{1}{2\sqrt x}$.
- $\dfrac{1}{x} = x^{-1}$ : dérivée $-x^{-2} = -\dfrac{1}{x^2}$.
- $\dfrac{1}{x^3} = x^{-3}$ : dérivée $-3x^{-4} = -\dfrac{3}{x^4}$.
- $x\sqrt x = x^{3/2}$ : dérivée $\frac32 \sqrt x$.
:::

:::methode Réécrire avant de dériver
Transforme toute racine et toute fraction du type $1/x^n$ en puissance : $\sqrt[n]{x} = x^{1/n}$ et $1/x^n = x^{-n}$. Dérive avec la règle 4, puis reviens à l'écriture d'origine.
:::

:::piege La puissance et l'exponentielle
La règle 4 vaut quand la variable est **en bas** ($x^a$). Si la variable est **en exposant** ($2^x$), elle ne s'applique pas : voir 6.10.
:::

Le tableau de toutes les dérivées du chapitre est à la fin de 6.11.

## 6.7 Dérivation des sommes, produits et quotients
{{slides 13-14}}

### Somme et différence

:::formule Dérivée d'une somme ou d'une différence
$$F = f \pm g \;\Rightarrow\; F' = f' \pm g'$$
:::

La variation d'une somme est la somme des variations. On dérive donc terme par terme.

:::exemple Un polynôme
$F(x) = 3x^4 - 5x^2 + 7x - 2$ donne $F'(x) = 12x^3 - 10x + 7$.
:::

:::eco Profit marginal
Le profit est $\pi(q) = R(q) - C(q)$, recette moins coût, pour une quantité $q$. Ici $\pi$ est juste le nom de la fonction profit. On obtient $\pi'(q) = R'(q) - C'(q)$ : le profit marginal est la recette marginale moins le coût marginal.
:::

### Produit

:::formule Dérivée d'un produit
$$F = f \cdot g \;\Rightarrow\; F' = f' g + f g'$$
:::

Pourquoi deux termes ? Vois $f \cdot g$ comme l'aire d'un rectangle de côtés $f$ et $g$. Si les deux côtés grandissent un peu, l'aire gagne une bande de chaque côté : $f' \times g$ d'un côté et $f \times g'$ de l'autre. Le petit coin restant est négligeable. En chiffres : un rectangle de 3 sur 5 qui passe à $3{,}01$ sur $5{,}02$ gagne $0{,}01 \times 5 + 3 \times 0{,}02 = 0{,}11$ par les bandes, et seulement $0{,}0002$ par le coin.

:::exemple Un produit, vérifié en développant
$F(x) = (x^2+1)(x^3 - 2x)$.

On pose $f = x^2+1$, $f' = 2x$, $g = x^3 - 2x$, $g' = 3x^2 - 2$.

$F'(x) = 2x(x^3-2x) + (x^2+1)(3x^2-2) = 2x^4 - 4x^2 + 3x^4 + x^2 - 2 = 5x^4 - 3x^2 - 2$.

Vérification : $F(x) = x^5 - x^3 - 2x$, dont la dérivée est bien $5x^4 - 3x^2 - 2$.
:::

:::piege La dérivée d'un produit n'est pas le produit des dérivées
Avec $f = g = x$ : le produit est $x^2$, de dérivée $2x$. Or $f' \cdot g' = 1$. Faux.
:::

:::eco Recette marginale
Si le prix de vente dépend de la quantité, $p(q) = 50 - 2q$, la recette est $R(q) = p(q) \cdot q$. Par la règle du produit : $R'(q) = p'(q) q + p(q) = -2q + 50 - 2q = 50 - 4q$. Vendre une unité de plus rapporte son prix, mais fait baisser le prix de toutes les autres.
:::

### Quotient

:::formule Dérivée d'un quotient
$$F = \frac{f}{g},\; g \neq 0 \;\Rightarrow\; F' = \frac{f' g - f g'}{g^2}$$
:::

Cela vient de la règle du produit : $f = F g$, donc $f' = F' g + F g'$. On isole $F'$, on remplace $F$ par $f/g$, puis on multiplie en haut et en bas par $g$ :
$$F' = \frac{f' - \frac{f}{g}\, g'}{g} = \frac{f' g - f g'}{g^2}$$

:::methode Appliquer la règle du quotient
1. Écris $f$, $g$, $f'$, $g'$ à part.
2. Numérateur : **d'abord** la dérivée du haut fois le bas, **moins** le haut fois la dérivée du bas.
3. Mets des parenthèses avant de développer, à cause du signe moins.
4. Laisse le dénominateur sous la forme d'un carré : il est positif, ce qui simplifie l'étude du signe.
:::

:::exemple Deux quotients
**a)** $F(x) = \dfrac{2x+1}{x-3}$ : $F'(x) = \dfrac{2(x-3) - (2x+1)}{(x-3)^2} = \dfrac{-7}{(x-3)^2}$. Toujours négative pour $x \neq 3$.

**b)** $F(x) = \dfrac{x^2}{x^2+1}$ : $F'(x) = \dfrac{2x(x^2+1) - x^2 \cdot 2x}{(x^2+1)^2} = \dfrac{2x}{(x^2+1)^2}$. Elle a le signe de $x$.
:::

:::eco Coût moyen et coût marginal
Le coût moyen est $CM(q) = C(q)/q$. La règle du quotient donne
$$CM'(q) = \frac{C'(q)\, q - C(q)}{q^2} = \frac{C'(q) - CM(q)}{q}$$
Le coût moyen monte donc quand le coût marginal est au-dessus du coût moyen, et baisse quand il est en dessous. Avec $C(q) = 100 + 20q + 0{,}5q^2$, on a $CM'(q) = -100/q^2 + 0{,}5$, qui s'annule en $q = \sqrt{200} \approx 14{,}14$.
:::

## 6.8 La dérivation d'une fonction composée
{{slides 15}}

Une **fonction composée** enchaîne deux opérations. On calcule d'abord $u = g(x)$, puis $y = f(u)$. Au total $y = f(g(x))$. Dans $(x^2+1)^5$, l'intérieur est $u = x^2+1$ et l'extérieur est $u^5$.

:::formule Dérivée d'une fonction composée
$$F(x) = f(g(x)) \;\Rightarrow\; F'(x) = f'(g(x)) \cdot g'(x)$$
ou, avec $u = g(x)$ : $\dfrac{dy}{dx} = \dfrac{dy}{du} \cdot \dfrac{du}{dx}$.
:::

La slide l'écrit en un point $x_0$ : $g$ doit être dérivable en $x_0$, et $f$ dérivable en $g(x_0)$, la valeur qui **entre** dans $f$. Exemple avec $(x^2+1)^5$ en $x_0 = 1$ : $g(1) = 2$ et $g'(1) = 2$. L'extérieur $u^5$ a pour dérivée $5u^4$, soit 80 en $u = 2$. La dérivée vaut donc $80 \times 2 = 160$.

:::intuition Les vitesses se multiplient
Si $u$ change 3 fois plus vite que $x$, et $y$ change 2 fois plus vite que $u$, alors $y$ change $2 \times 3 = 6$ fois plus vite que $x$.
:::

:::methode De l'extérieur vers l'intérieur
1. Demande-toi : quelle est la **dernière** opération que je ferais en calculant la valeur ? C'est la fonction extérieure.
2. Dérive l'extérieur en laissant l'intérieur tel quel.
3. Multiplie par la dérivée de l'intérieur.
4. Si l'intérieur est lui-même composé, recommence pour lui.
:::

:::exemple De plus en plus difficile
**a)** $(x^2+1)^5$ : extérieur « puissance 5 ». Dérivée $5(x^2+1)^4 \cdot 2x = 10x(x^2+1)^4$.

**b)** $\sqrt{3x+4}$ : dérivée $\dfrac{1}{2\sqrt{3x+4}} \cdot 3 = \dfrac{3}{2\sqrt{3x+4}}$.

**c)** $\dfrac{1}{(x^3+2)^2} = (x^3+2)^{-2}$ : dérivée $-2(x^3+2)^{-3} \cdot 3x^2 = \dfrac{-6x^2}{(x^3+2)^3}$.

**d)** $(1+\sqrt x)^4$ : dérivée $4(1+\sqrt x)^3 \cdot \dfrac{1}{2\sqrt x} = \dfrac{2(1+\sqrt x)^3}{\sqrt x}$.

**e)** Produit et composée ensemble, $x^2\sqrt{1+x^2}$ :
$$2x\sqrt{1+x^2} + x^2 \cdot \frac{2x}{2\sqrt{1+x^2}} = \frac{2x(1+x^2) + x^3}{\sqrt{1+x^2}} = \frac{3x^3 + 2x}{\sqrt{1+x^2}}$$
:::

:::piege Oublier la dérivée intérieure
Écrire $\big((3x+1)^4\big)' = 4(3x+1)^3$ est faux. Il manque le facteur 3 : la bonne réponse est $12(3x+1)^3$.
:::

:::eco Un coût qui change avec le temps
Le coût dépend de la production, $C(q) = 0{,}5q^2 + 20q$, et la production dépend du temps $t$ en mois, $q(t) = 10 + 2t$. Alors $\dfrac{dC}{dt} = C'(q) \cdot q'(t) = (q+20) \cdot 2$. Au mois $t = 5$, $q = 20$ et le coût augmente de $40 \times 2 = 80$ euros par mois.
:::

## 6.9 Les dérivées d'ordre supérieur
{{slides 16}}

$f'$ est elle-même une fonction. On peut la dériver.

:::def Dérivée seconde et dérivée n-ième
La **dérivée seconde** $f''(x)$, notée aussi $\dfrac{d^2 f(x)}{dx^2}$, est la dérivée de $f'(x)$. En continuant $n$ fois, on obtient la **dérivée $n$-ième** $f^{(n)}(x) = \dfrac{d^n f(x)}{dx^n}$.
:::

:::erratum La dérivée n-ième s'écrit avec des parenthèses
La slide 16 écrit $f^n(x)$ pour la dérivée $n$-ième. L'écriture correcte est $f^{(n)}(x)$. Sans parenthèses, $f^n(x)$ se lit en général « $f(x)$ à la puissance $n$ ». Pour $f(x) = x^3$ : $f^{(2)}(x) = 6x$, alors que $(f(x))^2 = x^6$.
:::

:::exemple Dériver plusieurs fois
$f(x) = x^4 - 2x^3$ :
- $f'(x) = 4x^3 - 6x^2$
- $f''(x) = 12x^2 - 12x$
- $f'''(x) = 24x - 12$
- $f^{(4)}(x) = 24$
- $f^{(5)}(x) = 0$
:::

### Ce que dit le signe de f''

:::formule Signe de f'' (sur un intervalle I)
- $f''(x) \geq 0$ sur $I$ $\iff$ $f'$ croissante sur $I$ : les pentes augmentent, $f$ est **convexe**.
- $f''(x) \leq 0$ sur $I$ $\iff$ $f'$ décroissante sur $I$ : les pentes diminuent, $f$ est **concave**.
:::

C'est la règle de 6.3 appliquée à $f'$. Les mots « convexe » et « concave » sont étudiés au chapitre 8. Retiens l'image : convexe, la courbe est en forme de bol ; concave, en forme de dôme.

```graph
{
  "x": [-3, 3], "y": [-5, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "0.5*x^2", "label": "convexe (f'' > 0)", "couleur": "bleu"},
    {"f": "-0.5*x^2", "label": "concave (f'' < 0)", "couleur": "rose"}
  ],
  "legende": "Sur la courbe bleue les pentes augmentent, sur la rose elles diminuent."
}
```

Pour $f(x) = x^4 - 2x^3$, on factorise $f''(x) = 12x(x-1)$. C'est négatif sur $]0, 1[$ : $f$ y est concave. C'est positif avant 0 et après 1 : $f$ est convexe sur chacun de ces deux intervalles.

:::eco Des rendements qui ralentissent
Une production $Q(L) = \sqrt{L}$, avec $L$ le nombre d'heures de travail, a $Q'(L) = \frac{1}{2\sqrt L} > 0$ et $Q''(L) = -\frac14 L^{-3/2} < 0$. Produire davantage reste possible, mais chaque heure ajoutée rapporte moins que la précédente.
:::

:::piege Croître et accélérer
$f' > 0$ dit que $f$ monte. $f'' < 0$ dit que la hausse ralentit. Les deux peuvent être vrais en même temps. « L'inflation baisse » veut dire que les prix montent encore, mais moins vite.
:::

## 6.10 La dérivée des fonctions exponentielles
{{slides 17-18}}

### La dérivée de eˣ

On applique la définition. La règle des puissances $e^{x+h} = e^x e^h$ permet de mettre $e^x$ en évidence :

$$f'(x) = \lim_{h\to 0} \frac{e^{x+h} - e^x}{h} = \lim_{h\to 0} e^x \cdot \frac{e^h - 1}{h}$$

$e^x$ ne dépend pas de $h$, et on a vu en 6.5 que $\frac{e^h - 1}{h} \to 1$. Donc $f'(x) = e^x$.

:::formule Dérivée de l'exponentielle
$$f(x) = e^x \Rightarrow f'(x) = e^x$$
$$y = e^{g(x)} \Rightarrow y' = e^{g(x)}\, g'(x)$$
:::

La pente de la courbe en un point est égale à sa hauteur. La deuxième formule est la règle de la composée avec $u = g(x)$ : $\frac{dy}{du} = e^u$ et $\frac{du}{dx} = g'(x)$.

```graph
{
  "x": [-2, 2], "y": [-1, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "exp(x)", "label": "y = eˣ", "couleur": "bleu"},
    {"f": "x+1", "label": "tangente en 0", "couleur": "rose"}
  ],
  "points": [{"x": 0, "y": 1}],
  "graduations": true,
  "legende": "En x = 0, la hauteur vaut 1 et la pente vaut 1 aussi."
}
```

:::exemple Avec l'exponentielle
**a)** $e^{-3x}$ : dérivée $-3e^{-3x}$.

**b)** $e^{x^2}$ : dérivée $2x\,e^{x^2}$.

**c)** $x e^x$ (produit) : $e^x + x e^x = (1+x)e^x$.

**d)** $\dfrac{e^x}{x}$ (quotient) : $\dfrac{e^x x - e^x}{x^2} = \dfrac{(x-1)e^x}{x^2}$.

**e)** $x^2 e^{-x}$ : $2x e^{-x} - x^2 e^{-x} = x(2-x)e^{-x}$. Comme $e^{-x} > 0$, la fonction monte sur $[0, 2]$ et descend ailleurs.
:::

:::piege eˣ n'obéit pas à la règle de la puissance
La dérivée de $e^x$ n'est pas $x e^{x-1}$. La variable est en exposant.
:::

### La dérivée de aˣ

Soit $a > 0$. La fonction $\ln$ (logarithme naturel) est la réciproque de l'exponentielle : $a = e^{\ln a}$. Donc $a^x = (e^{\ln a})^x = e^{(\ln a)x}$. C'est un $e^{g(x)}$ avec $g'(x) = \ln a$.

:::formule Dérivée de a puissance x
$$f(x) = a^x \Rightarrow f'(x) = a^x \ln a \qquad (a > 0)$$
:::

Exemples : $(2^x)' = 2^x \ln 2$. Avec une composée : $(3^{x^2})' = 3^{x^2} \ln 3 \cdot 2x$. Si $a > 1$, $\ln a > 0$ et la fonction croît. Si $0 < a < 1$, $\ln a < 0$ et elle décroît.

:::eco Un capital à intérêts composés
Un capital de 1 000 euros à $5\ \%$ par an vaut $K(t) = 1000 \times 1{,}05^t$ après $t$ années. Alors $K'(t) = K(t) \ln 1{,}05$. Au départ, $K'(0) \approx 48{,}79$ euros par an. Le taux relatif $K'/K = \ln 1{,}05 \approx 0{,}0488$ est constant : c'est la marque d'une croissance exponentielle. Pourquoi 48,79 et pas 50 ? C'est la vitesse au tout début. Le capital grossit pendant l'année, donc la vitesse augmente : au bout d'un an, le gain est bien de 50 euros.
:::

## 6.11 La dérivée des fonctions logarithmes
{{slides 19-20}}

### La dérivée de ln x

$\ln x$ existe seulement pour $x > 0$, et vérifie $e^{\ln x} = x$. On admet que $g(x) = \ln x$ est dérivable, puis on dérive les deux côtés de $e^{g(x)} = x$ :

$$e^{g(x)}\, g'(x) = 1 \;\Rightarrow\; g'(x) = \frac{1}{e^{g(x)}} = \frac1x$$

:::formule Dérivée du logarithme naturel
$$(\ln x)' = \frac1x \quad (x > 0)$$
$$\big(\ln h(x)\big)' = \frac{h'(x)}{h(x)} \quad (h(x) > 0)$$
:::

La slide en tire deux conclusions. $g'(x) = 1/x > 0$ : le logarithme est strictement croissant. $g''(x) = -1/x^2 < 0$ : il est concave, il monte de moins en moins vite.

```graph
{
  "x": [0, 6], "y": [-3, 3], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "ln(x)", "label": "y = ln x", "couleur": "bleu", "de": 0.05},
    {"f": "x-1", "label": "tangente en 1", "couleur": "rose", "de": 0, "a": 3.5}
  ],
  "points": [{"x": 1, "y": 0}],
  "graduations": true,
  "legende": "La pente 1/x est forte près de 0 puis s'aplatit."
}
```

:::exemple Avec le logarithme
**a)** $\ln(5x)$ : $\dfrac{5}{5x} = \dfrac1x$.

**b)** $\ln(x^2+1)$ : $\dfrac{2x}{x^2+1}$.

**c)** $x \ln x$ : $\ln x + x \cdot \dfrac1x = \ln x + 1$.

**d)** $(\ln x)^3$ : $\dfrac{3(\ln x)^2}{x}$.

**e)** $\dfrac{\ln x}{x}$ : $\dfrac{\frac1x \cdot x - \ln x}{x^2} = \dfrac{1 - \ln x}{x^2}$.
:::

### La dérivation logarithmique

Quand une expression mélange produits, quotients, racines et puissances, on prend d'abord le logarithme. Les règles du logarithme transforment les produits en sommes, les quotients en différences et les exposants en facteurs : $\ln(uv) = \ln u + \ln v$, $\ln(u/v) = \ln u - \ln v$, $\ln(u^r) = r \ln u$.

:::methode Dérivation logarithmique
Pour $y = f(x) > 0$ :
1. Prends $\ln$ des deux côtés.
2. Développe avec les règles du logarithme.
3. Dérive. À gauche, on obtient $\dfrac{y'}{y}$.
4. Multiplie par $y$, puis remplace $y$ par son expression.
:::

:::exemple Un exemple complet
$y = \dfrac{x^2 \sqrt{x+1}}{(x+3)^3}$ avec $x > 0$.

1. $\ln y = 2\ln x + \frac12 \ln(x+1) - 3\ln(x+3)$.
2. $\dfrac{y'}{y} = \dfrac2x + \dfrac{1}{2(x+1)} - \dfrac{3}{x+3}$.
3. $y' = \dfrac{x^2\sqrt{x+1}}{(x+3)^3}\left(\dfrac2x + \dfrac{1}{2(x+1)} - \dfrac{3}{x+3}\right)$.

En $x = 3$ : $y = \dfrac{18}{216} = \dfrac1{12}$, la parenthèse vaut $\dfrac{7}{24}$, donc $y'(3) = \dfrac{7}{288}$.
:::

:::exemple La dérivée de x puissance x
Ici la variable est à la fois en bas et en exposant. Ni la règle 4 ni celle de $a^x$ ne s'applique. Pour $x > 0$ :

$\ln y = x \ln x$, donc $\dfrac{y'}{y} = \ln x + 1$, donc $y' = x^x(\ln x + 1)$.

En $x = 2$ : $y' = 4(\ln 2 + 1) \approx 6{,}77$.
:::

:::eco Les taux de croissance s'additionnent
$f'/f$, le taux relatif de 6.4, est la dérivée de $\ln f$. Si le PIB nominal est $Y(t) = P(t)\,Q(t)$ (prix fois volume), alors $\ln Y = \ln P + \ln Q$, donc $\dfrac{Y'}{Y} = \dfrac{P'}{P} + \dfrac{Q'}{Q}$. Une inflation de $2\ \%$ et une croissance réelle de $1\ \%$ donnent une croissance nominale d'environ $3\ \%$.
:::

### Le logarithme en base a

$\log_a x$ est l'exposant qu'il faut donner à $a$ pour obtenir $x$, avec $a > 0$ et $a \neq 1$. On a $\log_a x = \dfrac{\ln x}{\ln a}$. Comme $1/\ln a$ est une constante, la règle 3 donne le résultat.

:::formule Dérivée du logarithme en base a
$$y = \log_a x \Rightarrow y' = \frac{1}{\ln a} \cdot \frac1x \qquad (x > 0,\; a > 0,\; a \neq 1)$$
:::

Exemple : pour $\log_{10} x$ en $x = 10$, la pente vaut $\dfrac{1}{10 \ln 10} \approx 0{,}0434$.

### La règle de la puissance, démontrée

Pour $x > 0$, on écrit $x^a = e^{a \ln x}$ et on dérive avec la règle de $e^{g(x)}$, où $g'(x) = \frac ax$ :
$$(x^a)' = e^{a \ln x} \cdot \frac{a}{x} = x^a \cdot \frac{a}{x} = a x^{a-1}$$

### Toutes les dérivées du chapitre

| Fonction | Dérivée |
|---|---|
| $A$ | $0$ |
| $x^a$ | $a x^{a-1}$ |
| $A f(x)$ | $A f'(x)$ |
| $f \pm g$ | $f' \pm g'$ |
| $f g$ | $f'g + fg'$ |
| $f/g$ | $(f'g - fg')/g^2$ |
| $f(g(x))$ | $f'(g(x))\,g'(x)$ |
| $e^{g(x)}$ | $e^{g(x)} g'(x)$ |
| $a^x$ | $a^x \ln a$ |
| $\ln h(x)$ | $h'(x)/h(x)$ |
| $\log_a x$ | $1/(x \ln a)$ |

## À retenir

- $f'(a)$ est la pente de la tangente en $(a, f(a))$, limite des pentes des sécantes.
- La tangente a pour équation $y = f(a) + f'(a)(x-a)$.
- Sur un intervalle, le signe de $f'$ donne les variations de $f$.
- Taux moyen : quotient sur un intervalle. Taux instantané : $f'(a)$. Taux relatif : $f'(a)/f(a)$. Coût marginal : $C'(q)$.
- Une forme $0/0$ se traite en factorisant (ou avec le conjugué), puis en simplifiant.
- Produit : $f'g + fg'$. Quotient : $(f'g - fg')/g^2$. Composée : $f'(g(x))\,g'(x)$.
- $(e^x)' = e^x$, $(a^x)' = a^x \ln a$, $(\ln x)' = 1/x$.
- $f'' \geq 0$ : convexe. $f'' \leq 0$ : concave.
- Pour les produits compliqués et pour $x^x$ : dérivation logarithmique.

Tu dois savoir faire :

- calculer une dérivée par la définition ;
- lire une pente et écrire l'équation d'une tangente ;
- choisir et enchaîner les règles de dérivation ;
- dresser le tableau de signes de $f'$ ;
- calculer une limite, y compris une forme $0/0$ ;
- interpréter une dérivée en économie.
