## 9.1 Valeurs extrêmes
{{slides 2-6}}

Optimiser, c'est chercher la meilleure valeur possible : le profit le plus haut, le coût le plus bas. Ce chapitre te donne les outils pour trouver ces valeurs et pour **prouver** que tu les as trouvées.

### Maximum et minimum

:::def Maximum, minimum, extremum
Soit $f$ une fonction de domaine $D_f$ (l'ensemble des $x$ pour lesquels $f(x)$ existe).

- $f$ atteint un **maximum** en $c \in D_f$ si $f(x) \le f(c)$ pour tout $x \in D_f$. La valeur du maximum est $f(c)$.
- $f$ atteint un **minimum** en $d \in D_f$ si $f(x) \ge f(d)$ pour tout $x \in D_f$. La valeur du minimum est $f(d)$.
- Le maximum est **strict** si $f(x) < f(c)$ pour tout $x \ne c$. Le minimum est strict si $f(x) > f(d)$ pour tout $x \ne d$.
- **Extremum** veut dire « maximum ou minimum » (au pluriel : extrema).
:::

Distingue toujours deux choses :

- le **point** $c$ : c'est l'abscisse, l'endroit où cela se produit (« quelle quantité produire ? ») ;
- la **valeur** $f(c)$ : c'est l'ordonnée, le résultat obtenu (« quel profit cela donne ? »).

:::exemple Point et valeur
Prends $f(x) = -x^2 + 6x - 5$. On peut l'écrire $f(x) = 4 - (x-3)^2$. Un carré n'est jamais négatif, donc $f(x) \le 4$ pour tout $x$, avec égalité seulement si $x = 3$.

Le **point** de maximum est $c = 3$. La **valeur** maximale est $f(3) = 4$. Le maximum est strict.

Cette fonction n'a pas de minimum : $f(x)$ descend aussi bas qu'on veut quand $x$ devient très grand.
:::

:::erratum Définition du maximum strict (slide 2)
La slide dit de remplacer, dans les définitions, les inégalités faibles par des strictes, sans rien changer d'autre. Prise à la lettre, la condition $f(x) < f(c)$ pour tout $x \in D_f$ est impossible : en $x = c$ elle donnerait $f(c) < f(c)$. La définition juste est $f(x) < f(c)$ pour tout $x \in D_f$ **avec $x \ne c$** (et de même pour le minimum strict).
:::

La slide 3 montre une idée utile : retourner la courbe par rapport à l'axe des $x$ (passer de $f$ à $-f$) change les sommets en creux. Donc $f$ a un maximum en $c$ exactement quand $-f$ a un minimum en $c$. La valeur change de signe. Avec l'exemple : $-f(x) = x^2 - 6x + 5$ a un minimum en $3$, de valeur $-4$. Il suffit donc de savoir maximiser pour savoir aussi minimiser.

```graph
{
  "x": [0, 6], "y": [-6, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "4-(x-3)^2", "label": "f", "couleur": "bleu"},
    {"f": "(x-3)^2-4", "label": "-f", "couleur": "rose"}
  ],
  "points": [{"x": 3, "y": 4, "label": "max"}, {"x": 3, "y": -4, "label": "min"}],
  "segments": [{"de": [3, -4], "a": [3, 4], "pointille": true, "couleur": "gris"}],
  "legende": "En c = 3, f atteint son maximum et -f son minimum."
}
```

### Points stationnaires et point intérieur

:::def Point stationnaire, point intérieur
- Un **point stationnaire** (la slide dit aussi critique) de $f$ est un point $c$ où $f'(c) = 0$. La tangente à la courbe y est horizontale.
- $c$ est **intérieur** à un intervalle $I$ si $c$ n'est pas une extrémité de $I$. Dans $[0, 5]$, le point $2$ est intérieur ; les points $0$ et $5$ ne le sont pas.
:::

Certains manuels appellent aussi « critiques » les points où $f'$ n'existe pas. Dans ce cours, critique veut dire stationnaire.

### La condition nécessaire du premier ordre

:::formule Condition nécessaire du premier ordre
Si $f$ est dérivable sur un intervalle $I$, si $c$ est **intérieur** à $I$ et si $f(c)$ est un extremum de $f$ sur $I$, alors
$$f'(c) = 0.$$
Elle est nécessaire, mais pas suffisante.
:::

« Premier ordre » veut dire qu'on n'utilise que la dérivée première.

**Pourquoi c'est vrai.** Suppose que $f'(c) > 0$. La dérivée est la limite de $\frac{f(x)-f(c)}{x-c}$ : tout près de $c$, ce quotient est donc positif aussi, et $f(x)-f(c)$ a le même signe que $x-c$. Comme $c$ est intérieur, tu peux aller un peu à droite et un peu à gauche. Un peu à droite, $f(x) > f(c)$ : donc $f(c)$ n'est pas un maximum. Un peu à gauche, $f(x) < f(c)$ : donc $f(c)$ n'est pas un minimum. Le cas $f'(c) < 0$ est pareil, dans l'autre sens. Pour un extremum intérieur, il ne reste que $f'(c) = 0$.

:::piege La condition ne suffit pas
$f(x) = x^3$ a pour dérivée $f'(x) = 3x^2$, donc $f'(0) = 0$. Pourtant $0$ n'est ni un maximum ni un minimum : $f(-1) = -1 < f(0) = 0 < f(1) = 1$. La courbe s'aplatit un instant puis continue à monter. C'est un **point d'inflexion** (la courbure change de sens) à tangente horizontale.
:::

:::intuition Une liste de suspects
Résoudre $f'(x) = 0$ te donne des **candidats**, pas des réponses. C'est une liste de suspects. Il faut ensuite une preuve pour chacun.
:::

### Les trois figures de la slide 5

**Figure 1 : deux points stationnaires.** En $d$, la courbe a un creux. En $c$, elle a un sommet. Les deux tangentes sont horizontales.

```graph
{
  "x": [0, 4], "y": [0, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "-x^3+6*x^2-9*x+5", "couleur": "bleu", "de": 0.2, "a": 3.6}],
  "points": [{"x": 1, "y": 1, "label": "d"}, {"x": 3, "y": 5, "label": "c"}],
  "segments": [
    {"de": [0.5, 1], "a": [1.5, 1], "couleur": "gris"},
    {"de": [2.5, 5], "a": [3.5, 5], "couleur": "gris"}
  ],
  "graduations": false,
  "legende": "Extrema intérieurs : la tangente est horizontale en d (minimum) et en c (maximum)."
}
```

**Figure 2 : pas de point stationnaire.** Le minimum est en $d$, sur une pointe. La dérivée n'existe pas à cet endroit. Résoudre $f'(x) = 0$ ne le trouverait jamais.

```graph
{
  "x": [0, 5], "y": [0, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "3.5-0.5*(x-1)-(x-1)^2", "couleur": "bleu", "de": 1, "a": 2},
    {"f": "2+2.5*sqrt(max(x-2,0))", "couleur": "bleu", "de": 2, "a": 4}
  ],
  "points": [{"x": 2, "y": 2, "label": "d"}],
  "graduations": false,
  "legende": "Le minimum est sur une pointe, où f n'est pas dérivable."
}
```

**Figure 3 : aucun extremum à l'intérieur.** Il y a trois points stationnaires (un sommet, un creux, un palier). Pourtant la courbe descend plus bas en $a$ et monte plus haut en $b$. Les extrema sont aux bords.

```graph
{
  "x": [0, 4.2], "y": [4.4, 6.8], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "x^5/5-9*x^4/4+29*x^3/3-39*x^2/2+18*x", "couleur": "bleu", "de": 0.4, "a": 3.8}],
  "points": [
    {"x": 0.4, "y": 4.643, "label": "en a"}, {"x": 1, "y": 6.117, "label": "x0"},
    {"x": 2, "y": 5.733, "label": "x1"}, {"x": 3, "y": 5.85, "label": "x2"}, {"x": 3.8, "y": 6.564, "label": "en b"}
  ],
  "graduations": false,
  "legende": "Trois points stationnaires, mais le minimum est en a et le maximum en b."
}
```

### Les trois limites de la condition (slide 6)

**1. Elle ne dit rien aux bords.** Sur $[0, 4]$, la fonction $f(x) = 2x + 1$ a son minimum $f(0) = 1$ et son maximum $f(4) = 9$. Pourtant $f'(x) = 2$ partout : jamais zéro. Au bord, on ne peut aller que d'un côté, donc l'argument précédent ne marche plus.

**2. Elle n'est pas suffisante.** Un point stationnaire peut être un maximum local, un minimum local ou un point d'inflexion ($x^3$).

**3. Elle ignore les points non dérivables.** Sur $[0, 5]$, $f(x) = |x - 2|$ a son minimum $0$ en $x = 2$, où la dérivée n'existe pas (pente $-1$ à gauche, $+1$ à droite). Son maximum est $f(5) = 3$, au bord.

:::piege Ne regarder que $f'(x) = 0$
Trois sortes de points peuvent porter un extremum : les points stationnaires, les points sans dérivée et les bords. Si tu n'en regardes qu'une, tu peux rater la réponse.
:::

## 9.2 Des tests simples pour les valeurs extrêmes
{{slides 7-8}}

Tu as des candidats. Voici deux façons rapides de conclure.

### Le test de la dérivée première

:::formule Test de la dérivée première (extremum sur tout l'intervalle)
$f$ dérivable sur un intervalle $I$ contenant $c$.

- Si $f'(x) \ge 0$ pour $x \le c$ et $f'(x) \le 0$ pour $x \ge c$ : $f$ a un **maximum** en $c$ sur $I$.
- Si $f'(x) \le 0$ pour $x \le c$ et $f'(x) \ge 0$ pour $x \ge c$ : $f$ a un **minimum** en $c$ sur $I$.
:::

**Pourquoi.** $f' \ge 0$ veut dire que $f$ monte (ou reste plate). $f' \le 0$ veut dire qu'elle descend. Si tu montes jusqu'en $c$ puis que tu redescends, $c$ est le point le plus haut de tout le trajet.

On résume les signes dans un **tableau de variations** : une ligne pour $x$, une pour le signe de $f'$, une pour le sens de $f$.

:::exemple Tableau de variations de $f(x) = x e^{-x}$
Avec la règle du produit : $f'(x) = e^{-x} - x e^{-x} = (1 - x)e^{-x}$. Comme $e^{-x} > 0$ toujours, le signe de $f'$ est celui de $1 - x$.

| $x$ | $x < 1$ | $x = 1$ | $x > 1$ |
|---|---|---|---|
| $f'(x)$ | $+$ | $0$ | $-$ |
| $f(x)$ | croît | $e^{-1} \approx 0{,}368$ | décroît |

$f$ a donc un maximum sur $\mathbb{R}$ en $c = 1$, de valeur $1/e \approx 0{,}368$.
:::

:::methode Faire un tableau de variations
1. Calcule $f'(x)$ et **factorise**.
2. Cherche où $f'(x)$ s'annule ou n'existe pas.
3. Étudie le signe de $f'$ dans chaque intervalle (teste un point si tu hésites).
4. Traduis : $+$ donne « croît », $-$ donne « décroît ».
5. Calcule la valeur de $f$ aux points importants.
:::

### Concavité, convexité et extremum global

Rappel : $f$ est **concave** si elle est courbée vers le bas (forme de dôme), ce qui revient à $f''(x) \le 0$ quand $f$ est deux fois dérivable. Elle est **convexe** si elle est courbée vers le haut (forme de cuvette), soit $f''(x) \ge 0$. $f''$ est la dérivée seconde, c'est-à-dire la dérivée de $f'$.

:::formule Concavité, convexité et extremum global
Soit $c$ un point stationnaire **intérieur** à l'intervalle $I$.

- Si $f$ est concave sur $I$ ($f'' \le 0$), $f$ a un **maximum** sur $I$ en $c$.
- Si $f$ est convexe sur $I$ ($f'' \ge 0$), $f$ a un **minimum** sur $I$ en $c$.
:::

**Pourquoi.** Une fonction concave reste sous toutes ses tangentes. En $c$, la tangente est horizontale, à la hauteur $f(c)$. Toute la courbe est donc en dessous : $f(x) \le f(c)$ pour tout $x$ de $I$, la définition du maximum. Pour une fonction convexe, la courbe est au-dessus.

:::erratum « en x se produit un minimum » (slide 7)
Dans le point 2 du théorème sur la convexité, la slide écrit « alors en $x$ se produit un minimum ». Il faut lire « alors en $c$ se produit un minimum » : $c$ est le point stationnaire dont on parle.
:::

:::exemple Une cuvette
$g(x) = 2x^2 - 12x + 25$. On a $g'(x) = 4x - 12 = 0$ pour $x = 3$, et $g''(x) = 4 > 0$. $g$ est convexe sur $\mathbb{R}$, donc $g(3) = 18 - 36 + 25 = 7$ est le minimum global.
:::

:::piege La concavité doit valoir sur tout l'intervalle
$f''(c) < 0$ au seul point $c$ ne donne qu'un maximum **local** (voir 9.6). Pour un maximum global, il faut $f''(x) \le 0$ pour **tout** $x$ de $I$.
:::

### Unicité quand la concavité est stricte

« Strictement concave » veut dire que la courbe est bombée partout, sans morceau de droite. En pratique, il suffit que $f''(x) < 0$ sur tout l'intervalle (et $f''(x) > 0$ pour strictement convexe).

:::formule Unicité de l'extremum
- Si $f$ est **strictement concave** sur $I$, elle atteint son maximum en **un point au plus**.
- Si $f$ est **strictement convexe** sur $I$, elle atteint son minimum en **un point au plus**.
:::

**Pourquoi.** Imagine deux points différents $c_1$ et $c_2$ qui donnent tous les deux la valeur maximale $M$. Une fonction strictement concave est strictement au-dessus de la corde qui relie deux points de sa courbe. Ici la corde est horizontale, à hauteur $M$. Au milieu, $f$ dépasserait $M$ : impossible.

Sans le mot « strictement », ce n'est plus vrai : la fonction constante $f(x) = 5$ est concave et atteint son maximum partout. Attention aussi : « au plus un » ne veut pas dire « au moins un ». $e^x$ est strictement convexe sur $\mathbb{R}$ et n'a aucun minimum.

:::intuition Pourquoi on aime la concavité en économie
Un profit concave a une seule colline. Dès que tu trouves un endroit plat à l'intérieur, tu es au sommet. Pas besoin de comparer avec autre chose.
:::

## 9.4 Le théorème des bornes atteintes
{{slides 9-13}}

Les slides passent de la section 9.2 à la section 9.4 : la section 9.3 n'y figure pas.

Avant de chercher un maximum, il faut savoir s'il existe. Ce théorème le garantit.

:::formule Théorème des bornes atteintes
Si $f$ est **continue** sur un intervalle **fermé** et **borné** $[a, b]$, alors $f$ y atteint un minimum et un maximum : il existe $d$ et $c$ dans $[a, b]$ tels que, pour tout $x \in [a, b]$,
$$f(d) \le f(x) \le f(c).$$
:::

Les trois conditions, avec des mots simples :

- **continue** : la courbe se trace sans lever le crayon ;
- **fermé** : les extrémités $a$ et $b$ font partie de l'intervalle ;
- **borné** : l'intervalle ne part pas vers l'infini.

**Pourquoi c'est vrai (idée).** Tu traces une courbe d'un seul trait, d'un point de départ à un point d'arrivée qui existent tous les deux. Sur ce trajet fini, il y a forcément un endroit le plus haut et un endroit le plus bas. La démonstration complète n'est pas demandée.

### Un contre-exemple pour chaque condition

**Intervalle non fermé.** $f(x) = 1/x$ sur $]0, 3]$. On a $f(0{,}01) = 100$, $f(0{,}001) = 1000$ : aucun maximum. Le minimum existe, $f(3) = 1/3$.

```graph
{
  "x": [0, 3.5], "y": [0, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "1/x", "label": "y = 1/x", "couleur": "bleu", "de": 0.17, "a": 3}],
  "points": [{"x": 3, "y": 0.333, "label": "min"}],
  "legende": "Domaine non fermé en 0 : la courbe monte sans limite, pas de maximum."
}
```

**Intervalle non borné.** $f(x) = x/(x+1)$ sur $[0, +\infty[$. La fonction croît et s'approche de $1$ : $f(9) = 0{,}9$ et $f(99) = 0{,}99$. Mais elle n'atteint jamais $1$. Aucun maximum. Le minimum est $f(0) = 0$.

```graph
{
  "x": [0, 12], "y": [0, 1.3], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x/(x+1)", "label": "y = x/(x+1)", "couleur": "bleu", "de": 0},
    {"f": "1", "couleur": "gris", "pointille": true}
  ],
  "points": [{"x": 0, "y": 0, "label": "min"}],
  "legende": "Domaine non borné : la courbe s'approche de 1 sans l'atteindre."
}
```

**Fonction discontinue.** Sur $[0, 1]$, prends $f(x) = x$ si $x < 1$, et $f(1) = 0$. On a $f(0{,}9) = 0{,}9$, $f(0{,}999) = 0{,}999$, mais la valeur $1$ n'est jamais atteinte. Aucun maximum.

```graph
{
  "x": [-0.2, 1.4], "y": [-0.2, 1.3], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "x", "couleur": "bleu", "de": 0, "a": 1}],
  "points": [{"x": 0, "y": 0}, {"x": 1, "y": 1, "ouvert": true}, {"x": 1, "y": 0, "label": "f(1) = 0"}],
  "legende": "Le saut en x = 1 fait disparaître le point le plus haut."
}
```

:::piege Le théorème ne marche que dans un sens
Si les conditions sont remplies, les extrema existent. Si une condition manque, on ne sait rien : les extrema peuvent exister quand même. $f(x) = x^2$ sur $]-1, 2]$ n'est pas définie sur un fermé, mais elle a un minimum ($0$) et un maximum ($4$).
:::

### La recherche des extrema

:::formule Les trois familles de candidats
Un extremum de $f$ sur un intervalle $I$ ne peut se trouver que :
1. aux points intérieurs où $f'(x) = 0$ ;
2. aux points intérieurs où $f'(x)$ n'existe pas ;
3. aux extrémités de $I$ qui appartiennent à $I$.
:::

**Pourquoi il n'y en a pas d'autres.** Un point hors de ces trois familles est intérieur, avec une dérivée qui existe et n'est pas nulle. La condition du premier ordre dit que ce n'est pas un extremum. Sur $[a, b]$, le maximum existe et il est dans la liste : c'est donc la plus grande valeur de la liste.

:::methode Extrema d'une fonction continue sur $[a, b]$
1. Vérifie que $f$ est continue sur $[a, b]$ : les extrema existent.
2. Calcule $f'(x)$ et résous $f'(x) = 0$. Garde seulement les solutions dans $]a, b[$.
3. Ajoute les points de $]a, b[$ sans dérivée.
4. Ajoute $a$ et $b$.
5. Calcule $f$ (pas $f'$) en chaque candidat.
6. La plus grande valeur est le maximum, la plus petite est le minimum.
:::

:::exemple Recherche complète
Cherche les extrema de $f(x) = x^3 - 3x^2 - 9x + 5$ sur $[-2, 6]$.

**Existence.** $f$ est un polynôme, donc continue, et $[-2, 6]$ est fermé borné.

**Points stationnaires.** $f'(x) = 3x^2 - 6x - 9 = 3(x-3)(x+1)$. Elle s'annule en $-1$ et en $3$, tous deux intérieurs.

**Valeurs.**

| candidat | $-2$ | $-1$ | $3$ | $6$ |
|---|---|---|---|---|
| nature | bord | stationnaire | stationnaire | bord |
| $f(x)$ | $3$ | $10$ | $-22$ | $59$ |

**Conclusion.** Maximum $59$ en $x = 6$ (un bord). Minimum $-22$ en $x = 3$.

Le point $-1$ est un sommet local (valeur $10$), mais il est loin du maximum.
:::

```graph
{
  "x": [-3, 7], "y": [-30, 70], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "x^3-3*x^2-9*x+5", "couleur": "bleu", "de": -2, "a": 6}],
  "points": [
    {"x": -2, "y": 3}, {"x": -1, "y": 10, "label": "(-1 ; 10)"},
    {"x": 3, "y": -22, "label": "min"}, {"x": 6, "y": 59, "label": "max"}
  ],
  "legende": "Le maximum global est au bord, pas au sommet local."
}
```

### Le théorème des accroissements finis

:::formule Théorème des accroissements finis
Si $f$ est continue sur $[a, b]$ et dérivable sur $]a, b[$, il existe au moins un point $x^* \in \, ]a, b[$ tel que
$$f'(x^*) = \frac{f(b) - f(a)}{b - a}.$$
:::

Le membre de droite est la pente de la **corde** (la droite qui joint les points $A = (a, f(a))$ et $B = (b, f(b))$). Le membre de gauche est la pente de la tangente en $x^*$. Le théorème dit : quelque part entre $a$ et $b$, la tangente est parallèle à la corde.

:::intuition Le radar tronçon
Tu fais $100$ km en une heure. Ta vitesse moyenne est de $100$ km/h. À au moins un instant, ton compteur affichait exactement $100$. La vitesse moyenne est la pente de la corde, le compteur est la dérivée.
:::

**Pourquoi c'est vrai.** Regarde l'écart vertical entre la courbe et la corde. Il vaut zéro en $a$ et en $b$. D'après le théorème des bornes atteintes, il a un maximum et un minimum. S'il n'est pas nul partout, l'un des deux est à l'intérieur. Là, sa dérivée est nulle : la pente de la courbe égale la pente de la corde.

:::exemple Trouver $x^*$
$f(x) = x^2$ sur $[1, 4]$. La pente de la corde vaut $\frac{16 - 1}{4 - 1} = 5$. On résout $f'(x^*) = 2x^* = 5$ : $x^* = 2{,}5$, qui est bien dans $]1, 4[$.

Il peut y avoir plusieurs $x^*$. Pour $x^3$ sur $[-2, 2]$, la corde a pour pente $\frac{8-(-8)}{4} = 4$, et $3x^2 = 4$ donne $x^* = \pm\frac{2}{\sqrt3} \approx \pm 1{,}155$ : les deux conviennent.
:::

```graph
{
  "x": [0, 5], "y": [-4, 18], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^2", "label": "y = x²", "couleur": "bleu", "de": 1, "a": 4},
    {"f": "5*x-4", "label": "corde AB", "couleur": "gris", "de": 1, "a": 4, "pointille": true},
    {"f": "5*x-6.25", "label": "tangente", "couleur": "rose", "de": 1.3, "a": 3.8}
  ],
  "points": [{"x": 1, "y": 1, "label": "A"}, {"x": 4, "y": 16, "label": "B"}, {"x": 2.5, "y": 6.25, "label": "x* = 2,5"}],
  "legende": "La tangente en x* est parallèle à la corde AB."
}
```

À quoi ça sert ? C'est lui qui justifie « $f' \ge 0$ donc $f$ croît ». Pour $x_1 < x_2$, on a $f(x_2) - f(x_1) = f'(x^*)(x_2 - x_1)$. Si la dérivée est positive, le membre de droite l'est aussi.

:::piege La dérivabilité est indispensable
$f(x) = |x|$ sur $[-1, 1]$ a une corde de pente $0$. Mais $f'$ vaut seulement $-1$ ou $+1$ (et n'existe pas en $0$). Aucun $x^*$ ne convient.
:::

## 9.5 D'autres exemples économiques
{{slides 14}}

Une firme produit un seul bien, en quantité $Q$. Sa capacité limite la production : $Q \in [0, \bar{Q}]$, où $\bar{Q}$ est la quantité maximale possible. Le profit, noté $\pi$ (ici ce n'est pas le nombre 3,14), vaut la recette moins le coût :

$$\pi(Q) = R(Q) - C(Q).$$

Le maximum peut être en $Q = 0$ (ne rien produire), en $Q = \bar{Q}$ (tourner à pleine capacité), ou en un $Q^*$ intérieur avec $\pi'(Q^*) = 0$. Comme $\pi' = R' - C'$, cela donne la règle la plus célèbre de la microéconomie.

:::formule Maximisation du profit
En un optimum intérieur $Q^* \in \, ]0, \bar{Q}[$ :
$$R'(Q^*) = C'(Q^*)$$
(recette marginale = coût marginal). Au bord : $Q = 0$ est optimal si $\pi' \le 0$ partout ; $Q = \bar{Q}$ est optimal si $\pi' \ge 0$ partout.
:::

:::eco Lire la condition à la marge
$R'(Q)$ est à peu près ce que rapporte une unité de plus. $C'(Q)$ est à peu près ce qu'elle coûte.

- Si $R'(Q) > C'(Q)$, produire un peu plus augmente le profit.
- Si $R'(Q) < C'(Q)$, produire un peu moins augmente le profit.
- On ne peut plus rien gagner quand les deux sont égaux.
:::

:::piege $R' = C'$ est seulement nécessaire
L'égalité peut aussi désigner un **minimum** du profit. Vérifie toujours le signe de $\pi'$ ou de $\pi''$, et compare avec les bords.
:::

:::exemple Deux solutions de $R' = C'$, une seule bonne
$R(Q) = 13Q$, $C(Q) = \frac{Q^3}{3} - 4Q^2 + 20Q + 5$, $Q \in [0, 10]$.

$R' = C'$ s'écrit $13 = Q^2 - 8Q + 20$, soit $(Q-1)(Q-7) = 0$. On compare les candidats avec $\pi(Q) = -\frac{Q^3}{3} + 4Q^2 - 7Q - 5$ :

| $Q$ | $0$ | $1$ | $7$ | $10$ |
|---|---|---|---|---|
| $\pi(Q)$ | $-5$ | $-8{,}33$ | $27{,}67$ | $-8{,}33$ |

Le maximum est en $Q^* = 7$. En $Q = 1$, c'est un creux : $\pi''(Q) = -2Q + 8$ et $\pi''(1) = 6 > 0$.
:::

### Concurrence parfaite

En concurrence parfaite, la firme est trop petite pour influencer le prix. Elle vend tout au prix $P$ du marché : $R(Q) = PQ$ et $R'(Q) = P$. La condition devient **prix = coût marginal** : $P = C'(Q^*)$.

:::exemple Concurrence parfaite
$P = 20$, $C(Q) = Q^2 + 4Q + 10$, $Q \in [0, 15]$.

$\pi(Q) = 20Q - Q^2 - 4Q - 10 = -Q^2 + 16Q - 10$.

$\pi'(Q) = -2Q + 16 = 0$ donne $Q^* = 8$. Comme $\pi'' = -2 < 0$, le profit est strictement concave : c'est l'unique maximum. $\pi(8) = 54$.

Contrôle aux bords : $\pi(0) = -10$ et $\pi(15) = 5$.

**À la marge** : en $Q = 5$, $R' = 20$ et $C' = 14$. Une unité de plus rapporte environ $6$ (exactement $\pi(6) - \pi(5) = 50 - 45 = 5$). Il faut continuer à augmenter.
:::

:::exemple Deux solutions au bord
Avec les mêmes coûts :

- si la capacité n'est que $\bar{Q} = 6$, alors $\pi'(Q) = 16 - 2Q > 0$ sur $[0, 6]$ : on produit $6$, avec $\pi(6) = 50$ ;
- si le prix tombe à $P = 3$, alors $\pi'(Q) = -2Q - 1 < 0$ : on ne produit rien, avec $\pi(0) = -10$.

Dans les deux cas, $R' \ne C'$ à l'optimum.
:::

### Monopole avec demande linéaire

Un monopole est seul sur le marché. S'il produit plus, il doit baisser son prix. La demande inverse est $P = a - bQ$, avec $a > 0$ (prix maximal) et $b > 0$ (baisse du prix par unité). Alors $R(Q) = (a - bQ)Q = aQ - bQ^2$ et $R'(Q) = a - 2bQ$. La recette marginale baisse **deux fois plus vite** que le prix.

Avec un coût $C(Q) = kQ + F$, on a $C' = k$. La condition $R' = C'$ s'écrit $a - 2bQ = k$, d'où $Q^* = \frac{a-k}{2b}$. On remplace dans la demande : $P^* = a - \frac{a-k}{2} = \frac{a+k}{2}$. Comme $\pi'' = -2b < 0$, c'est bien le maximum.

:::formule Monopole à coût marginal constant
Si $P = a - bQ$ et $C(Q) = kQ + F$ (avec $k < a$, $F$ coût fixe), et sans contrainte de capacité active :
$$Q^* = \frac{a - k}{2b}, \qquad P^* = \frac{a + k}{2}.$$
:::

:::exemple Monopole
$P = 100 - 2Q$, $C(Q) = 20Q + 300$, $Q \in [0, 50]$.

$\pi(Q) = -2Q^2 + 80Q - 300$, donc $\pi'(Q) = 80 - 4Q = 0$ pour $Q^* = 20$. $\pi'' = -4 < 0$ : maximum. Le prix est $P^* = 100 - 40 = 60$ et le profit $\pi(20) = 500$.

Vérification : $R'(20) = 100 - 80 = 20 = C'(20)$. Le prix ($60$) est supérieur au coût marginal ($20$) : c'est le pouvoir de monopole.
:::

```graph
{
  "x": [0, 50], "y": [0, 110], "xlabel": "Q", "ylabel": "euros",
  "courbes": [
    {"f": "100-2*x", "label": "prix (demande)", "couleur": "bleu", "de": 0, "a": 50},
    {"f": "100-4*x", "label": "recette marginale", "couleur": "rose", "de": 0, "a": 25},
    {"f": "20", "label": "coût marginal", "couleur": "vert"}
  ],
  "points": [{"x": 20, "y": 20, "label": "R' = C'"}, {"x": 20, "y": 60, "label": "P* = 60"}],
  "segments": [{"de": [20, 0], "a": [20, 60], "pointille": true, "couleur": "gris"}],
  "legende": "On lit Q* au croisement de R' et C', puis le prix sur la demande."
}
```

### Coût moyen minimum

Le **coût moyen** est le coût par unité : $CM(Q) = C(Q)/Q$, pour $Q > 0$. Avec la règle du quotient :

$$CM'(Q) = \frac{C'(Q)\,Q - C(Q)}{Q^2} = \frac{C'(Q) - CM(Q)}{Q}.$$

Comme $Q > 0$, $CM' = 0$ exactement quand $C'(Q) = CM(Q)$.

:::formule Coût moyen minimum
Au minimum intérieur du coût moyen, **coût marginal = coût moyen** :
$$C'(Q^*) = \frac{C(Q^*)}{Q^*}.$$
:::

:::intuition Comme ta moyenne
Si ta prochaine note est sous ta moyenne, la moyenne baisse. Si elle est au-dessus, la moyenne monte. Ici la « prochaine note » est le coût marginal.
:::

:::exemple Coût moyen
$C(Q) = 2Q^2 + 8Q + 50$, donc $CM(Q) = 2Q + 8 + 50/Q$. $CM'(Q) = 2 - 50/Q^2 = 0$ donne $Q = 5$ (on rejette $-5$). $CM''(Q) = 100/Q^3 > 0$ : la fonction est convexe, c'est le minimum. $CM(5) = 28$ et $C'(5) = 4 \times 5 + 8 = 28$.
:::

## 9.6 Les extrema locaux
{{slides 15-20}}

Jusqu'ici, on comparait $f(c)$ avec **toutes** les valeurs de $f$ (extremum **global**). On compare maintenant seulement avec les voisins.

:::def Extremum local
- $f$ a un **maximum local** en $c$ s'il existe un intervalle $]a, b[$ autour de $c$ tel que $f(x) \le f(c)$ pour tout $x$ de $]a, b[$ qui appartient au domaine.
- $f$ a un **minimum local** en $c$ si, de même, $f(x) \ge f(c)$ sur un tel voisinage.
- L'extremum local est **strict** si, sur ce voisinage, $f(x) \ne f(c)$ pour tout $x \ne c$.
:::

:::intuition Sommet et plus haut sommet
Un maximum local est le sommet d'une colline. Le maximum global est le plus haut point de toute la carte. Un creux local peut même être plus haut qu'un sommet local ailleurs.
:::

La figure de la slide 16 le montre. Les maxima locaux sont en $c_1$, $c_2$ et $b$. Les minima locaux sont en $a$, $d_1$ et $d_2$. Les bords $a$ et $b$ comptent, car la définition ne regarde que les points du domaine. Le maximum global est en $b$ et le minimum global en $d_1$. Le minimum local $Q_2$ (en $d_2$) est plus haut que le maximum local $P_1$ (en $c_1$).

```graph
{
  "x": [-0.3, 8.6], "y": [0, 7.5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "3-(x-1)^2", "couleur": "bleu", "de": 0, "a": 1},
    {"f": "3-1.5*(3*((x-1)/2)^2-2*((x-1)/2)^3)", "couleur": "bleu", "de": 1, "a": 3},
    {"f": "1.5+3.5*(3*((x-3)/2.5)^2-2*((x-3)/2.5)^3)", "couleur": "bleu", "de": 3, "a": 5.5},
    {"f": "5-(3*(x-5.5)^2-2*(x-5.5)^3)", "couleur": "bleu", "de": 5.5, "a": 6.5},
    {"f": "4+2.5*((x-6.5)/1.5)^2", "couleur": "bleu", "de": 6.5, "a": 8}
  ],
  "points": [
    {"x": 0, "y": 2, "label": "a"}, {"x": 1, "y": 3, "label": "P1"}, {"x": 3, "y": 1.5, "label": "Q1"},
    {"x": 5.5, "y": 5, "label": "P2"}, {"x": 6.5, "y": 4, "label": "Q2"}, {"x": 8, "y": 6.5, "label": "b"}
  ],
  "graduations": false,
  "legende": "Plusieurs extrema locaux, mais un seul maximum global (en b) et un seul minimum global (en Q1)."
}
```

### Comment les trouver (slide 17)

Les candidats sont **les mêmes** que pour un extremum global : points stationnaires, points sans dérivée, bords. En particulier, un extremum local intérieur d'une fonction dérivable annule la dérivée.

La différence est dans la conclusion. Pour un extremum global, tu compares les valeurs des candidats. Pour un extremum local, cette comparaison ne sert à rien : il faut étudier chaque candidat **dans son voisinage**.

### Test de la dérivée première, version locale

:::formule Test local de la dérivée première
Soit $c$ un point stationnaire de $f$. On regarde le signe de $f'$ juste à gauche et juste à droite de $c$.

- $+$ puis $-$ : **maximum local** ;
- $-$ puis $+$ : **minimum local** ;
- même signe strict des deux côtés ($+$ et $+$, ou $-$ et $-$) : **pas d'extremum**.
:::

:::exemple Local sans être global
$f(x) = x^3 - 6x^2 + 9x + 1$, donc $f'(x) = 3(x-1)(x-3)$.

| $x$ | $x<1$ | $1$ | $1<x<3$ | $3$ | $x>3$ |
|---|---|---|---|---|---|
| $f'(x)$ | $+$ | $0$ | $-$ | $0$ | $+$ |
| $f(x)$ | croît | $5$ | décroît | $1$ | croît |

Maximum local $5$ en $1$, minimum local $1$ en $3$. Aucun n'est global sur $\mathbb{R}$ : $f(5) = 21 > 5$ et $f(-1) = -15 < 1$.
:::

### Test de la dérivée seconde

:::formule Test de la dérivée seconde
$f$ deux fois dérivable, $c$ intérieur, $f'(c) = 0$.

- $f''(c) < 0$ : **maximum local strict** ;
- $f''(c) > 0$ : **minimum local strict** ;
- $f''(c) = 0$ : **on ne peut pas conclure**.
:::

**Pourquoi.** $f''$ est la dérivée de $f'$. Si $f''(c) < 0$, la pente $f'$ est en train de diminuer en $c$. Elle vaut zéro en $c$ : elle était donc positive juste avant et devient négative juste après. On monte, puis on descend : c'est un sommet.

:::formule Condition nécessaire du second ordre
Pour $c$ intérieur et $f$ deux fois dérivable :
- maximum local en $c$ implique $f''(c) \le 0$ ;
- minimum local en $c$ implique $f''(c) \ge 0$.
:::

**Pourquoi.** Au maximum local intérieur, $f'(c) = 0$. Si $f''(c) > 0$, le test donnerait un minimum local strict : contradiction. Il reste $f''(c) \le 0$. Le mot « intérieur » compte : $x^2$ sur $[0, 1]$ a son maximum en $1$, où $f'' = 2 > 0$.

Fais attention au sens des flèches. $f''(c) < 0$ (avec $f'(c)=0$) **suffit** pour un maximum local. $f''(c) \le 0$ est seulement **nécessaire**.

### Le cas indéterminé

Les trois fonctions suivantes ont toutes $f'(0) = 0$ et $f''(0) = 0$. Elles se comportent pourtant de trois façons différentes.

| fonction | signe de $f'$ autour de $0$ | en $0$ |
|---|---|---|
| $x^4$ | $-$ puis $+$ | minimum strict |
| $-x^4$ | $+$ puis $-$ | maximum strict |
| $x^3$ | $+$ puis $+$ | point d'inflexion |

```graph
{
  "x": [-1.5, 1.5], "y": [-2, 2], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^4", "label": "x⁴", "couleur": "bleu"},
    {"f": "-x^4", "label": "-x⁴", "couleur": "rose"},
    {"f": "x^3", "label": "x³", "couleur": "vert"}
  ],
  "points": [{"x": 0, "y": 0}],
  "legende": "Même f'(0) = 0 et f''(0) = 0 : minimum, maximum ou inflexion."
}
```

:::methode Quand $f''(c) = 0$
Reviens au signe de $f'$ de part et d'autre de $c$. Il tranche toujours pour les fonctions de ce cours.
:::

:::exemple Les deux cas dans la même fonction
$f(x) = x^4 - 4x^3$. $f'(x) = 4x^2(x - 3)$ et $f''(x) = 12x^2 - 24x$.

- En $3$ : $f''(3) = 36 > 0$, minimum local strict, $f(3) = -27$.
- En $0$ : $f''(0) = 0$, test muet. $f'$ est négative à gauche et à droite de $0$ : pas d'extremum.
:::

### Quelle méthode choisir ?

Pose-toi les questions dans cet ordre.

1. **On demande un extremum local ou global ?**
   - Local : va au point 5.
   - Global (« le maximum », « la quantité optimale ») : va au point 2.
2. **L'intervalle est-il fermé, borné, et $f$ continue ?**
   - Oui : compare les valeurs de tous les candidats (stationnaires, non dérivables, bords). C'est la méthode la plus sûre.
   - Non : va au point 3.
3. **$f$ est-elle concave ou convexe sur tout l'intervalle ?**
   - Oui, avec un point stationnaire intérieur : c'est directement le maximum (concave) ou le minimum (convexe).
   - Non : va au point 4.
4. **Le signe de $f'$ est-il simple à étudier ?** Fais le tableau de variations sur tout l'intervalle. Regarde aussi les limites aux bords ouverts et à l'infini.
5. **Extremum local.** En un point stationnaire, calcule $f''(c)$. Si $f''(c) \ne 0$, conclus. Sinon, étudie le signe de $f'$. Aux bords et aux points sans dérivée, étudie directement le sens de variation.

## À retenir

- Le point $c$ est un endroit, la valeur $f(c)$ est un résultat. Donne les deux.
- Extremum intérieur et $f$ dérivable entraînent $f'(c) = 0$. La réciproque est fausse ($x^3$).
- Candidats : points stationnaires, points sans dérivée, bords.
- $f'$ passe de $+$ à $-$ : maximum. De $-$ à $+$ : minimum.
- Concave sur tout l'intervalle avec $f'(c) = 0$ : maximum global. Convexe : minimum global.
- Continue sur $[a, b]$ : le maximum et le minimum existent.
- Accroissements finis : la pente moyenne est atteinte par une tangente.
- Profit maximal à l'intérieur : $R' = C'$. Coût moyen minimal : $C' = CM$.
- $f''(c) = 0$ avec $f'(c) = 0$ : on ne sait pas, étudie le signe de $f'$.

Tu dois savoir faire :

- trouver les extrema d'une fonction sur $[a, b]$ ;
- dresser un tableau de variations et conclure ;
- justifier qu'un extremum est global et, si besoin, unique ;
- donner un contre-exemple au théorème des bornes atteintes ;
- trouver le point $x^*$ du théorème des accroissements finis ;
- maximiser un profit (concurrence parfaite et monopole) et minimiser un coût moyen ;
- classer des points stationnaires avec $f'$ ou $f''$.
