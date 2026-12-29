## 8.1 Approche intuitive
{{slides 2}}

Une fonction peut monter de deux façons. Elle peut monter de moins en moins vite, comme la production d'un champ quand tu ajoutes des ouvriers. Ou monter de plus en plus vite, comme un capital placé à intérêts composés. La concavité et la convexité décrivent cette **courbure**. Elle ne dit pas si la fonction monte ou descend : elle dit comment la pente évolue.

L'outil de la slide est le **segment** qui joint deux points du graphe. On l'appelle une **corde** ; la droite entière qui le prolonge est une **sécante**. Choisis deux points sur le graphe de la fonction et relie-les par un trait droit.

- Si le graphe passe toujours **sous** la corde (ou sur elle), quelle que soit la paire de points, la fonction est **convexe**. Elle a une forme de bol.
- Si le graphe passe toujours **au-dessus** de la corde (ou sur elle), la fonction est **concave**. Elle a une forme de cloche, ou de voûte.

Attention au sens de la phrase : la slide parle de la position du **segment**. « Convexe » veut dire segment au-dessus du graphe. « Concave » veut dire segment en dessous du graphe.

```graph
{
  "x": [-2.5, 3], "y": [-0.5, 6.5], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "x^2", "label": "y = x² (convexe)", "couleur": "bleu"}],
  "segments": [{"de": [-1, 1], "a": [2, 4], "couleur": "rose"}],
  "points": [{"x": -1, "y": 1, "label": "A"}, {"x": 2, "y": 4, "label": "B"}],
  "legende": "Fonction convexe : la corde [AB] est au-dessus du graphe."
}
```

```graph
{
  "x": [-2.5, 3], "y": [-6.5, 1.5], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "-(x^2)", "label": "y = -x² (concave)", "couleur": "vert"}],
  "segments": [{"de": [-1, -1], "a": [2, -4], "couleur": "rose"}],
  "points": [{"x": -1, "y": -1, "label": "A"}, {"x": 2, "y": -4, "label": "B"}],
  "legende": "Fonction concave : la corde [AB] est en dessous du graphe."
}
```

:::intuition Un truc pour ne pas confondre
Convexe : le graphe « retient l'eau », comme un bol ($x^2$). Concave : le graphe « laisse couler l'eau », comme une voûte ($-x^2$). Retiens les deux modèles : $x^2$ est convexe, $-x^2$ est concave.
:::

« Chaque segment » veut dire : chaque segment **qui joint deux points du graphe**. Il a le droit de toucher le graphe (il le fait toujours à ses deux extrémités).

## 8.2 Définitions
{{slides 3-7}}

### Ce que veut dire λ

La définition utilise une lettre grecque, $\lambda$ (« lambda »). C'est un nombre entre $0$ et $1$. Il sert de **poids**.

L'expression $\lambda a + (1-\lambda)b$ est une **moyenne pondérée** de $a$ et $b$. Le poids de $a$ est $\lambda$, le poids de $b$ est $1-\lambda$, et les deux poids font $1$.

| $\lambda$ | point obtenu | position |
|---|---|---|
| $1$ | $a$ | à l'extrémité $a$ |
| $0{,}75$ | $0{,}75a + 0{,}25b$ | au quart du chemin en partant de $a$ |
| $0{,}5$ | $(a+b)/2$ | au milieu |
| $0$ | $b$ | à l'extrémité $b$ |

Quand $\lambda$ parcourt $[0, 1]$, le point parcourt tout l'intervalle entre $a$ et $b$. Note bien : un $\lambda$ **grand** rapproche du point $a$.

La définition compare alors deux hauteurs au même endroit $\bar{x} = \lambda a + (1-\lambda)b$ :

- $f(\bar{x})$ : la hauteur **du graphe** ;
- $\lambda f(a) + (1-\lambda) f(b)$ : la hauteur **de la corde**. C'est la même moyenne pondérée, mais appliquée aux images.

:::def Fonction concave et fonction convexe
Soit $f$ définie sur un intervalle $I$. Pour tous $a, b$ dans $I$ et tout $\lambda$ dans $[0, 1]$ :

- $f$ est **concave** si $f(\lambda a + (1-\lambda) b) \ge \lambda f(a) + (1-\lambda) f(b)$ (graphe au-dessus de la corde) ;
- $f$ est **convexe** si $f(\lambda a + (1-\lambda) b) \le \lambda f(a) + (1-\lambda) f(b)$ (graphe en dessous de la corde).

Elle est **strictement** concave (convexe) si l'inégalité est stricte ($>$ ou $<$) dès que $a \ne b$ et $0 < \lambda < 1$.
:::

La slide note $c$ et $d$ les deux points dans la définition de la convexité. Ce ne sont que des noms : la formule est la même, seul le sens de l'inégalité change.

:::exemple Un calcul complet avec une fonction concave
Prends $f(x) = \sqrt{x}$, $a = 1$, $b = 9$ et $\lambda = 0{,}25$.

1. Le point intermédiaire : $\bar{x} = 0{,}25 \times 1 + 0{,}75 \times 9 = 0{,}25 + 6{,}75 = 7$.
2. La hauteur du graphe : $f(7) = \sqrt{7} \approx 2{,}646$.
3. Les images des extrémités : $f(1) = 1$ et $f(9) = 3$.
4. La hauteur de la corde : $0{,}25 \times 1 + 0{,}75 \times 3 = 2{,}5$.
5. Comparaison : $2{,}646 \ge 2{,}5$. Le graphe est au-dessus de la corde, comme attendu pour une fonction concave.
:::

```graph
{
  "x": [0, 10], "y": [0, 3.8], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "sqrt(x)", "label": "y = √x", "couleur": "bleu"}],
  "segments": [
    {"de": [1, 1], "a": [9, 3], "couleur": "rose"},
    {"de": [7, 0], "a": [7, 2.6458], "pointille": true, "couleur": "gris"}
  ],
  "points": [{"x": 1, "y": 1, "label": "A"}, {"x": 9, "y": 3, "label": "B"}, {"x": 7, "y": 2.6458, "label": "graphe"}, {"x": 7, "y": 2.5}],
  "legende": "En x = 7, le graphe (≈ 2,646) est un peu plus haut que la corde (2,5)."
}
```

Un seul calcul ne **prouve** pas la concavité : la définition exige l'inégalité pour **tous** les $a$, $b$, $\lambda$. En revanche, un seul cas qui la viole suffit à prouver que la fonction n'est **pas** concave.

:::exemple Prouver que x² est convexe avec la définition
Il faut comparer $\lambda c^2 + (1-\lambda) d^2$ (corde) et $(\lambda c + (1-\lambda) d)^2$ (graphe). Développe la différence corde moins graphe :

1. Le carré vaut $\lambda^2 c^2 + 2\lambda(1-\lambda)cd + (1-\lambda)^2 d^2$.
2. Termes en $c^2$ : $\lambda - \lambda^2 = \lambda(1-\lambda)$. Termes en $d^2$ : $(1-\lambda) - (1-\lambda)^2 = \lambda(1-\lambda)$.
3. Il reste $\lambda(1-\lambda)(c^2 - 2cd + d^2)$, donc :

$$\lambda c^2 + (1-\lambda) d^2 - (\lambda c + (1-\lambda) d)^2 = \lambda(1-\lambda)(c-d)^2$$

Le membre de droite est un produit de nombres positifs ou nuls. La corde est donc au-dessus : $x^2$ est convexe. Elle est même strictement convexe, car ce produit est strictement positif si $c \ne d$ et $0<\lambda<1$. Avec $c=1$, $d=5$, $\lambda = 0{,}5$ : graphe $3^2 = 9$, corde $(1+25)/2 = 13$, différence $4$.
:::

:::piege Le cas des droites
Pour $f(x) = mx + p$, graphe et corde sont confondus : il y a égalité partout. Une fonction affine est donc à la fois concave **et** convexe, mais ni strictement concave, ni strictement convexe.
:::

Les figures 8.2.1 et 8.2.2 de la slide montrent exactement ton calcul : un point $\bar{x}$ entre les extrémités, la hauteur du graphe $f(\bar{x})$ et la hauteur de la corde.

### Les quatre formes

La courbure (concave ou convexe) et le sens de variation (croissante ou décroissante) sont deux informations indépendantes. Il y a donc quatre formes.

```graph
{
  "x": [0, 4], "y": [0, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "1.8*sqrt(x)", "label": "croissante et concave", "couleur": "bleu"}],
  "graduations": false,
  "legende": "Croissante et concave : elle monte de moins en moins vite (y = 1,8√x)."
}
```

```graph
{
  "x": [0, 4], "y": [0, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "3.6-0.2*x^2", "label": "décroissante et concave", "couleur": "vert"}],
  "graduations": false,
  "legende": "Décroissante et concave : elle descend de plus en plus vite."
}
```

```graph
{
  "x": [0, 4], "y": [0, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "0.2*x^2+0.4", "label": "croissante et convexe", "couleur": "orange"}],
  "graduations": false,
  "legende": "Croissante et convexe : elle monte de plus en plus vite."
}
```

```graph
{
  "x": [0, 4], "y": [0, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "3.6*exp(-0.8*x)+0.2", "label": "décroissante et convexe", "couleur": "violet"}],
  "graduations": false,
  "legende": "Décroissante et convexe : elle descend de moins en moins vite."
}
```

:::eco Deux exemples réels
- **Production de blé** (fig. 8.2.7) : la récolte dépend de la quantité d'engrais azoté $N$. Elle augmente de moins en moins, atteint un maximum en $N_0$, puis baisse. La courbe est **concave** du début à la fin, alors qu'elle est d'abord croissante puis décroissante.
- **Population mondiale** (fig. 8.2.8) : de 1500 à 2000, la courbe monte de plus en plus vite. Elle est **croissante et convexe** sur la période représentée.
:::

```graph
{
  "x": [0, 260], "y": [0, 60], "xlabel": "N", "ylabel": "Y",
  "courbes": [{"f": "43-0.0017*(x-175)^2", "label": "récolte de blé", "couleur": "bleu", "de": 25, "a": 250}],
  "segments": [{"de": [175, 0], "a": [175, 43], "pointille": true, "couleur": "gris"}],
  "textes": [{"x": 180, "y": 4, "t": "N₀"}],
  "legende": "Concave : montée de moins en moins forte, maximum en N₀, puis baisse."
}
```

```graph
{
  "x": [1500, 2000], "y": [0, 6], "xlabel": "année", "ylabel": "milliards",
  "courbes": [{"f": "0.08*exp(0.0087*(x-1500))", "label": "population", "couleur": "rose", "de": 1500, "a": 1980}],
  "legende": "Croissante et convexe : chaque siècle ajoute plus de monde que le précédent (allure schématique)."
}
```

### Caractérisation par la pente de la sécante

Voici une deuxième façon de reconnaître la courbure. On note $s(a, b)$ la pente de la droite qui joint les points du graphe d'abscisses $a$ et $b$ (avec $a \ne b$) :

$$s(a,b) = \frac{f(a) - f(b)}{a - b}$$

C'est la formule « différence des $y$ divisée par différence des $x$ ». Maintenant, **fixe** $a$ et fais varier l'autre point $x$. Tu obtiens une fonction $x \mapsto s(a, x)$, définie pour $x \ne a$. On regarde si elle monte ou descend.

:::formule Caractérisation par la pente de la sécante
Pour $a$ quelconque fixé dans $I$, avec $s(a,x) = \frac{f(x)-f(a)}{x-a}$ ($x \ne a$) :

- $f$ est (strictement) **concave** sur $I$ si et seulement si $s(a,x)$ est (strictement) **décroissante** en $x$, pour tout $a$ ;
- $f$ est (strictement) **convexe** sur $I$ si et seulement si $s(a,x)$ est (strictement) **croissante** en $x$, pour tout $a$.
:::

« Si et seulement si » signifie que ça marche dans les deux sens : c'est une autre définition, équivalente à la première.

:::intuition Pourquoi
Pose-toi au point $a$ et vise un second point du graphe qui se déplace vers la droite. Sur un bol (convexe), tu dois lever le regard de plus en plus : la pente de ta ligne de visée augmente. Sur une voûte (concave), tu dois le baisser : la pente diminue.
:::

**Le lien avec la définition.** Prends $f$ convexe et $a < x < y$. Le graphe en $x$ est sous la corde qui va de $a$ à $y$ : $f(x) \le f(a) + s(a,y)(x-a)$. Soustrais $f(a)$ et divise par $x - a > 0$ : il reste $s(a,x) \le s(a,y)$. La pente est donc croissante.

:::exemple Deux pentes calculées
Avec $f(x) = x^2$ et $a = 1$ : $s(1,x) = \frac{x^2 - 1}{x - 1} = x + 1$. C'est une fonction croissante de $x$, donc $x^2$ est convexe (le calcul marche pareil pour tout $a$ : $s(a,x) = x + a$).

Avec $f(x) = \sqrt{x}$ et $a = 1$ : $s(1,x) = \frac{\sqrt{x}-1}{x-1} = \frac{1}{\sqrt{x}+1}$, car $x - 1 = (\sqrt{x}-1)(\sqrt{x}+1)$. Elle est décroissante : $0{,}5$ près de $x=1$, puis $\frac13$ en $x = 4$ et $0{,}25$ en $x = 9$. Cohérent avec une fonction concave.
:::

## 8.3 Propriétés générales
{{slides 8-10}}

Ces propriétés permettent de conclure sans revenir à la définition ni calculer de dérivée. Tu reconnais des briques connues et tu regardes comment on les assemble.

### Multiplier par une constante

:::formule Multiplication par une constante
Si $k > 0$, la fonction $k f$ garde la courbure de $f$ (concave reste concave, convexe reste convexe). Si $k < 0$, la courbure s'inverse (concave devient convexe et inversement). La propriété vaut aussi pour la version stricte.
:::

La slide note la constante $a$. **Pourquoi** : on multiplie les deux membres de l'inégalité de la définition par $k$. Une inégalité change de sens quand on multiplie par un nombre négatif. Si $k = 0$, la fonction est nulle : elle est à la fois concave et convexe.

Exemple : $\ln x$ est concave sur $]0, +\infty[$. Donc $5\ln x$ est concave et $-2\ln x$ est convexe.

### La somme

:::formule Somme de fonctions concaves ou convexes
Sur un même intervalle $I$ : la somme de deux fonctions concaves est concave ; la somme de deux fonctions convexes est convexe. Si l'une des deux est strictement concave (convexe), la somme l'est aussi.
:::

**Pourquoi** : on écrit l'inégalité de la définition pour $f$, puis pour $g$, et on additionne membre à membre. Deux inégalités de même sens s'additionnent.

Exemple : $x^2 + e^x$ est convexe (deux convexes). $\sqrt{x} - x^2$ est concave sur $[0, +\infty[$, car $\sqrt{x}$ est concave et $-x^2$ aussi.

:::piege Concave plus convexe
Si tu additionnes une fonction concave et une fonction convexe, la règle ne dit **rien**. Exemple : $x^3 - 3x^2$ n'est ni concave ni convexe sur $\mathbb{R}$. Il faut alors la dérivée seconde. Même prudence pour le **produit** : aucune règle générale.
:::

### Minimum et maximum

La fonction $h(x) = \min\{f(x), g(x)\}$ prend, en chaque $x$, la plus petite des deux valeurs. Son graphe suit la courbe la plus basse. La fonction $\max\{f(x), g(x)\}$ suit la courbe la plus haute.

:::erratum Min et max ne se comportent pas pareil
La slide 8 écrit que si $f$ et $g$ sont concaves (convexes), alors $\min\{f,g\}$ **et** $\max\{f,g\}$ sont concaves (convexes). C'est faux tel quel. La règle juste est : le **min** de deux fonctions **concaves** est concave ; le **max** de deux fonctions **convexes** est convexe. Le max de deux concaves peut ne pas être concave, et le min de deux convexes peut ne pas être convexe (contre-exemples ci-dessous).
:::

:::formule Min et max : les deux seules règles vraies
- $\min\{f, g\}$ de deux fonctions **concaves** est **concave**.
- $\max\{f, g\}$ de deux fonctions **convexes** est **convexe**.

Les deux autres combinaisons ne sont pas garanties.
:::

**Preuve pour le min de deux concaves.** Soit $h = \min\{f, g\}$, $z = \lambda a + (1-\lambda) b$. Comme $f$ est concave et que $f \ge h$ partout :

$$f(z) \ge \lambda f(a) + (1-\lambda) f(b) \ge \lambda h(a) + (1-\lambda) h(b)$$

Le même raisonnement donne $g(z) \ge \lambda h(a) + (1-\lambda) h(b)$. Or $h(z)$ est égal à $f(z)$ ou à $g(z)$. Donc $h(z) \ge \lambda h(a) + (1-\lambda) h(b)$ : $h$ est concave. Pour le max de deux convexes, on retourne toutes les inégalités (ou on remarque que $\max\{f,g\} = -\min\{-f,-g\}$).

:::exemple Contre-exemple 1 : un max de deux concaves qui n'est pas concave
Prends $f(x) = -(x-1)^2$ et $g(x) = -(x+1)^2$, toutes deux concaves. Soit $h = \max\{f, g\}$.

- En $x = -1$ : $f = -4$, $g = 0$, donc $h(-1) = 0$.
- En $x = 1$ : $f = 0$, $g = -4$, donc $h(1) = 0$.
- En $x = 0$ (milieu) : $f = g = -1$, donc $h(0) = -1$.

La corde entre les points d'abscisses $-1$ et $1$ est à la hauteur $0$. Le graphe est à $-1$, **en dessous** de la corde. Donc $h$ n'est pas concave.
:::

```graph
{
  "x": [-2.5, 2.5], "y": [-4, 1], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "max(-((x-1)^2), -((x+1)^2))", "label": "h = max(f, g)", "couleur": "bleu"}
  ],
  "segments": [{"de": [-1, 0], "a": [1, 0], "couleur": "rose"}],
  "points": [{"x": -1, "y": 0}, {"x": 1, "y": 0}, {"x": 0, "y": -1, "label": "h(0) = -1"}],
  "legende": "Deux bosses : la corde passe au-dessus du creux, le max n'est pas concave."
}
```

:::exemple Contre-exemple 2 : un min de deux convexes qui n'est pas convexe
Prends $f(x) = (x-1)^2$ et $g(x) = (x+1)^2$, toutes deux convexes. Soit $m = \min\{f, g\}$.

- $m(-1) = 0$ et $m(1) = 0$.
- $m(0) = 1$.

La corde entre $-1$ et $1$ est à la hauteur $0$. Le graphe est à $1$, **au-dessus** de la corde. Donc $m$ n'est pas convexe.
:::

```graph
{
  "x": [-2.5, 2.5], "y": [-1, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "min((x-1)^2, (x+1)^2)", "label": "m = min(f, g)", "couleur": "violet"}
  ],
  "segments": [{"de": [-1, 0], "a": [1, 0], "couleur": "rose"}],
  "points": [{"x": -1, "y": 0}, {"x": 1, "y": 0}, {"x": 0, "y": 1, "label": "m(0) = 1"}],
  "legende": "La bosse centrale dépasse la corde : le min n'est pas convexe."
}
```

```graph
{
  "x": [-1, 5], "y": [-2, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x", "label": "f", "couleur": "gris", "pointille": true},
    {"f": "4-x", "label": "g", "couleur": "orange", "pointille": true},
    {"f": "min(x, 4-x)", "label": "min(f, g)", "couleur": "bleu"}
  ],
  "legende": "Cas vrai : le min de deux fonctions concaves (ici deux droites) forme un toit, concave."
}
```

:::eco Le minimum en économie
Une technologie à proportions fixes produit $Q = \min\{2K, L\}$ : avec $K$ machines et $L$ travailleurs, c'est le facteur le plus rare qui limite. À $K$ fixé, $Q$ est un min de deux fonctions affines, donc concave en $L$ : la production suit $L$, puis plafonne.
:::

### La composée

On applique d'abord $f$, puis $g$ au résultat : $h(x) = g(f(x))$.

:::formule Courbure d'une composée
Soit $f$ définie sur un intervalle $I$ et $g$ définie sur l'ensemble image de $f$.

- $f$ concave et $g$ **croissante** et concave : $g(f(x))$ est concave.
- $f$ convexe et $g$ **croissante** et convexe : $g(f(x))$ est convexe.
:::

**Preuve avec la dérivée seconde** (quand $f$ et $g$ sont deux fois dérivables). Par la règle de dérivation en chaîne, $h'(x) = g'(f(x))\, f'(x)$. On dérive encore, avec la règle du produit :

$$h''(x) = g''(f(x))\,[f'(x)]^2 + g'(f(x))\, f''(x)$$

Cas concave : $g'' \le 0$ et $[f']^2 \ge 0$, donc le premier terme est $\le 0$. $g' \ge 0$ ($g$ croissante) et $f'' \le 0$, donc le second est $\le 0$. La somme est $\le 0$ : $h$ est concave. Le cas convexe est identique avec les signes retournés pour $f''$ et $g''$.

:::exemple Deux composées
- $e^{x^2}$ : $f(x) = x^2$ est convexe, $g(u) = e^u$ est croissante et convexe. La composée est **convexe**.
- $\sqrt{4 - x^2}$ sur $[-2, 2]$ : $f(x) = 4 - x^2$ est concave, $g(u) = \sqrt{u}$ est croissante et concave. La composée est **concave** (c'est un demi-cercle).
:::

:::piege La condition « g croissante » est indispensable
Prends $f(x) = x^2$ (convexe) et $g(u) = e^{-u}$ (convexe mais **décroissante**). La composée $e^{-x^2}$ est la courbe en cloche : elle est concave près de $0$ et convexe loin de $0$. La règle ne s'applique pas.
:::

### Les réciproques

La **réciproque** $f^{-1}$ défait ce que fait $f$ : si $y = f(x)$, alors $x = f^{-1}(y)$. Elle existe quand $f$ est strictement croissante ou strictement décroissante. Son graphe est le symétrique de celui de $f$ par rapport à la droite $y = x$.

:::formule Courbure d'une réciproque
| $f$ | $f^{-1}$ |
|---|---|
| croissante et concave | croissante et **convexe** |
| croissante et convexe | croissante et **concave** |
| décroissante et concave | décroissante et concave |
| décroissante et convexe | décroissante et convexe |

Croissante : la courbure s'inverse. Décroissante : la courbure se conserve.
:::

**Pourquoi** (si $f$ est deux fois dérivable et $f' \ne 0$) : on part de $f^{-1}(f(x)) = x$ et on dérive deux fois.

1. Première fois : $(f^{-1})'(f(x))\, f'(x) = 1$, donc $(f^{-1})'(f(x)) = 1/f'(x)$.
2. Seconde fois, avec la formule de $h''$ des composées : $(f^{-1})''(f(x))\,[f'(x)]^2 + (f^{-1})'(f(x))\, f''(x) = 0$.
3. On remplace $(f^{-1})'(f(x))$ par $1/f'(x)$ et on isole, avec $y = f(x)$ :

$$(f^{-1})''(y) = -\frac{f''(x)}{[f'(x)]^3}$$

Si $f' > 0$, le dénominateur est positif : le signe de la dérivée seconde est l'opposé de celui de $f''$. Si $f' < 0$, le dénominateur est négatif : les deux signes moins se compensent et le signe reste celui de $f''$.

:::exemple e^x et ln x
$e^x$ est croissante et convexe. Sa réciproque $\ln x$ est croissante et concave. En dérivées : $(e^x)'' = e^x > 0$ et $(\ln x)'' = -1/x^2 < 0$.
:::

```graph
{
  "x": [-3, 4], "y": [-3, 4], "xlabel": "x", "ylabel": "y", "orthonorme": true,
  "courbes": [
    {"f": "exp(x)", "label": "eˣ (convexe)", "couleur": "bleu"},
    {"f": "ln(x)", "label": "ln x (concave)", "couleur": "rose"},
    {"f": "x", "label": "y = x", "couleur": "gris", "pointille": true}
  ],
  "legende": "Les deux courbes sont symétriques par rapport à y = x : le bol devient voûte."
}
```

Les trois autres lignes du tableau :

- $\sqrt{x}$ (croissante, concave) a pour réciproque $x^2$ sur $[0, +\infty[$ (croissante, convexe).
- $4 - x^2$ sur $[0, +\infty[$ (décroissante, concave) a pour réciproque $\sqrt{4-y}$ (décroissante, concave).
- $e^{-x}$ (décroissante, convexe) a pour réciproque $-\ln y$ (décroissante, convexe).

:::eco Production et coût
Si la production $Q = f(L)$ est croissante et concave (rendements décroissants), alors le travail nécessaire $L = f^{-1}(Q)$ est croissant et **convexe** : chaque unité en plus demande plus de travail que la précédente. Voilà pourquoi des rendements décroissants donnent un coût convexe.
:::

## 8.4 Tests de la dérivée première
{{slides 11-14}}

Jusqu'ici on comparait le graphe à des cordes. Ici on le compare à des droites qui le **touchent** en un point.

### Supergradients et sous-gradients

Une droite de pente $p$ passant par le point $(a, f(a))$ a pour équation $y = f(a) + p(x - a)$.

:::def Supergradient et sous-gradient
Soit $f$ sur un intervalle $I$, $a \in I$ et $p$ un réel.

- $p$ est un **supergradient** de $f$ en $a$ si $f(x) \le f(a) + p(x-a)$ pour tout $x \in I$ : la droite est partout **au-dessus** du graphe.
- $p$ est un **sous-gradient** de $f$ en $a$ si $f(x) \ge f(a) + p(x-a)$ pour tout $x \in I$ : la droite est partout **en dessous** du graphe.
:::

Moyen mnémotechnique : **super** = la droite est au-dessus ; **sous** = la droite est en dessous. Un supergradient est un **nombre** (la pente), pas la droite.

La figure de la slide 12 montre une courbe concave et, au point d'abscisse $a$, une droite qui la touche et reste au-dessus.

```graph
{
  "x": [0, 9], "y": [0, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "sqrt(x)", "label": "y = √x", "couleur": "bleu"},
    {"f": "1+x/4", "label": "y = 1 + x/4", "couleur": "rose"}
  ],
  "points": [{"x": 4, "y": 2, "label": "a = 4"}],
  "legende": "La pente 1/4 est un supergradient de √x en 4 : la droite reste au-dessus."
}
```

:::exemple Vérifier un supergradient
Pour $f(x) = \sqrt{x}$ en $a = 4$ : $f(4) = 2$ et $f'(4) = \frac{1}{2\sqrt{4}} = \frac14$. La droite est $y = 2 + \frac14(x-4) = 1 + \frac{x}{4}$. On vérifie :

$$1 + \frac{x}{4} - \sqrt{x} = \frac{(\sqrt{x}-2)^2}{4} \ge 0$$

La droite est au-dessus pour tout $x \ge 0$ : $\frac14$ est bien un supergradient.
:::

:::exemple |x| en 0 : une infinité de sous-gradients
$f(x) = |x|$ a un coin en $0$ : pas de dérivée. On cherche les $p$ tels que $|x| \ge px$ pour tout $x$.

- Pour $x > 0$ : $x \ge px$ donne $p \le 1$.
- Pour $x < 0$ : $-x \ge px$. On divise par $x$, négatif, donc on retourne : $-1 \le p$.

Les sous-gradients en $0$ sont **tous les $p$ de $[-1, 1]$**. Il n'y a aucun supergradient en $0$ : $|x| \le px$ demanderait à la fois $p \ge 1$ et $p \le -1$.
:::

```graph
{
  "x": [-3, 3], "y": [-2, 3], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "abs(x)", "label": "y = |x|", "couleur": "bleu"},
    {"f": "0.5*x", "label": "p = 0,5", "couleur": "rose", "pointille": true},
    {"f": "-0.7*x", "label": "p = -0,7", "couleur": "vert", "pointille": true},
    {"f": "0*x", "label": "p = 0", "couleur": "orange", "pointille": true}
  ],
  "points": [{"x": 0, "y": 0}],
  "legende": "Plusieurs droites passent sous le coin : chaque pente entre -1 et 1 convient."
}
```

### Lien avec la dérivée

:::formule Dérivée, supergradient, sous-gradient
Soit $f$ dérivable en un point $a$ **intérieur** à $I$. Si $f$ est concave, $f'(a)$ est un supergradient en $a$. Si $f$ est convexe, $f'(a)$ est un sous-gradient en $a$.

Réciproquement : si $f$ a un supergradient en chaque point de $I$, elle est concave ; si elle a un sous-gradient en chaque point, elle est convexe.
:::

**Pourquoi la condition nécessaire.** Si $f$ est concave, la pente $s(a,x)$ est décroissante. Quand $x$ tend vers $a$, elle tend vers $f'(a)$. Donc pour $x > a$ : $s(a,x) \le f'(a)$, et pour $x < a$ : $s(a,x) \ge f'(a)$. En multipliant par $x - a$ (en retournant l'inégalité s'il est négatif), on obtient dans les deux cas $f(x) - f(a) \le f'(a)(x-a)$.

**Pourquoi la condition suffisante.** Soit $z = \lambda a + (1-\lambda) b$ et $p$ un supergradient en $z$. Alors $f(a) \le f(z) + p(a-z)$ et $f(b) \le f(z) + p(b-z)$. Multiplie la première par $\lambda$, la seconde par $1-\lambda$, et additionne. Les termes en $p$ s'annulent, car $\lambda(a-z) + (1-\lambda)(b-z) = 0$. Il reste $\lambda f(a) + (1-\lambda) f(b) \le f(z)$ : c'est la concavité.

« Nécessaire » : ce qu'on est sûr d'avoir si $f$ est concave. « Suffisant » : ce qui suffit pour conclure qu'elle l'est. La réciproque est utile pour les fonctions à coins comme $|x|$.

### La caractérisation par les tangentes

Si $f$ est dérivable, la droite $y = f(a) + f'(a)(x-a)$ est la **tangente** en $a$. Les théorèmes précédents donnent alors le résultat le plus utile de la section.

:::formule Concavité, convexité et tangentes
Pour $f$ dérivable sur un intervalle ouvert $I$ :

- $f$ est concave si et seulement si, pour tous $a, x \in I$ : $f(x) \le f(a) + f'(a)(x-a)$ (graphe **sous** toutes ses tangentes) ;
- $f$ est convexe si et seulement si, pour tous $a, x \in I$ : $f(x) \ge f(a) + f'(a)(x-a)$ (graphe **au-dessus** de toutes ses tangentes).
:::

La slide 14 écrit seulement « si ». Le premier théorème de la slide 13 donne l'autre sens : c'est bien une **équivalence**.

:::formule Tangente horizontale d'une fonction concave ou convexe
Soit $f$ dérivable sur un intervalle ouvert $I$ et $a \in I$ avec $f'(a) = 0$. Si $f$ est concave, $f(a)$ est la **plus grande** valeur de $f$ sur $I$. Si $f$ est convexe, c'est la **plus petite**.
:::

**Pourquoi** : si $f$ est concave et $f'(a) = 0$, l'inégalité des tangentes devient $f(x) \le f(a) + 0$ pour tout $x$. C'est pour cela que les profits concaves sont pratiques : résoudre $f' = 0$ donne directement le maximum.

:::piege Cordes et tangentes vont en sens inverse
Fonction concave : graphe **au-dessus** des cordes mais **en dessous** des tangentes. Fonction convexe : graphe **en dessous** des cordes mais **au-dessus** des tangentes. Fais un dessin de $-x^2$ en cas de doute.
:::

:::eco L'approximation marginale
Les économistes estiment souvent l'effet d'une unité en plus par la dérivée : $f(a+1) \approx f(a) + f'(a)$. Si $f$ est concave, cette estimation est toujours **trop grande** (ou exacte). Si $f$ est convexe, elle est toujours trop petite. Avec $f(x) = \ln x$ en $a = 1$ : la tangente donne $f(2) \approx 1$, alors que $\ln 2 \approx 0{,}693$.
:::

## 8.5 Tests de la dérivée seconde
{{slides 15-17}}

### L'idée

Regarde les figures 8.5.1 et 8.5.2. Sur une courbe convexe, les tangentes ont des pentes qui **augmentent** quand $x$ augmente : d'abord négatives, puis nulle, puis positives. Sur une courbe concave, les pentes **diminuent**.

```graph
{
  "x": [-2.5, 2.5], "y": [-2, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^2", "label": "convexe", "couleur": "bleu"},
    {"f": "-2*x-1", "label": "pente -2", "couleur": "rose", "de": -1.8, "a": 0},
    {"f": "0*x", "label": "pente 0", "couleur": "orange", "de": -1, "a": 1},
    {"f": "2*x-1", "label": "pente 2", "couleur": "vert", "de": 0, "a": 1.8}
  ],
  "legende": "Convexe : de gauche à droite, la pente de la tangente augmente (-2, 0, 2)."
}
```

La pente de la tangente est $f'$. Dire que $f'$ augmente, c'est dire que sa dérivée $f''$ est positive ou nulle. D'où le test.

:::formule Test de la dérivée seconde
Si $f$ est continue sur l'intervalle $I$ et deux fois dérivable à l'intérieur de $I$ :

- $f$ est **convexe** sur $I$ si et seulement si $f''(x) \ge 0$ à l'intérieur de $I$ ;
- $f$ est **concave** sur $I$ si et seulement si $f''(x) \le 0$ à l'intérieur de $I$.
:::

La slide 16 écrit « pour tout $x \in I$ », mais $f''$ peut ne pas exister aux extrémités : on vérifie le signe **à l'intérieur**. Exemple : $\sqrt{x}$ n'est pas dérivable en $0$, mais elle y est continue et $f'' < 0$ pour $x > 0$. Elle est concave sur $[0, +\infty[$ tout entier.

:::methode Étudier la courbure d'une fonction
1. Détermine le domaine. Il doit être un intervalle (sinon, traite chaque intervalle à part).
2. Calcule $f'$ puis $f''$.
3. Factorise $f''$ et fais son tableau de signes.
4. $f'' \ge 0$ : convexe. $f'' \le 0$ : concave. Donne la réponse intervalle par intervalle.
:::

:::exemple Quatre fonctions de base
| $f(x)$ | $f''(x)$ | courbure |
|---|---|---|
| $e^x$ | $e^x > 0$ | convexe sur $\mathbb{R}$ |
| $\ln x$ | $-1/x^2 < 0$ | concave sur $]0,+\infty[$ |
| $1/x$ | $2/x^3$ | convexe pour $x>0$, concave pour $x<0$ |
| $x^3$ | $6x$ | concave sur $]-\infty,0]$, convexe sur $[0,+\infty[$ |
:::

### Strictement ou non

:::formule Courbure stricte et dérivée seconde
- Si $f''(x) > 0$ à l'intérieur de $I$, alors $f$ est strictement convexe.
- Si $f''(x) < 0$ à l'intérieur de $I$, alors $f$ est strictement concave.

Les réciproques sont **fausses** : $x^4$ est strictement convexe alors que sa dérivée seconde $12x^2$ s'annule en $0$.
:::

Pourquoi $x^4$ reste strictement convexe : sa dérivée $4x^3$ est strictement croissante. La dérivée seconde s'annule en un seul point, sans changer de signe. Le graphe est très plat près de $0$, mais il ne contient aucun morceau de droite.

### La fonction de production A·K^a

Ici $Y$ est la quantité produite, $K$ le capital (les machines), $A > 0$ un coefficient de technologie et $a > 0$ un exposant. Pour $K > 0$ :

$$Y'(K) = aAK^{a-1} \qquad Y''(K) = a(a-1)AK^{a-2}$$

$Y'$ est la **productivité marginale** du capital : ce que rapporte à peu près une unité de capital en plus. $Y'$ est positive, donc la production augmente toujours. Le signe de $Y''$ est celui de $a - 1$.

:::formule Courbure de la fonction de production Y = A·K^a
Pour $A > 0$ et $K > 0$ :

- $0 < a < 1$ : $Y'' < 0$, strictement **concave**, rendements marginaux **décroissants** ;
- $a = 1$ : linéaire, rendements marginaux constants ;
- $a > 1$ : $Y'' > 0$, strictement **convexe**, rendements marginaux **croissants**.
:::

:::exemple Des chiffres
Avec $A = 10$ et $a = 0{,}5$ : $Y = 10\sqrt{K}$. On a $Y(1) = 10$, $Y(4) = 20$, $Y(9) = 30$. Pour gagner $10$ unités, il faut d'abord $3$ unités de capital, puis $5$. La productivité marginale $5/\sqrt{K}$ vaut $5$ en $K=1$, $2{,}5$ en $K=4$, $0{,}5$ en $K=100$.
:::

```graph
{
  "x": [0, 4], "y": [0, 25], "xlabel": "K", "ylabel": "Y",
  "courbes": [{"f": "10*sqrt(x)", "label": "Y = 10·K^0,5 (concave)", "couleur": "bleu"}],
  "legende": "0 < a < 1 : chaque unité de capital rapporte moins que la précédente."
}
```

```graph
{
  "x": [0, 4], "y": [0, 25], "xlabel": "K", "ylabel": "Y",
  "courbes": [{"f": "2*x^1.8", "label": "Y = 2·K^1,8 (convexe)", "couleur": "orange"}],
  "legende": "a > 1 : chaque unité de capital rapporte plus que la précédente."
}
```

:::piege « Rendements décroissants » ne veut pas dire « production qui baisse »
Avec $0 < a < 1$, la production **augmente** toujours. C'est le **supplément** apporté par chaque unité qui diminue : $Y' > 0$ et $Y'' < 0$.
:::

## 8.6 Les points d'inflexion
{{slides 18-19}}

Une même fonction peut être concave à un endroit et convexe ailleurs. Le point où la courbure bascule s'appelle un **point d'inflexion**. Sur une route, c'est l'endroit où tu passes d'un virage à gauche à un virage à droite.

:::def Point d'inflexion
Pour $f$ deux fois dérivable, $c$ est l'abscisse d'un point d'inflexion s'il existe un intervalle $]a, b[$ autour de $c$ tel que $f'' \ge 0$ sur $]a, c[$ et $f'' \le 0$ sur $]c, b[$, ou l'inverse. Le point lui-même est $(c, f(c))$.
:::

En pratique, cherche un vrai **changement de signe** de $f''$. Les inégalités larges ne posent question que sur un morceau de droite : $f'' = 0$ partout, la courbure ne bascule pas, et parler d'inflexion n'apporte rien.

:::formule Test des points d'inflexion
Si $f''$ est continue sur $I$ et $c$ est intérieur à $I$ :

1. si $(c, f(c))$ est un point d'inflexion, alors $f''(c) = 0$ (condition **nécessaire**) ;
2. si $f''(c) = 0$ **et** $f''$ change de signe en $c$, alors $(c, f(c))$ est un point d'inflexion (condition **suffisante**).
:::

**Pourquoi le point 1** : $f''$ est continue et passe d'un signe à l'autre. Elle ne peut pas sauter par-dessus zéro, donc $f''(c) = 0$.

:::methode Trouver les points d'inflexion
1. Détermine le domaine de $f$.
2. Calcule $f''$ et factorise-la.
3. Résous $f''(x) = 0$. Les solutions sont les **candidats**.
4. Fais le tableau de signes de $f''$.
5. Garde seulement les candidats où le signe change.
6. Calcule $f(c)$ pour donner les coordonnées du point.
:::

:::exemple Méthode complète
$f(x) = x^3 - 6x^2 + 9x + 1$ sur $\mathbb{R}$.

- $f'(x) = 3x^2 - 12x + 9$ et $f''(x) = 6x - 12 = 6(x-2)$.
- $f''(x) = 0$ donne $x = 2$.
- $f'' < 0$ pour $x < 2$ (concave), $f'' > 0$ pour $x > 2$ (convexe). Le signe change.
- $f(2) = 8 - 24 + 18 + 1 = 3$.

Le point d'inflexion est $(2, 3)$. La tangente y a pour pente $f'(2) = -3$. Elle **traverse** la courbe : le graphe est sous la tangente du côté concave, au-dessus du côté convexe.
:::

```graph
{
  "x": [-0.5, 4.5], "y": [-2, 7], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^3-6*x^2+9*x+1", "label": "f", "couleur": "bleu"},
    {"f": "-3*x+9", "label": "tangente en 2", "couleur": "rose", "pointille": true}
  ],
  "points": [{"x": 2, "y": 3, "label": "inflexion (2, 3)"}],
  "legende": "Concave à gauche de 2, convexe à droite : la tangente traverse la courbe."
}
```

:::piege f''(c) = 0 ne suffit pas
Pour $f(x) = x^4$ : $f''(x) = 12x^2$, donc $f''(0) = 0$. Mais $f''$ est positive des deux côtés : pas de changement de signe, **pas de point d'inflexion**. La fonction est convexe partout.
:::

```graph
{
  "x": [-1.8, 1.8], "y": [-1, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "x^4", "label": "y = x⁴", "couleur": "violet"}],
  "points": [{"x": 0, "y": 0, "label": "f''(0) = 0"}],
  "legende": "Très plat en 0, mais convexe des deux côtés : aucune inflexion."
}
```

:::exemple Deux points d'inflexion : la courbe en cloche
$h(x) = e^{-x^2}$ sur $\mathbb{R}$.

- $h'(x) = -2x\,e^{-x^2}$, puis $h''(x) = -2e^{-x^2} + 4x^2e^{-x^2} = (4x^2 - 2)\,e^{-x^2}$.
- L'exponentielle est positive : le signe est celui de $4x^2 - 2$, nul en $x = \pm\frac{1}{\sqrt2} \approx \pm 0{,}707$, négatif entre les deux, positif à l'extérieur.

$h$ est concave entre ces deux valeurs et convexe de part et d'autre. Il y a deux points d'inflexion, à la hauteur $e^{-1/2} \approx 0{,}607$.
:::

Autre piège : $1/x$ est concave à gauche de $0$ et convexe à droite, mais $0$ n'est pas dans le domaine. Il n'y a pas de point, donc pas de point d'inflexion.

:::eco Coût de production
Une fonction de coût est souvent d'abord concave (le coût marginal baisse : on profite de la taille) puis convexe (le coût marginal monte : les capacités saturent). Au point d'inflexion, le **coût marginal est minimal** : $C''$ est la dérivée de $C'$, donc si $C''$ passe de négative à positive, $C'$ descend puis remonte.
:::

## À retenir

- Convexe : graphe sous les cordes et au-dessus des tangentes. Concave : graphe au-dessus des cordes et sous les tangentes.
- $\lambda a + (1-\lambda)b$ est une moyenne pondérée : un point entre $a$ et $b$.
- La courbure et le sens de variation sont indépendants : quatre formes possibles.
- Pente de la sécante croissante : convexe. Décroissante : concave.
- Somme : la courbure commune se conserve. **Min de concaves** : concave. **Max de convexes** : convexe. Rien pour les deux autres cas.
- Composée $g(f(x))$ : il faut $g$ croissante. Réciproque : la courbure s'inverse si $f$ est croissante.
- $f'' \ge 0$ : convexe. $f'' \le 0$ : concave.
- $f'' > 0$ donne la stricte convexité, pas l'inverse ($x^4$).
- Point d'inflexion : $f''$ change de signe. $f''(c) = 0$ seul ne suffit pas.
- $AK^a$ est concave si $0<a<1$, convexe si $a>1$.

Tu dois savoir faire :

- vérifier l'inégalité de la définition avec des nombres ;
- déterminer la courbure avec $f''$ ou avec les propriétés ;
- donner un contre-exemple pour le max de concaves ;
- trouver les supergradients d'une fonction à coin ;
- trouver les points d'inflexion avec un tableau de signes.
