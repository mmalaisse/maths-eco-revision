## 4.1 Introduction : pourquoi des fonctions ?
{{slides 2-3}}

En économie, une grandeur dépend presque toujours d'une autre : la consommation dépend du temps, la demande dépend du prix, le coût dépend de la quantité produite. Une **fonction** est l'outil qui décrit cette dépendance.

### Une fonction donnée par un tableau

La première slide donne la consommation dans l'Union européenne, trimestre par trimestre.

| Trimestre | 2013T1 | 2013T2 | 2013T3 | 2013T4 | 2014T1 | 2014T2 |
|---|---|---|---|---|---|---|
| Consommation | 1918 | 1925 | 1934 | 1946 | 1959 | 1973 |

« 2013T2 » veut dire : deuxième trimestre de 2013. On appelle $c$ la fonction qui, à chaque trimestre, associe la consommation. La notation $c(2013T2) = 1925$ se lit « c de 2013T2 vaut 1925 ».

Deux choses à retenir de cet exemple :

- une fonction n'a pas besoin d'une formule : un tableau suffit ;
- à chaque trimestre correspond **une seule** valeur.

Tu peux déjà lire des informations. Entre 2013T1 et 2014T2, la consommation augmente de $1973 - 1918 = 55$. En proportion : $55 / 1918 \approx 0{,}029$, soit environ $2{,}9\,\%$.

### Une fonction donnée par un graphique : la courbe de Laffer

La courbe de Laffer relie le **taux d'imposition** (axe horizontal, de 0 à 100 %) à la **recette fiscale**, c'est-à-dire l'argent que l'État encaisse (axe vertical).

- À un taux de 0 %, l'État ne prélève rien : recette nulle.
- À un taux de 100 %, tout le revenu est pris : plus personne n'a intérêt à travailler, la recette est nulle aussi.
- Entre les deux, la recette est positive. Elle monte jusqu'à un taux noté $a$, puis redescend.

```graph
{
  "x": [0, 110], "y": [0, 55], "xlabel": "taux (%)", "ylabel": "recette",
  "courbes": [{"f": "x*(1-(x/100)^3)", "label": "recette", "couleur": "bleu", "de": 0, "a": 100}],
  "segments": [{"de": [63, 0], "a": [63, 47.25], "pointille": true, "couleur": "gris"}],
  "textes": [{"x": 63, "y": 3, "t": "a"}, {"x": 100, "y": 3, "t": "100"}],
  "graduations": false,
  "legende": "La recette est nulle à 0 % et à 100 %, et maximale pour un taux intermédiaire a."
}
```

:::eco Ce que dit la courbe de Laffer
Augmenter un taux d'imposition n'augmente pas toujours la recette. Au-delà du taux $a$, les gens travaillent moins, fraudent ou partent : la base taxée diminue plus vite que le taux ne monte. La courbe ne dit pas où se trouve $a$. C'est une question empirique.
:::

## 4.2 Définitions : fonction, domaine, image
{{slides 4-5}}

:::def Fonction d'une variable réelle
Une fonction $f$ de domaine de définition $D$ est une règle qui assigne **un unique** nombre réel $f(x)$ à chaque nombre $x$ appartenant à $D$.
:::

Le vocabulaire des slides :

- $f$ est la **règle** ; $f(x)$ est un **nombre**, le résultat de la règle appliquée à $x$. On écrit souvent $y = f(x)$.
- $x$ est la variable **indépendante** (on dit aussi exogène, ou argument) : c'est toi qui la choisis.
- $y$ est la variable **dépendante** (ou endogène) : elle est déterminée par $x$.

:::exemple La règle y = 3x + 2
La règle dit : multiplie par 3, puis ajoute 2. On a $f(0) = 2$, $f(1) = 5$, $f(-4) = 3\cdot(-4) + 2 = -10$.

Attention à la substitution d'une expression : $f(a+1) = 3(a+1) + 2 = 3a + 5$. On remplace **tout** le $x$ par $a+1$, entre parenthèses.
:::

:::intuition Une machine
Pense à une machine : tu entres $x$, elle sort $f(x)$. Le domaine est la liste de ce que la machine accepte. L'image est la liste de tout ce qui peut en sortir. La seule contrainte : pour une même entrée, toujours la même sortie.
:::

### Domaine de définition et ensemble image

:::def Domaine et image
Le **domaine de définition** $D_f$ est l'ensemble des valeurs possibles de $x$. Pour une fonction donnée par une formule, ce sont toutes les valeurs pour lesquelles la formule donne un nombre réel unique.

L'**ensemble image** $Im_f$ est l'ensemble de toutes les valeurs $f(x)$ obtenues quand $x$ parcourt $D_f$.
:::

Quelques notations : $\mathbb{R}$ est l'ensemble des nombres réels, $\mathbb{R}^+$ les réels positifs ou nuls, $\mathbb{R}\setminus\{3\}$ « tous les réels sauf 3 ». L'intervalle $[2, +\infty[$ contient tous les nombres supérieurs ou égaux à 2 ; $]2, +\infty[$ ne contient pas 2.

:::methode Trouver le domaine de définition
1. Pars de $\mathbb{R}$.
2. **Dénominateur** : il doit être différent de 0.
3. **Racine carrée** (ou d'indice pair) : ce qui est sous la racine doit être $\geq 0$.
4. **Logarithme** : ce qui est dans le $\ln$ doit être $> 0$ (strictement).
5. Garde les $x$ qui respectent **toutes** les conditions à la fois.
:::

:::exemple Quatre domaines
- $f(x) = \dfrac{1}{x-3}$ : il faut $x - 3 \neq 0$. Donc $D_f = \mathbb{R}\setminus\{3\}$.
- $g(x) = \sqrt{2x-6}$ : il faut $2x - 6 \geq 0$, soit $x \geq 3$. Donc $D_g = [3, +\infty[$.
- $h(x) = \ln(5-x)$ : il faut $5 - x > 0$, soit $x < 5$. Donc $D_h = \, ]-\infty, 5[$.
- $k(x) = \dfrac{\sqrt{x-1}}{x-4}$ : il faut $x \geq 1$ **et** $x \neq 4$. Donc $D_k = [1, 4[ \, \cup \, ]4, +\infty[$.
:::

:::methode Trouver l'ensemble image
1. Trace ou imagine le graphique et regarde quelles hauteurs $y$ sont atteintes.
2. Ou bien pars d'une inégalité connue ($x^2 \geq 0$, $\sqrt{u} \geq 0$) et construis la formule autour.
3. Ou bien résous $f(x) = y$ en $x$ : les $y$ pour lesquels il existe une solution dans $D_f$ forment l'image.
:::

:::exemple Deux images
- $f(x) = x^2 + 3$ : comme $x^2 \geq 0$, on a $f(x) \geq 3$, et toutes les valeurs au-dessus de 3 sont atteintes. $Im_f = [3, +\infty[$.
- $g(x) = \dfrac{1}{x-3}$ : résous $y = \dfrac{1}{x-3}$. Si $y \neq 0$, on trouve $x = 3 + \dfrac{1}{y}$. Si $y = 0$, c'est impossible. Donc $Im_g = \mathbb{R}\setminus\{0\}$.
:::

### Fonctions croissantes

:::def Croissance
$f$ est **croissante** si, pour tous $x_1, x_2$ du domaine, $x_1 < x_2$ implique $f(x_1) \leq f(x_2)$.

$f$ est **strictement croissante** si $x_1 < x_2$ implique $f(x_1) < f(x_2)$.
:::

Le symbole $\forall$ que tu as noté se lit « pour tout ». La condition doit être vraie pour **toutes** les paires de points, pas seulement pour une.

La différence entre les deux définitions : une fonction croissante a le droit d'avoir des paliers (des morceaux plats), une fonction strictement croissante non. Ton dessin bleu montre justement une courbe avec un palier : elle est croissante, mais pas strictement.

De la même façon, $f$ est **décroissante** si $x_1 < x_2$ implique $f(x_1) \geq f(x_2)$, et strictement décroissante avec $>$.

```graph
{
  "x": [0, 6], "y": [0, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "min(x,2)+max(x-4,0)", "label": "avec palier", "couleur": "bleu"},
    {"f": "0.8*x+1", "label": "stricte", "couleur": "rose"}
  ],
  "legende": "La courbe avec un palier entre 2 et 4 est croissante sans l'être strictement."
}
```

:::piege Croissante n'est pas « positive »
$f(x) = x - 10$ est négative pour $x < 10$, mais strictement croissante partout. La croissance parle du sens de variation, pas du signe.
:::

## 4.3 Les graphiques des fonctions
{{slides 6-7}}

Un **repère orthogonal** (ou cartésien) est formé de deux droites graduées perpendiculaires qui se coupent à l'**origine**. L'axe horizontal est l'axe des $x$ (abscisses), l'axe vertical l'axe des $y$ (ordonnées). Chaque point $P$ du plan correspond à un unique couple $(a, b)$ de réels, et inversement : $a$ est la position horizontale, $b$ la hauteur.

:::def Graphique d'une fonction
Le graphique de $f$ est l'ensemble de tous les points de coordonnées $(x, f(x))$ avec $x \in D_f$.
:::

Conséquence : un point $(a, b)$ est sur le graphique exactement quand $b = f(a)$. Par exemple, $(2, 8)$ est sur la courbe de $y = x^3$ car $2^3 = 8$. Et une droite verticale ne coupe le graphique d'une fonction qu'**au plus une fois**, puisqu'à chaque $x$ correspond un seul $y$.

### Les six graphiques à connaître par cœur

```graph
{
  "x": [-3, 3], "y": [-4, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x", "label": "y = x", "couleur": "violet"},
    {"f": "x^2", "label": "y = x²", "couleur": "bleu"},
    {"f": "x^3", "label": "y = x³", "couleur": "vert"}
  ],
  "legende": "La droite et le cube passent par toutes les hauteurs ; le carré reste au-dessus de l'axe."
}
```

```graph
{
  "x": [-3, 3], "y": [-3, 3], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "sqrt(x)", "label": "y = √x", "couleur": "orange", "de": 0, "a": 3},
    {"f": "1/x", "label": "y = 1/x", "couleur": "rose"},
    {"f": "abs(x)", "label": "y = |x|", "couleur": "bleu"}
  ],
  "legende": "√x n'existe que pour x positif ; 1/x ne touche jamais les axes ; |x| forme un V."
}
```

:::formule Domaine et image des six fonctions de base
| Fonction | Domaine | Image |
|---|---|---|
| $y = x$ | $\mathbb{R}$ | $\mathbb{R}$ |
| $y = x^2$ | $\mathbb{R}$ | $[0, +\infty[$ |
| $y = x^3$ | $\mathbb{R}$ | $\mathbb{R}$ |
| $y = \sqrt{x}$ | $[0, +\infty[$ | $[0, +\infty[$ |
| $y = 1/x$ | $\mathbb{R}\setminus\{0\}$ | $\mathbb{R}\setminus\{0\}$ |
| $y = \lvert x \rvert$ | $\mathbb{R}$ | $[0, +\infty[$ |
:::

Pourquoi ces résultats ? Un carré n'est jamais négatif, donc $x^2$ reste au-dessus de l'axe. Un cube garde le signe de $x$, donc $x^3$ prend aussi les valeurs négatives. La racine carrée d'un négatif n'existe pas dans $\mathbb{R}$. On ne divise pas par 0, et $1/x$ ne vaut jamais 0.

La **valeur absolue** $\lvert x \rvert$ est la distance entre $x$ et 0 : $\lvert 5 \rvert = 5$ et $\lvert -7 \rvert = 7$. En formule : $\lvert x \rvert = x$ si $x \geq 0$, et $\lvert x \rvert = -x$ si $x < 0$.

## 4.4 Les fonctions du premier degré
{{slides 8-12}}

:::def Fonction du premier degré
C'est une fonction $f(x) = ax + b$, où $a$ et $b$ sont des constantes. Son graphique est une droite. $a$ est la **pente**, $b$ l'**ordonnée à l'origine** (la valeur en $x = 0$).
:::

Pourquoi $a$ est-elle la pente ? Avance de 1 vers la droite :

$$f(x+1) - f(x) = a(x+1) + b - (ax+b) = a$$

La hauteur change toujours de $a$, quel que soit le point de départ. C'est ce qui fait une droite. Si $a > 0$ elle monte, si $a < 0$ elle descend, si $a = 0$ elle est horizontale.

:::formule La pente d'une droite
Pour la droite passant par $(x_1, y_1)$ et $(x_2, y_2)$ avec $x_1 \neq x_2$ :
$$a = \frac{y_2 - y_1}{x_2 - x_1} = \frac{y_1 - y_2}{x_1 - x_2}$$
C'est la variation de $y$ divisée par la variation de $x$.
:::

La démonstration de tes notes : les deux points sont sur la droite, donc $y_1 = ax_1 + b$ et $y_2 = ax_2 + b$. En soustrayant, $b$ disparaît : $y_2 - y_1 = a(x_2 - x_1)$. On divise par $x_2 - x_1$, qui n'est pas nul. Si $x_1 = x_2$, la droite est verticale : elle n'a pas de pente et son équation est $x = x_1$.

:::erratum Ligne de soustraction dans les notes (page 10)
**Écrit :** $y_2 - y_1 = ax_2 + b - ax_2 - b$.

**Juste :** $y_2 - y_1 = ax_2 + b - ax_1 - b$.

Avec deux fois $x_2$, le membre de droite vaudrait 0. La formule de $a$ écrite juste en dessous est correcte.
:::

L'ordre des points n'a pas d'importance, à condition de garder le **même ordre** en haut et en bas. Avec $(2, 2)$ et $(4, 3)$ : $a = \dfrac{3-2}{4-2} = \dfrac12$ et aussi $a = \dfrac{2-3}{2-4} = \dfrac12$.

### Droite par un point, de pente connue

On prend un point quelconque $(x, y)$ de la droite, différent de $(x_1, y_1)$. La pente calculée entre ces deux points vaut $a$ :

$$a = \frac{y - y_1}{x - x_1}$$

Ici $x_1$ et $y_1$ sont des **nombres connus**, $x$ et $y$ sont les **variables**. En multipliant par $x - x_1$, on obtient l'équation de la droite.

:::erratum Quels sont les nombres ? (slide 9)
**Écrit :** « où $x_1$ et $x_2$ sont des nombres alors que $x$ et $y$ sont des variables ».

**Juste :** ce sont $x_1$ et $y_1$ qui sont des nombres. Il n'y a pas de $x_2$ dans cette construction : on ne connaît qu'un point, $(x_1, y_1)$.
:::

:::formule Équation d'une droite
Par le point $(x_1, y_1)$, de pente $a$ :
$$y - y_1 = a(x - x_1)$$
Par deux points $(x_1, y_1)$ et $(x_2, y_2)$ avec $x_1 \neq x_2$ :
$$y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)$$
:::

:::exemple La droite par (2, 2) et (4, 3)
1. Pente : $a = \dfrac{3-2}{4-2} = \dfrac12$.
2. On utilise le point $(2, 2)$ : $y - 2 = \dfrac12(x - 2)$.
3. On développe : $y = \dfrac12 x - 1 + 2$, donc $y = \dfrac12 x + 1$.
4. Contrôle avec l'autre point : $\dfrac12 \cdot 4 + 1 = 3$. C'est bon.
:::

### Résolution graphique d'un système

Un **système** de deux équations à deux inconnues demande les couples $(x, y)$ qui vérifient les deux équations à la fois. Chaque équation est une droite : la solution est leur **point d'intersection**.

La slide pose le système suivant sans donner la réponse :

$$x + y = 5 \qquad x - y = -1$$

:::exemple Résoudre le système de la slide
1. On isole $y$ : $y = 5 - x$ et $y = x + 1$.
2. Deux points par droite : la première passe par $(0, 5)$ et $(5, 0)$ ; la seconde par $(0, 1)$ et $(-1, 0)$.
3. À l'intersection, les deux $y$ sont égaux : $5 - x = x + 1$, donc $4 = 2x$, donc $x = 2$.
4. Alors $y = 2 + 1 = 3$. **Solution : $(2, 3)$.**
5. Contrôle : $2 + 3 = 5$ et $2 - 3 = -1$.
:::

```graph
{
  "x": [-2, 6], "y": [-1, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "5-x", "label": "x + y = 5", "couleur": "rose"},
    {"f": "x+1", "label": "x − y = −1", "couleur": "violet"}
  ],
  "points": [{"x": 2, "y": 3, "label": "(2, 3)"}],
  "segments": [
    {"de": [2, 0], "a": [2, 3], "pointille": true, "couleur": "gris"},
    {"de": [0, 3], "a": [2, 3], "pointille": true, "couleur": "gris"}
  ],
  "legende": "La solution du système est le point commun aux deux droites."
}
```

Trois cas sont possibles :

- les droites se coupent (pentes différentes) : **une** solution ;
- elles sont parallèles et distinctes (même pente, ordonnées différentes) : **aucune** solution, c'est ton dessin vert ;
- elles sont confondues (même équation écrite deux fois) : une **infinité** de solutions.

### Inégalités du premier degré

La droite $2x + y = 4$ coupe le plan en deux moitiés. Dans l'une $2x + y < 4$, dans l'autre $2x + y > 4$.

:::methode Représenter une inégalité
1. Trace la droite obtenue en remplaçant l'inégalité par une égalité.
2. Teste un point qui n'est pas sur la droite, souvent $(0, 0)$.
3. S'il vérifie l'inégalité, garde son côté ; sinon, garde l'autre.
4. Avec $\leq$ ou $\geq$, la droite elle-même fait partie de la solution.
:::

Pour $2x + y \leq 4$ : en $(0,0)$ on a $0 \leq 4$, vrai. On garde le côté de l'origine, c'est-à-dire sous la droite. Un seul test suffit : l'inégalité s'écrit $y \leq 4 - 2x$, donc tous les points plus bas que la droite conviennent et aucun point plus haut.

```graph
{
  "x": [-1, 4], "y": [-1, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "4-2*x", "label": "2x + y = 4", "couleur": "bleu"}],
  "zones": [{"entre": ["min(4-2*x, 5)", "-1"], "de": -1, "a": 2.5, "couleur": "bleu"}],
  "textes": [{"x": 0.5, "y": 1, "t": "2x + y ≤ 4"}, {"x": 2.6, "y": 3, "t": "2x + y ≥ 4"}],
  "legende": "La droite sépare le plan en deux demi-plans."
}
```

### L'ensemble de budget

:::eco Ce que tu peux acheter
Tu achètes une quantité $x$ d'un bien au prix $p$ et une quantité $y$ d'un autre au prix $q$, avec un revenu $m$. Tu ne peux pas dépenser plus que $m$, et les quantités ne sont pas négatives. L'**ensemble de budget** est :
$$B = \{(x, y) : px + qy \leq m, \ x \geq 0, \ y \geq 0\}$$
:::

La droite de budget $px + qy = m$ se réécrit $y = \dfrac mq - \dfrac pq x$.

- Elle coupe l'axe des $y$ en $(0, m/q)$ : tout le revenu va au second bien.
- Elle coupe l'axe des $x$ en $(m/p, 0)$ : tout le revenu va au premier.
- Sa pente est $-p/q$ : pour une unité de $x$ en plus, tu renonces à $p/q$ unités de $y$.

Exemple : $p = 2$, $q = 5$, $m = 100$. Les points extrêmes sont $(50, 0)$ et $(0, 20)$, la pente vaut $-0{,}4$. Le panier $(10, 10)$ coûte $70$ euros : il est dans $B$. Le panier $(30, 10)$ coûte $110$ euros : il n'y est pas.

```graph
{
  "x": [0, 60], "y": [0, 25], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "20-0.4*x", "label": "2x + 5y = 100", "couleur": "vert", "de": 0, "a": 50}],
  "zones": [{"entre": ["20-0.4*x", "0"], "de": 0, "a": 50, "couleur": "gris"}],
  "points": [{"x": 0, "y": 20, "label": "(0, m/q)"}, {"x": 50, "y": 0, "label": "(m/p, 0)"}],
  "textes": [{"x": 15, "y": 6, "t": "B"}],
  "legende": "L'ensemble de budget est le triangle sous la droite, dans le premier quadrant."
}
```

:::piege Demi-plan ou ensemble de budget ?
La région $2x + y \leq 4$ seule est un demi-plan infini. Elle contient des quantités négatives. Elle ne devient un ensemble de budget qu'avec $x \geq 0$ et $y \geq 0$, ce qui donne un triangle (figure de droite de la slide 12).
:::

## 4.5 Les modèles linéaires : offre et demande
{{slides 13}}

Sur un marché, $P$ est le prix et $Q$ la quantité.

- La **demande** $D$ est la quantité que les acheteurs veulent. Elle baisse quand le prix monte.
- L'**offre** $S$ (de l'anglais *supply*) est la quantité que les vendeurs proposent. Elle monte quand le prix monte.
- L'**équilibre** est le prix $P^e$ pour lequel $D = S$. La quantité échangée est $Q^e$.

Attention aux axes : les économistes mettent le **prix à la verticale** et la quantité à l'horizontale. C'est pour cela que la slide écrit $P = 100 - D$ et $P = \frac12 S - 5$ : ce sont les mêmes relations que $D = 100 - P$ et $S = 10 + 2P$, résolues en $P$. La première figure montre des courbes quelconques, la seconde le cas linéaire.

:::exemple L'équilibre de la slide : D = 100 − P et S = 10 + 2P
1. À l'équilibre, $D = S$ : $100 - P = 10 + 2P$.
2. $90 = 3P$, donc $P^e = 30$.
3. $Q^e = 100 - 30 = 70$. Contrôle avec l'offre : $10 + 2 \cdot 30 = 70$.
:::

```graph
{
  "x": [0, 110], "y": [0, 110], "xlabel": "Q", "ylabel": "P",
  "courbes": [
    {"f": "100-x", "label": "demande : P = 100 − Q", "couleur": "bleu", "de": 0, "a": 100},
    {"f": "x/2-5", "label": "offre : P = Q/2 − 5", "couleur": "rose", "de": 10, "a": 100}
  ],
  "points": [{"x": 70, "y": 30, "label": "E (70, 30)"}],
  "segments": [
    {"de": [70, 0], "a": [70, 30], "pointille": true, "couleur": "gris"},
    {"de": [0, 30], "a": [70, 30], "pointille": true, "couleur": "gris"}
  ],
  "legende": "L'offre et la demande se croisent au prix 30 et à la quantité 70."
}
```

:::intuition Pourquoi ce point est un équilibre
Au prix 40, la demande vaut 60 et l'offre 90 : il reste des invendus, les vendeurs baissent leur prix. Au prix 20, la demande vaut 80 et l'offre 50 : il y a pénurie, le prix monte. Seul le prix 30 n'exerce aucune pression.
:::

:::eco Et si on taxe les vendeurs ?
Avec une taxe de 6 par unité, le vendeur ne garde que $P - 6$ quand l'acheteur paie $P$. L'offre devient $S = 10 + 2(P-6) = 2P - 2$. L'équilibre : $100 - P = 2P - 2$, donc $P = 34$ et $Q = 66$. L'acheteur paie 4 de plus, le vendeur touche 2 de moins : la taxe est partagée.
:::

## 4.6 Les fonctions du deuxième degré
{{slides 14-15}}

:::def Fonction du deuxième degré
$f(x) = ax^2 + bx + c$ avec $a \neq 0$. Son graphique est une **parabole**. Si $a > 0$, les branches montent ; si $a < 0$, elles descendent.
:::

D'où vient tout le reste ? D'une réécriture appelée **complétion du carré**.

:::exemple Compléter le carré : 2x² − 12x + 10
1. On met 2 en évidence dans les termes en $x$ : $2(x^2 - 6x) + 10$.
2. On prend la moitié de $-6$, soit $-3$. Or $(x-3)^2 = x^2 - 6x + 9$, donc $x^2 - 6x = (x-3)^2 - 9$.
3. On remplace : $2\big[(x-3)^2 - 9\big] + 10 = 2(x-3)^2 - 8$.

Le minimum est donc $-8$, en $x = 3$. La fonction s'annule quand $(x-3)^2 = 4$, soit $x = 3 \pm 2$ : racines $1$ et $5$.
:::

Les mêmes étapes avec des lettres donnent :

$$ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}$$

Le carré est toujours positif ou nul, et il vaut 0 seulement en $x = -b/(2a)$. Ce point donne donc le minimum si $a > 0$, le maximum si $a < 0$. La courbe est symétrique autour de la droite verticale $x = -b/(2a)$.

:::formule Sommet et axe de symétrie de la parabole
Pour $f(x) = ax^2 + bx + c$ :
$$x_s = -\frac{b}{2a}, \qquad y_s = f(x_s) = -\frac{b^2-4ac}{4a}$$
Si $a > 0$ : $y_s$ est le minimum et $Im_f = [y_s, +\infty[$. Si $a < 0$ : $y_s$ est le maximum et $Im_f = \, ]-\infty, y_s]$.
:::

### Le discriminant et les racines

Une **racine** (ou zéro) de $f$ est un $x$ tel que $f(x) = 0$ : la courbe y touche l'axe horizontal. En posant la forme ci-dessus égale à 0, on arrive à $\left(x + \frac{b}{2a}\right)^2 = \dfrac{\Delta}{4a^2}$, où $\Delta = b^2 - 4ac$ est le **discriminant**. Si $\Delta > 0$, on prend les deux racines carrées : $x + \frac{b}{2a} = \pm\frac{\sqrt\Delta}{2a}$, d'où deux solutions. Si $\Delta = 0$, le carré est nul : une solution. Si $\Delta < 0$, un carré ne peut pas être négatif : aucune solution.

:::formule Discriminant et racines
$$\Delta = b^2 - 4ac$$
- $\Delta > 0$ : deux racines, $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$, et $ax^2+bx+c = a(x-x_1)(x-x_2)$.
- $\Delta = 0$ : une racine double $x_0 = -\dfrac{b}{2a}$, et $ax^2+bx+c = a(x-x_0)^2$.
- $\Delta < 0$ : aucune racine réelle, pas de factorisation en facteurs du premier degré.
:::

```graph
{
  "x": [-2, 6], "y": [-4, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "-x^2+4*x", "label": "a < 0, Δ > 0", "couleur": "bleu"},
    {"f": "0.5*(x-2)^2+1", "label": "a > 0, Δ < 0", "couleur": "rose"},
    {"f": "(x-3)^2", "label": "a > 0, Δ = 0", "couleur": "vert"}
  ],
  "legende": "Deux points d'intersection avec l'axe, aucun, ou un seul point de contact."
}
```

:::exemple Étude complète de f(x) = x² − 4x + 3
- $a = 1 > 0$ : branches vers le haut.
- Sommet : $x_s = 4/2 = 2$, $f(2) = -1$.
- $\Delta = 16 - 12 = 4 > 0$ : racines $x = \dfrac{4 \pm 2}{2}$, soit $1$ et $3$.
- Factorisation : $f(x) = (x-1)(x-3)$.
- Image : $[-1, +\infty[$.
:::

:::piege Les signes dans la formule
Écris d'abord $a$, $b$, $c$ avec leur signe. Pour $-2x^2 + 3x - 1$ : $a = -2$, $b = 3$, $c = -1$, donc $\Delta = 9 - 4\cdot(-2)\cdot(-1) = 1$. N'oublie pas non plus le facteur $a$ dans la factorisation : ici $-2(x-1)(x-\frac12)$.
:::

:::eco Profit maximal
Si le profit vaut $\pi(Q) = -2Q^2 + 40Q - 150$ (ici $\pi$ désigne le profit, pas 3,14), la parabole a un maximum en $Q = -40/(2 \cdot (-2)) = 10$, où $\pi = 50$. Les racines $Q = 5$ et $Q = 15$ sont les seuils de rentabilité : entre les deux, l'entreprise gagne de l'argent.
:::

## 4.7 Les polynômes
{{slides 16-21}}

:::def Polynôme de degré n
$$P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0, \qquad a_n \neq 0$$
$n$ est un nombre naturel, le **degré** (la plus haute puissance). Les $a_0, a_1, \dots, a_n$ sont des constantes appelées coefficients. $a_0$ est le terme indépendant.
:::

La slide écrit « $a_1, a_1, \dots, a_n$ » : il faut lire $a_0, a_1, \dots, a_n$. Les fonctions du premier et du deuxième degré sont des polynômes. $f(x) = ax^3 + bx^2 + cx + d$ est un polynôme de degré 3.

Les deux figures de la slide 16 montrent $f(x) = -x^3 + 4x^2 - x - 6$, qui coupe l'axe trois fois, et une fonction de coût $C(Q)$ du troisième degré.

```graph
{
  "x": [-2, 4], "y": [-8, 16], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "-x^3+4*x^2-x-6", "label": "f(x) = −x³ + 4x² − x − 6", "couleur": "bleu"}],
  "points": [{"x": -1, "y": 0, "label": "−1"}, {"x": 2, "y": 0, "label": "2"}, {"x": 3, "y": 0, "label": "3"}],
  "legende": "Trois racines et deux tournants pour ce polynôme de degré 3."
}
```

:::eco La fonction de coût cubique
$C(Q)$ donne le coût total pour produire $Q$ unités. La forme typique part d'un coût positif en $Q = 0$ (les coûts fixes), monte d'abord de moins en moins vite (on s'organise mieux), puis de plus en plus vite (les machines saturent).
:::

### Racines et tournants

Un **tournant** est un endroit où la courbe passe de montante à descendante, ou l'inverse.

:::formule Nombre maximal de racines d'un polynôme
Un polynôme de degré $n$ a **au maximum** $n$ racines réelles et **au maximum** $n - 1$ tournants.
:::

Exemple de la slide : $x^{100} + 1$ n'a **aucune** racine réelle, car $x^{100} \geq 0$, donc $x^{100} + 1 \geq 1$. Il a un seul tournant, en $x = 0$. On est loin des maxima (100 et 99).

Pourquoi pas plus de $n$ racines ? Chaque racine $r$ fournit un facteur $(x - r)$ (voir plus bas), et un produit de $n+1$ tels facteurs serait déjà de degré $n+1$.

:::erratum « Degré n, n racines » (note de la page 17)
**Écrit :** « polynôme de degré 2 → 2 racines », puis « polynôme de degré n → n racines ».

**Juste :** au maximum $n$ racines réelles, comme le dit le texte de la slide. Contre-exemples : $x^2 + 1$ (degré 2, aucune racine réelle) et $(x-1)^2$ (degré 2, une seule valeur, $x = 1$).
:::

Le **théorème fondamental de l'algèbre**, dans sa version réelle, dit qu'un polynôme à coefficients réels peut s'écrire comme un produit de polynômes de degré 1 ou 2 à coefficients réels. Les facteurs de degré 2 restants sont ceux dont le discriminant est négatif. Par exemple $x^3 - 1 = (x-1)(x^2+x+1)$, et le second facteur a $\Delta = -3$. Le produit de facteurs du premier degré écrit au bas de tes notes n'est donc pas toujours possible. L'intérêt de factoriser : un produit est nul quand l'un de ses facteurs est nul, donc les racines de $P$ sont celles de ses facteurs.

### La division euclidienne des polynômes

:::formule Division euclidienne de polynômes
Si le degré de $P$ est supérieur ou égal à celui de $Q$ (avec $Q$ non nul), il existe un unique **quotient** $q(x)$ et un unique **reste** $r(x)$ tels que
$$P(x) = q(x)\,Q(x) + r(x), \qquad \text{degré de } r < \text{degré de } Q$$
ou encore $\dfrac{P(x)}{Q(x)} = q(x) + \dfrac{r(x)}{Q(x)}$ là où $Q(x) \neq 0$. Le reste peut être le polynôme nul.
:::

C'est la division de l'école : $17 = 3 \cdot 5 + 2$, avec un reste plus petit que le diviseur. Ici « plus petit » veut dire « de degré plus petit ».

:::methode Poser la division par x − a
1. Range $P$ par puissances décroissantes, avec un coefficient 0 pour les puissances absentes.
2. Divise le terme de plus haut degré du reste par $x$ : c'est le terme suivant du quotient.
3. Multiplie ce terme par $x - a$.
4. **Soustrais** le résultat (change tous les signes).
5. Recommence jusqu'à obtenir une constante : c'est le reste $r$.
:::

:::exemple Diviser −x³ + 4x² − x − 6 par x − 2
**Tour 1.** $-x^3 / x = -x^2$. On a $-x^2(x-2) = -x^3 + 2x^2$. On soustrait : $(-x^3 + 4x^2) - (-x^3 + 2x^2) = 2x^2$. On abaisse : $2x^2 - x - 6$.

**Tour 2.** $2x^2 / x = 2x$. On a $2x(x-2) = 2x^2 - 4x$. On soustrait : $-x - (-4x) = 3x$. Reste partiel : $3x - 6$.

**Tour 3.** $3x / x = 3$. On a $3(x-2) = 3x - 6$. On soustrait : reste $0$.

**Résultat :** $-x^3 + 4x^2 - x - 6 = (x-2)(-x^2 + 2x + 3)$.
:::

:::erratum Quand s'arrête la division ? (note de la page 18)
**Écrit :** « Recommence l'opération jusqu'à trouver 0 ».

**Juste :** on s'arrête quand le reste est de degré plus petit que le diviseur. Il vaut 0 seulement si la division tombe juste : par $x - 1$, le même polynôme laisse un reste de $-4$.
:::

Tes notes s'arrêtent avant la fin. Il reste à factoriser $-x^2 + 2x + 3$ : $\Delta = 4 + 12 = 16$, racines $x = \dfrac{-2 \pm 4}{-2}$, soit $-1$ et $3$. Donc

$$-x^3 + 4x^2 - x - 6 = -(x-2)(x-3)(x+1)$$

Les trois racines sont $-1$, $2$ et $3$, comme sur la figure.

### Le théorème du reste

Quand on divise par $x - a$, le reste est de degré 0 : c'est un nombre $r$. On a $P(x) = q(x)(x-a) + r$. Remplace $x$ par $a$ : le premier terme s'annule, donc $P(a) = r$.

:::formule Théorème du reste et factorisation
Le reste de la division de $P(x)$ par $x - a$ vaut $P(a)$. En particulier :
$$(x - a) \text{ est un facteur de } P(x) \iff P(a) = 0$$
:::

Le symbole $\iff$ se lit « si et seulement si ». La démonstration a deux sens.

- Si $(x-a)$ est un facteur, alors $P(x) = (x-a)q(x)$, donc $P(a) = (a-a)q(a) = 0$.
- Si $P(a) = 0$, la division donne $P(x) = q(x)(x-a) + r$. En $x = a$ : $0 = r$. Le reste est nul, donc $(x-a)$ est un facteur.

:::erratum La démonstration annotée (page 20)
**Écrit :** « $P(x) = (a-a)\,q(x) = 0$ » et « $(x-a)$ ne sera pas un facteur de $P(a)$ ».

**Juste :** $P(a) = (a-a)\,q(a) = 0$, et « pas un facteur de $P(x)$ ». On remplace $x$ par $a$ partout ; $P(a)$ est un nombre, c'est $P(x)$ qu'on factorise.
:::

:::exemple Avec et sans reste
Pour $P(x) = -x^3 + 4x^2 - x - 6$ :

- $P(2) = -8 + 16 - 2 - 6 = 0$ : $(x-2)$ est un facteur.
- $P(1) = -1 + 4 - 1 - 6 = -4$ : $(x-1)$ n'est pas un facteur. La division donne $P(x) = (x-1)(-x^2+3x+2) - 4$.
:::

:::piege Le signe de a
Diviser par $x + 3$, c'est diviser par $x - (-3)$. Le reste vaut $P(-3)$, pas $P(3)$. Exemple : pour $x^3 - 2x + 5$, le reste est $-27 + 6 + 5 = -16$.
:::

### Où chercher les racines ?

La slide 21 dit que les solutions de $P(x) = 0$ sont des facteurs de $a_0$. C'est un outil pour **deviner** une première racine.

:::erratum Les racines sont des diviseurs du terme indépendant (slide 21)
**Écrit :** « Les solutions de $P(x) = 0$ sont des facteurs de $a_0$ ».

**Juste :** si $P$ a des coefficients **entiers**, toute racine **entière** de $P$ divise $a_0$. Les autres racines n'ont aucune raison de le faire : $2x - 1$ a pour racine $1/2$, et $x^2 - 2$ a pour racines $\pm\sqrt2$.
:::

Pourquoi ? Si $r$ est racine d'un polynôme de degré 3, on isole $a_0$ : $a_0 = -r\,(a_3r^2 + a_2r + a_1)$. Si tout est entier, $a_0$ est un multiple de $r$.

:::methode Factoriser un polynôme de degré 3
1. Liste les diviseurs positifs et négatifs de $a_0$.
2. Calcule $P$ en ces valeurs jusqu'à trouver $P(a) = 0$.
3. Divise $P(x)$ par $x - a$.
4. Factorise le quotient du deuxième degré avec $\Delta$.
:::

:::exemple x³ − 6x² + 11x − 6
Diviseurs de $-6$ : $\pm1, \pm2, \pm3, \pm6$. On a $P(1) = 1 - 6 + 11 - 6 = 0$. La division par $x - 1$ donne $x^2 - 5x + 6$, qui vaut $(x-2)(x-3)$. Donc $P(x) = (x-1)(x-2)(x-3)$. Les trois racines divisent bien $-6$. Leur produit vaut $6$, l'opposé de $a_0$ : le signe compte (voir ci-dessous).
:::

D'où vient ce lien ? On écrit $P$ sous forme de facteurs :

$$P(x) = a_n(x^2 + p_1x + q_1)(x^2 + p_2x + q_2)\cdots(x - p_k)(x - p_{k+1})\cdots$$

Sur la slide, le chiffre du haut dans $x_1^1$, $x_2^1$, $x_1^2$ n'est pas une puissance : c'est le numéro du facteur. Pour $x^2 + p_1x + q_1 = (x - x_1)(x - x_2)$, on trouve en développant que $q_1 = x_1x_2$ : le terme indépendant est le **produit des racines** (et $p_1$ est l'opposé de leur somme). Pour un facteur $(x - p_k)$, la racine est $p_k$ et le terme indépendant $-p_k$. En posant $x = 0$, on voit que $a_0$ vaut $a_n$ fois le produit de tous les termes indépendants.

:::erratum La formule de a₀ (slide 21)
**Écrit :** $a_0 = q_1 q_2 \cdots p_k p_{k+1} \cdots$ (et le $a_n$ barré à la main).

**Juste :** $a_0 = a_n \, q_1 q_2 \cdots (-p_k)(-p_{k+1}) \cdots$. On ne peut oublier $a_n$ que s'il vaut 1, et les signes moins des facteurs $(x - p_k)$ comptent. Exemple : $2(x-3)$ a pour terme indépendant $-6$, pas $3$.
:::

## 4.8 Les fonctions puissances
{{slides 22}}

:::def Fonction puissance
$f(x) = Ax^r$ pour $x > 0$, où $A$ et $r$ sont des constantes. L'exposant $r$ peut être n'importe quel réel : pas forcément un nombre naturel.
:::

On impose $x > 0$ pour que $x^r$ ait un sens quel que soit $r$ : $(-4)^{1/2}$ et $0^{-1}$ n'existent pas. Rappels utiles : $x^{1/2} = \sqrt{x}$, $x^{-1} = 1/x$, et $x^r = \dfrac{1}{x^{-r}}$.

Comme $1^r = 1$, toutes les courbes $y = x^r$ passent par le point $(1, 1)$. Avec une constante $A$, c'est $(1, A)$. La forme dépend de $r$ :

| Exposant | Allure de $y = x^r$ | Exemple en $x = 4$ |
|---|---|---|
| $0 < r < 1$ | croissante, de moins en moins vite | $4^{0{,}5} = 2$ |
| $r = 1$ | droite $y = x$ | $4^1 = 4$ |
| $r > 1$ | croissante, de plus en plus vite | $4^2 = 16$ |
| $r < 0$ | décroissante | $4^{-1} = 0{,}25$ |

```graph
{
  "x": [0, 3], "y": [0, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "sqrt(x)", "label": "r = 1/2", "couleur": "violet", "de": 0, "a": 3},
    {"f": "x^2", "label": "r = 2", "couleur": "vert", "de": 0, "a": 3},
    {"f": "1/x", "label": "r = −1", "couleur": "bleu", "de": 0.2, "a": 3}
  ],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}],
  "legende": "Toutes les courbes y = x^r passent par (1, 1)."
}
```

Le signe de $A$ joue aussi : avec $A < 0$, la courbe est retournée et les sens de variation s'inversent.

:::eco Rendements décroissants
Une production $Y = 10\,L^{0{,}5}$ en fonction du travail $L$ est une fonction puissance avec $0 < r < 1$. Passer de 1 à 4 travailleurs fait passer $Y$ de 10 à 20 : quatre fois plus de travail, seulement deux fois plus de production.
:::

## 4.9 Les fonctions exponentielles
{{slides 23-25}}

:::def Fonction exponentielle
$f(t) = Aa^t$, avec une base $a > 0$ constante (et $a \neq 1$, sinon la fonction est constante). La variable $t$, souvent le temps, est dans l'**exposant**.
:::

Deux propriétés à comprendre :

- $f(0) = Aa^0 = A$. La constante $A$ est la **valeur initiale**, donc $f(t) = f(0)\,a^t$.
- $f(t+1) = Aa^{t+1} = Aa^t \cdot a = a\,f(t)$. À chaque période, on **multiplie** par $a$. C'est le **facteur de croissance**.

Ainsi $f(3) = a \cdot f(2)$. Pour $A > 0$ : si $a > 1$, la fonction croît ; si $0 < a < 1$, elle décroît. Son domaine est $\mathbb{R}$ et son image $]0, +\infty[$ : une exponentielle avec $A > 0$ ne vaut jamais 0.

```graph
{
  "x": [-3, 3], "y": [0, 8], "xlabel": "t", "ylabel": "f(t)",
  "courbes": [
    {"f": "2^x", "label": "a = 2 (croissante)", "couleur": "bleu"},
    {"f": "0.5^x", "label": "a = 1/2 (décroissante)", "couleur": "rose"}
  ],
  "points": [{"x": 0, "y": 1, "label": "A = 1"}],
  "legende": "Les deux courbes coupent l'axe vertical en A et restent au-dessus de l'axe horizontal."
}
```

### Puissance ou exponentielle ?

:::piege Ne confonds pas x^a et a^x
- **Puissance** $x^2$ : la base varie, l'exposant est constant.
- **Exponentielle** $2^x$ : la base est constante, l'exposant varie.

En $x = 10$ : $10^2 = 100$, mais $2^{10} = 1024$.
:::

:::intuition Qui grandit le plus vite ?
Avec $a > 1$, l'exponentielle finit toujours par dépasser la puissance, même très grande. Compare $x^{10}$ et $2^x$. En $x = 10$, $x^{10}$ vaut 10 milliards et $2^{10}$ seulement 1024. Mais en $x = 60$, $2^{60}$ est environ deux fois plus grand que $60^{10}$, et l'écart ne fait ensuite que se creuser.
:::

### Croissance en pourcentage

Augmenter de $p\,\%$, c'est multiplier par $1 + \dfrac{p}{100}$, car $f + \dfrac{p}{100}f = \left(1 + \dfrac{p}{100}\right)f$. Une hausse de 5 % multiplie par $1{,}05$. Répétée $t$ fois, elle multiplie par $1{,}05^t$.

:::formule Croissance à taux constant
Une quantité de valeur initiale $A$ qui varie de $p\,\%$ par période vaut, après $t$ périodes,
$$f(t) = A\left(1 + \frac{p}{100}\right)^t$$
$p > 0$ : croissance. $-100 < p < 0$ : décroissance (amortissement).
:::

La slide prend $p > 0$. Ta note est juste : $p$ peut aussi être négatif. Une machine qui perd 15 % de sa valeur par an a pour facteur $0{,}85$.

:::exemple 1000 euros placés à 5 %
- Après 1 an : $1000 \cdot 1{,}05 = 1050$ euros.
- Après 2 ans : $1050 \cdot 1{,}05 = 1102{,}50$ euros.
- Après $t$ ans : $1000 \cdot 1{,}05^t$.

La deuxième année rapporte 52,50 euros et non 50 : les intérêts produisent des intérêts.
:::

:::erratum Le capital après deux ans (note de la page 25)
**Écrit :** $1050 \cdot 1{,}05 = 1112{,}25$.

**Juste :** $1050 \cdot 1{,}05 = 1102{,}50$. On ajoute à 1050 ses 5 %, soit 52,50.
:::

:::exemple La population de la slide : 5,1 millions et 3,5 % par an
On prend $t = 0$ en 1970 et $P$ en millions. Le facteur est $1{,}035$, donc
$$P(t) = 5{,}1 \cdot 1{,}035^t$$
- $P(20) = 5{,}1 \cdot 1{,}035^{20} \approx 10{,}15$ millions (année 1990).
- $P(40) \approx 20{,}19$ millions (année 2010).
- $P(60) \approx 40{,}18$ millions (année 2030).
:::

Remarque que la population double à peu près tous les 20 ans. La slide observe le taux de 3,5 % entre 1970 et 1980 seulement : prolonger jusqu'en 2030 suppose que ce taux ne change pas, ce qui est une hypothèse forte.

### Le temps de doublement

:::formule Temps de doublement
Pour $f(t) = Aa^t$ avec $A > 0$ et $a > 1$, le temps de doublement $t^*$ vérifie $Aa^{t^*} = 2A$, c'est-à-dire
$$a^{t^*} = 2, \qquad t^* = \frac{\ln 2}{\ln a}$$
Il ne dépend pas de la valeur initiale $A$.
:::

La formule avec $\ln$ vient de la section suivante. Pour la population : $t^* = \ln 2 / \ln 1{,}035 \approx 20{,}15$ ans. Pour le placement à 5 % : $\ln 2 / \ln 1{,}05 \approx 14{,}21$ ans.

## 4.10 Les fonctions logarithmes
{{slides 26-30}}

On veut résoudre des équations où l'inconnue est dans l'exposant, comme $Ae^{bx} = c$. Le nombre $e \approx 2{,}718$ est une constante mathématique, la base la plus pratique pour les exponentielles.

:::def Le logarithme naturel
Pour $a > 0$ : si $e^u = a$, alors $u = \ln a$.

$\ln a$ est **l'exposant** auquel il faut élever $e$ pour obtenir $a$. Par conséquent $e^{\ln a} = a$.
:::

Deux remarques de la slide :

- $e^u$ est strictement croissante : elle prend chaque valeur positive une seule fois. Donc $\ln a$ est défini sans ambiguïté.
- $e^u$ est toujours strictement positif. Donc $\ln$ d'un nombre négatif ou nul **n'existe pas**.

Exemple : $e^x = 4$ donne $x = \ln 4 \approx 1{,}386$.

### L'exemple 1 de la slide, résolu

:::exemple Cinq logarithmes
1. $\ln 1 = 0$, parce que $e^0 = 1$.
2. $\ln e = 1$, parce que $e^1 = e$.
3. $\ln(1/e) = -1$, parce que $e^{-1} = 1/e$.
4. $\ln 4 \approx 1{,}386$, parce que $e^{1{,}386} \approx 4$.
5. $\ln(-6)$ n'existe pas : aucune puissance de $e$ n'est négative.
:::

:::erratum « ln 1 = e⁰ = 1 » (note de la page 26)
**Écrit :** $\ln 1 = e^0 = 1$, $\ln e = e^1 = e$, et de même $\ln(1/e) = e^{-1} = 1/e$, $\ln 4 = e^{1{,}39} = 4$.

**Juste :** $\ln 1 = 0$ **parce que** $e^0 = 1$ ; $\ln e = 1$ parce que $e^1 = e$ ; $\ln(1/e) = -1$ ; $\ln 4 \approx 1{,}39$. Le logarithme est l'**exposant**, pas le résultat de la puissance.
:::

### Les propriétés de ln

:::formule Propriétés du logarithme naturel
Pour $x > 0$ et $y > 0$, et $p$ réel :
$$\ln(xy) = \ln x + \ln y \qquad \ln\frac{x}{y} = \ln x - \ln y$$
$$\ln x^p = p\ln x \qquad \ln 1 = 0 \qquad \ln e = 1$$
$$\ln e^x = x \ \ (x \text{ réel}) \qquad e^{\ln x} = x \ \ (x > 0)$$
:::

Les démonstrations viennent toutes des règles des puissances. On part de $x = e^{\ln x}$ et $y = e^{\ln y}$.

- **Produit.** $xy = e^{\ln x} e^{\ln y} = e^{\ln x + \ln y}$. L'exposant qui donne $xy$ est donc $\ln x + \ln y$.
- **Quotient.** $\dfrac xy = \dfrac{e^{\ln x}}{e^{\ln y}} = e^{\ln x - \ln y}$.
- **Puissance.** $x^p = (e^{\ln x})^p = e^{p\ln x}$.
- **$\ln e^x = x$.** Avec la règle de puissance : $\ln e^x = x \ln e = x$.

:::piege Les fausses règles
$\ln(x+y)$ **n'est pas** $\ln x + \ln y$. Avec $x = y = 1$ : $\ln 2 \approx 0{,}69$ mais $\ln 1 + \ln 1 = 0$.

De même $\dfrac{\ln x}{\ln y}$ n'est pas $\ln x - \ln y$, et $(\ln x)^2$ n'est pas $2\ln x$.
:::

### Résoudre A·e^(bx) = c

:::methode Sortir l'inconnue de l'exposant
1. Isole l'exponentielle : $e^{bx} = c/A$.
2. Vérifie que $c/A > 0$. Sinon il n'y a pas de solution.
3. Prends le $\ln$ des deux côtés : $bx = \ln(c/A)$.
4. Divise par $b$ (non nul) : $x = \dfrac{\ln(c/A)}{b}$.
:::

:::exemple Deux équations
- $3e^{2x} = 12$ : $e^{2x} = 4$, donc $2x = \ln 4$ et $x = \dfrac{\ln 4}{2} = \ln 2 \approx 0{,}693$.
- $a^{t} = 2$ (temps de doublement) : $\ln a^t = \ln 2$, donc $t \ln a = \ln 2$ et $t = \dfrac{\ln 2}{\ln a}$.
:::

### Le graphique de ln

La fonction $g(x) = \ln x$ se construit à partir de $e^u$ : on part d'une hauteur $x$ sur l'axe vertical, on va jusqu'à la courbe, on descend : on lit $u = \ln x$. Les fonctions $e^x$ et $\ln x$ sont **réciproques** : chacune défait l'autre. Dire $b = e^a$, c'est dire $a = \ln b$ : si $(a, b)$ est sur une courbe, $(b, a)$ est sur l'autre. Échanger les coordonnées, c'est refléter le point par rapport à la droite $y = x$. Leurs graphiques sont donc symétriques par rapport à cette droite.

```graph
{
  "x": [-3, 4], "y": [-3, 4], "xlabel": "x", "ylabel": "y", "orthonorme": true,
  "courbes": [
    {"f": "exp(x)", "label": "y = eˣ", "couleur": "bleu"},
    {"f": "ln(x)", "label": "y = ln x", "couleur": "rose", "de": 0.05, "a": 4},
    {"f": "x", "label": "y = x", "couleur": "gris", "pointille": true}
  ],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}, {"x": 1, "y": 0, "label": "(1, 0)"}],
  "legende": "ln est le reflet de l'exponentielle par rapport à la droite y = x."
}
```

À retenir sur ce graphique : $D_{\ln} = \, ]0, +\infty[$, $Im_{\ln} = \mathbb{R}$, la courbe est strictement croissante, elle passe par $(1, 0)$, est négative entre 0 et 1, et monte de plus en plus lentement.

### Le logarithme en base a

:::def Logarithme de x en base a
Pour $a > 0$, $a \neq 1$ et $x > 0$ : si $a^u = x$, alors $u = \log_a x$.
:::

$\log_a x$ est l'exposant qu'il faut donner à $a$ pour obtenir $x$. Ainsi $\log_2 8 = 3$ car $2^3 = 8$, et $\log_{10} 1000 = 3$. Le logarithme naturel est le cas $a = e$.

:::erratum La condition a ≠ 1 (slide 29)
**Écrit :** « où $a > 0$ et $x > 0$ ».

**Juste :** il faut aussi $a \neq 1$. Comme $1^u = 1$ pour tout $u$, l'équation $1^u = x$ n'a pas de solution unique ; et la formule $\ln x / \ln a$ diviserait par $\ln 1 = 0$.
:::

:::formule Propriétés du logarithme en base a
Pour $a > 0$, $a \neq 1$, et $x, y > 0$ :
$$a^{\log_a x} = x \qquad \log_a x = \frac{\ln x}{\ln a}$$
$$\log_a(xy) = \log_a x + \log_a y \qquad \log_a\frac xy = \log_a x - \log_a y$$
$$\log_a x^p = p\log_a x \qquad \log_a 1 = 0 \qquad \log_a a = 1$$
:::

Les démonstrations :

- $a^{\log_a x} = x$ : c'est la définition même.
- **Changement de base** : on prend le $\ln$ de $a^{\log_a x} = x$. Cela donne $\log_a x \cdot \ln a = \ln x$, puis on divise par $\ln a \neq 0$.
- **Produit, quotient, puissance** : on divise les propriétés de $\ln$ par $\ln a$.
- $\log_a 1 = \dfrac{\ln 1}{\ln a} = \dfrac{0}{\ln a} = 0$ et $\log_a a = \dfrac{\ln a}{\ln a} = 1$.

:::erratum a puissance log_a x (note de la page 30)
**Écrit :** $a^{\log_a x} = \dfrac{\ln x}{\ln a}$.

**Juste :** $a^{\log_a x} = x$, et séparément $\log_a x = \dfrac{\ln x}{\ln a}$. La suite de ta page démontre bien la seconde formule.
:::

:::erratum Le zéro au dénominateur (note de la page 30)
**Écrit :** $\log_a 1 = \dfrac{\ln 1}{\ln a} = \dfrac{\ln 1}{0} = 0$.

**Juste :** $\log_a 1 = \dfrac{\ln 1}{\ln a} = \dfrac{0}{\ln a} = 0$. C'est le **numérateur** qui vaut 0. On ne peut jamais diviser par 0.
:::

:::exemple Avec la calculatrice
Pour $\log_2 10$, tape $\ln 10 / \ln 2 \approx 3{,}322$. Contrôle : $2^3 = 8$ et $2^4 = 16$, le résultat est bien entre 3 et 4.
:::

## À retenir

- Une fonction associe à chaque $x$ de son domaine **une seule** valeur $f(x)$.
- Domaine : dénominateur $\neq 0$, sous une racine carrée $\geq 0$, dans un $\ln$ $> 0$.
- Droite : $y - y_1 = a(x - x_1)$ avec $a = \dfrac{y_2 - y_1}{x_2 - x_1}$.
- Équilibre de marché : on pose offre = demande.
- Parabole : sommet en $-b/(2a)$, nombre de racines donné par le signe de $\Delta = b^2 - 4ac$.
- Un polynôme de degré $n$ a au maximum $n$ racines réelles ; $(x-a)$ est un facteur si et seulement si $P(a) = 0$.
- Puissance $x^r$ : la base varie. Exponentielle $a^x$ : l'exposant varie.
- Croissance de $p\,\%$ par période : $A(1 + p/100)^t$.
- $\ln$ est la réciproque de $e^x$ : il transforme produits en sommes et puissances en produits.
- $\log_a x = \ln x / \ln a$.

**Tu dois savoir faire :**

- trouver un domaine et une image ;
- écrire l'équation d'une droite à partir d'un point et d'une pente, ou de deux points ;
- résoudre un système et le représenter, hachurer un ensemble de budget ;
- étudier une parabole et factoriser un trinôme ;
- poser une division de polynômes ;
- modéliser une croissance et calculer un temps de doublement ;
- résoudre une équation exponentielle ou logarithmique.
