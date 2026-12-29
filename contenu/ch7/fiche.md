## 7.1 La dérivation implicite
{{slides 2-3}}

Jusqu'ici, tu as dérivé des fonctions **explicites** : $y = f(x)$. La variable $y$ est seule à gauche. Tu as une recette qui donne $y$ à partir de $x$.

Une fonction **implicite** est donnée par une équation du type $g(x, y) = c$. Ici, $g(x,y)$ est une expression qui contient $x$ et $y$, et $c$ est une constante (un nombre fixé). Les deux variables sont mélangées. Pourtant, l'équation lie bien $y$ à $x$ : quand $x$ bouge, $y$ doit bouger pour que l'égalité reste vraie.

La question du chapitre est : de combien bouge $y$ quand $x$ bouge un peu ? Autrement dit, que vaut $y' = \dfrac{dy}{dx}$ ?

:::def Fonction implicite
Une équation $g(x,y)=c$ définit implicitement $y$ comme fonction de $x$ (près d'un point donné) si, pour chaque $x$ proche, une seule valeur de $y$ proche vérifie l'équation.
:::

:::intuition Pourquoi ça marche
L'équation est vraie pour **tous** les $x$ voisins, à condition de prendre le bon $y$. Les deux membres sont donc deux fonctions de $x$ identiques. Deux fonctions identiques ont la même dérivée. On a le droit de dériver à gauche et à droite.
:::

:::formule La méthode de dérivation implicite
Pour calculer $y'$ quand $g(x,y)=c$ :
1. Écrire $y = f(x)$ (ou garder en tête que $y$ dépend de $x$).
2. Dériver **chaque membre** par rapport à $x$. Chaque dérivée d'un terme en $y$ fait apparaître $y'$ (règle de la chaîne : $(y^n)' = n y^{n-1} y'$).
3. Isoler $y'$.
4. Remplacer $x$ et $y$ par les coordonnées du point.
:::

### Exemple 1 de la slide : $xy = 5$

On note $y = f(x)$. L'équation devient $x f(x) = 5$. À gauche, c'est un produit : $(uv)' = u'v + uv'$. À droite, la dérivée d'une constante vaut 0.

$$f(x) + x f'(x) = 0 \quad\Longrightarrow\quad f'(x) = -\frac{f(x)}{x}$$

En $x = 3$, il faut d'abord trouver $y$ : $3y = 5$, donc $y = 5/3$. Alors :

$$f'(3) = -\frac{5/3}{3} = -\frac{5}{9}$$

Vérification : ici on peut isoler $y = 5/x$. Sa dérivée est $-5/x^2$, soit $-5/9$ en $x=3$. Les deux méthodes donnent pareil.

### Exemple 2 : le cercle $x^2 + y^2 = 25$

Ce cercle contient le point $(3, 4)$, car $9 + 16 = 25$. Dérive les deux membres. La dérivée de $y^2$ n'est pas $2y$ mais $2y\,y'$, car $y$ dépend de $x$.

$$2x + 2y\,y' = 0 \quad\Longrightarrow\quad y' = -\frac{x}{y}$$

Au point $(3,4)$ : $y' = -3/4$. La tangente a pour équation $y - 4 = -\tfrac34 (x - 3)$.

```graph
{
  "orthonorme": true,
  "x": [-7, 9], "y": [-6, 8], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "sqrt(25-x^2)", "label": "x² + y² = 25", "couleur": "bleu", "de": -5, "a": 5},
    {"f": "-sqrt(25-x^2)", "couleur": "bleu", "de": -5, "a": 5},
    {"f": "4-0.75*(x-3)", "label": "tangente en (3, 4)", "couleur": "rose", "de": -1, "a": 8}
  ],
  "points": [{"x": 3, "y": 4, "label": "(3, 4)"}],
  "legende": "La dérivée implicite donne la pente de la tangente sans avoir à isoler y."
}
```

### Exemple 3 : une équation qu'on ne peut pas isoler facilement

Soit $x^2 y + y^3 = 10$. Le point $(3, 1)$ convient : $9 + 1 = 10$. Isoler $y$ serait très pénible. La dérivation implicite, elle, prend trois lignes.

Le terme $x^2 y$ est un produit : sa dérivée est $2x\,y + x^2 y'$. Le terme $y^3$ a pour dérivée $3y^2 y'$.

$$2xy + x^2 y' + 3y^2 y' = 0 \quad\Longrightarrow\quad y' = -\frac{2xy}{x^2 + 3y^2}$$

Au point $(3,1)$ : $y' = -\dfrac{6}{12} = -0{,}5$. Si $x$ augmente de $0{,}1$, $y$ diminue d'environ $0{,}05$.

:::piege Oublier le y'
L'erreur la plus fréquente est d'écrire $(y^2)' = 2y$. C'est faux ici : la variable de dérivation est $x$, pas $y$. Il faut $2y\,y'$. Deuxième erreur : oublier que la constante $c$ a une dérivée nulle.
:::

:::eco Courbes de niveau en économie
Une courbe d'indifférence $u(x,y)=c$ ou un isoquant $F(K,L)=c$ sont des équations implicites. Leur pente dit combien d'un bien (ou d'un facteur) il faut pour compenser la perte d'une unité de l'autre.
:::

## 7.2 Des exemples économiques
{{slides 4-5}}

### L'énoncé

La demande est $D = a - b(P + \tau)$ et l'offre est $S = \alpha + \beta P$. Les paramètres $a$, $b$, $\alpha$, $\beta$ sont positifs.

- $P$ est le prix que **reçoit le vendeur**.
- $\tau$ (la lettre grecque « tau ») est une taxe par unité achetée.
- $P + \tau$ est le prix que **paie le consommateur**. C'est lui qui compte pour la demande.
- $b$ mesure la sensibilité de la demande au prix, $\beta$ celle de l'offre.

À l'équilibre, demande = offre. Le prix d'équilibre dépend de la taxe, on le note $P(\tau)$ :

$$a - b\big(P(\tau) + \tau\big) = \alpha + \beta P(\tau)$$

C'est une équation implicite entre $\tau$ et $P$.

### (i) Calculer $dP/d\tau$ par dérivation implicite

On dérive les deux membres par rapport à $\tau$. Les constantes $a$ et $\alpha$ disparaissent. La dérivée de $\tau$ par rapport à $\tau$ vaut 1.

$$-b\left(\frac{dP}{d\tau} + 1\right) = \beta \frac{dP}{d\tau}$$

On développe et on regroupe les $dP/d\tau$ :

$$-b = (b + \beta)\frac{dP}{d\tau}$$

:::formule Effet d'une taxe unitaire avec offre et demande linéaires
Avec $D = a - b(P+\tau)$ et $S = \alpha + \beta P$ ($b>0$, $\beta>0$) :
$$\frac{dP}{d\tau} = -\frac{b}{b+\beta}, \qquad \frac{d(P+\tau)}{d\tau} = \frac{\beta}{b+\beta}$$
$P$ = prix reçu par les vendeurs, $P+\tau$ = prix payé par les acheteurs.
:::

**Signe.** $b > 0$ et $b + \beta > 0$, donc $dP/d\tau$ est **négative**. De plus $b < b+\beta$, donc la fraction est plus petite que 1 en valeur absolue. Conclusion : $-1 < dP/d\tau < 0$. Le prix reçu par le vendeur baisse, mais moins que le montant de la taxe.

### (ii) Signe de $d(P+\tau)/d\tau$

$$\frac{d(P+\tau)}{d\tau} = \frac{dP}{d\tau} + 1 = -\frac{b}{b+\beta} + 1 = \frac{\beta}{b+\beta}$$

C'est **positif**, et plus petit que 1. Le prix payé par le consommateur monte, mais moins que la taxe.

:::erratum Question (ii) : la variable est tau, pas t
La slide 4 écrit $d(P+\tau)/dt$. Il faut lire $d(P+\tau)/d\tau$ : la variable de la question est la taxe $\tau$, et aucune variable $t$ n'existe dans l'énoncé.
:::

### (iii) Vérification par le calcul explicite

Ici, on peut isoler $P$. De $a - bP - b\tau = \alpha + \beta P$, on tire :

$$P = \frac{a - \alpha - b\tau}{b + \beta}$$

C'est une fonction affine de $\tau$. Sa pente est $-\dfrac{b}{b+\beta}$. Même résultat qu'en (i).

### Interprétation : qui paie la taxe ?

La taxe est prélevée sur les achats. Pourtant, elle est **partagée**. Sur 1 euro de taxe en plus :
- les acheteurs paient $\beta/(b+\beta)$ euro de plus ;
- les vendeurs reçoivent $b/(b+\beta)$ euro de moins ;
- les deux parts font bien 1 euro.

Le côté le moins sensible au prix paie le plus. Si la demande réagit peu ($b$ petit), les acheteurs portent presque toute la taxe. Si l'offre réagit peu ($\beta$ petit), ce sont les vendeurs.

:::exemple Avec des chiffres
$D = 100 - 2(P+\tau)$ et $S = 10 + 3P$.

Sans taxe : $100 - 2P = 10 + 3P$, donc $P = 18$ et la quantité vaut $64$.

Avec $\tau = 5$ : $100 - 2P - 10 = 10 + 3P$, donc $P = 16$. L'acheteur paie $16 + 5 = 21$. La quantité tombe à $58$.

L'acheteur paie 3 euros de plus, soit $3/5 = 60\,\% = \beta/(b+\beta)$. Le vendeur perd 2 euros, soit $40\,\%$. L'État encaisse $5 \times 58 = 290$ euros.
:::

### La figure de la slide 5

La figure met la quantité $Q$ en abscisse et le prix $P$ en ordonnée, comme souvent en économie. La demande est $Q = f(P)$, décroissante. L'offre est $Q = g(P)$, croissante. Avec la taxe, la demande devient $Q = f(P+\tau)$ : la courbe **descend de $\tau$**. L'équilibre passe de $E$ à $E'$ : moins de quantité, prix vendeur plus bas.

```graph
{
  "x": [40, 80], "y": [8, 30], "xlabel": "Q", "ylabel": "P",
  "courbes": [
    {"f": "(100-x)/2", "label": "demande sans taxe", "couleur": "bleu"},
    {"f": "(100-x)/2-5", "label": "demande avec taxe", "couleur": "rose"},
    {"f": "(x-10)/3", "label": "offre", "couleur": "vert"}
  ],
  "points": [{"x": 64, "y": 18, "label": "E"}, {"x": 58, "y": 16, "label": "E'"}, {"x": 58, "y": 21, "label": "prix acheteur"}],
  "segments": [{"de": [58, 16], "a": [58, 21], "pointille": true, "couleur": "gris"}],
  "legende": "La taxe de 5 décale la demande de 5 vers le bas : le prix vendeur passe de 18 à 16, le prix acheteur à 21."
}
```

:::erratum Figure 7.2.1 : f(P+t)
La figure de la slide 5 étiquette la courbe du bas $Q = f(P+t)$. Il faut lire $Q = f(P+\tau)$ : c'est la taxe $\tau$, comme sur les flèches de la même figure.
:::

:::methode Le cas général
Si la demande est $f(P+\tau)$ et l'offre $g(P)$ (fonctions dérivables quelconques) :
1. Écrire l'équilibre $f(P+\tau) = g(P)$.
2. Dériver : $f'(P+\tau)\left(\dfrac{dP}{d\tau}+1\right) = g'(P)\dfrac{dP}{d\tau}$.
3. Isoler : $\dfrac{dP}{d\tau} = \dfrac{f'(P+\tau)}{g'(P) - f'(P+\tau)}$.
4. Avec $f' < 0$ et $g' > 0$, on retrouve $-1 < \dfrac{dP}{d\tau} < 0$.
:::

## 7.3 Dérivée de la fonction réciproque
{{slides 6-7}}

La **fonction réciproque** $g$ de $f$ fait le chemin inverse : si $y = f(x)$, alors $x = g(y)$. Pour qu'elle existe, chaque $y$ ne doit venir que d'un seul $x$. C'est le cas si $f$ est strictement croissante ou strictement décroissante sur un intervalle $I$. L'ensemble $f(I)$ est l'ensemble des valeurs atteintes par $f$ sur $I$.

:::formule Dérivée de la fonction réciproque
Si $f$ est dérivable, strictement monotone sur $I$, $x_0$ intérieur à $I$ avec $f'(x_0) \neq 0$, et $y_0 = f(x_0)$, alors sa réciproque $g$ est dérivable en $y_0$ et
$$g'(y_0) = \frac{1}{f'(x_0)}$$
:::

**Pourquoi c'est vrai.** Par définition, $g(f(x)) = x$. C'est une équation implicite. On dérive avec la règle de la chaîne : $g'(f(x))\cdot f'(x) = 1$. On divise par $f'(x)$, ce qui exige $f'(x) \neq 0$.

**La figure.** La courbe de $g$ est le symétrique de celle de $f$ par rapport à la droite $y = x$. Le symétrique échange le « déplacement horizontal » et le « déplacement vertical ». Une pente $a$ devient donc une pente $1/a$.

```graph
{
  "x": [-1, 4], "y": [-1, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "ln(x)", "label": "f(x) = ln x", "couleur": "bleu", "de": 0.3},
    {"f": "exp(x)", "label": "g(x) = eˣ", "couleur": "rose", "a": 1.4},
    {"f": "x", "label": "y = x", "couleur": "gris", "pointille": true},
    {"f": "0.693+0.5*(x-2)", "couleur": "vert", "de": 1, "a": 3},
    {"f": "2+2*(x-0.693)", "couleur": "violet", "de": 0.1, "a": 1.3}
  ],
  "points": [{"x": 2, "y": 0.693, "label": "P"}, {"x": 0.693, "y": 2, "label": "Q"}],
  "legende": "En P la pente vaut 1/2 ; au point symétrique Q elle vaut 2."
}
```

:::exemple Sans connaître la formule de g
Soit $f(x) = x^3 + x$. Elle est strictement croissante car $f'(x) = 3x^2 + 1 > 0$. Impossible d'écrire simplement sa réciproque $g$. Pourtant on peut calculer $g'(2)$.

1. Trouver $x_0$ tel que $f(x_0) = 2$ : $x_0 = 1$, car $1 + 1 = 2$.
2. Calculer $f'(1) = 3 + 1 = 4$.
3. Conclure : $g'(2) = 1/4$.
:::

:::piege Le point n'est pas le même
On veut $g'(y_0)$, mais on calcule $f'$ en $x_0$, pas en $y_0$. Dans l'exemple, écrire $g'(2) = 1/f'(2) = 1/13$ est faux. Et $g'$ n'est pas $-f'$ ni $1/f$ : la réciproque n'est pas l'inverse $1/f(x)$.
:::

:::eco Demande et demande inverse
La demande $Q = D(P)$ a pour réciproque la demande inverse $P = p(Q)$. Leurs pentes sont inverses : $\dfrac{dP}{dQ} = \dfrac{1}{dQ/dP}$. Si $Q = 100 - 2P$, alors $dQ/dP = -2$ et $dP/dQ = -0{,}5$.
:::

## 7.4 Les approximations du premier degré et la différentielle
{{slides 8-12}}

### Remplacer la courbe par sa tangente

Calculer $f(x)$ peut être difficile. Près d'un point $a$ bien connu, une courbe dérivable ressemble à sa tangente. On remplace donc la courbe par la droite.

:::formule Approximation du premier degré
Pour $f$ dérivable en $a$ et $x$ proche de $a$ :
$$f(x) \approx f(a) + f'(a)(x - a)$$
:::

Le symbole $\approx$ veut dire « à peu près égal ». Le membre de droite est l'équation de la tangente en $a$. Il vient de la définition de la dérivée : $\dfrac{f(x)-f(a)}{x-a} \approx f'(a)$ quand $x$ est proche de $a$.

:::methode Approcher un nombre
1. Choisir la fonction $f$ (racine, logarithme...).
2. Choisir $a$ proche de la valeur voulue, où $f(a)$ et $f'(a)$ se calculent de tête.
3. Appliquer $f(a) + f'(a)(x-a)$.
:::

:::exemple √4,1 sans calculatrice
$f(x) = \sqrt{x}$, $a = 4$, $x = 4{,}1$. On a $f(4) = 2$ et $f'(x) = \dfrac{1}{2\sqrt x}$, donc $f'(4) = 1/4$.

$$\sqrt{4{,}1} \approx 2 + \tfrac14 \times 0{,}1 = 2{,}025$$

La vraie valeur est $2{,}02485...$ L'erreur est inférieure à $0{,}0002$.
:::

:::exemple ln(1,05)
$f(x) = \ln x$, $a = 1$. $f(1) = 0$ et $f'(1) = 1$. Donc $\ln(1{,}05) \approx 0{,}05$. La vraie valeur est $0{,}04879...$ Retiens le réflexe : $\ln(1+r) \approx r$ quand $r$ est petit.
:::

```graph
{
  "x": [0, 9], "y": [0, 3.8], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "sqrt(x)", "label": "y = √x", "couleur": "bleu", "de": 0},
    {"f": "2+0.25*(x-4)", "label": "tangente en a = 4", "couleur": "rose"}
  ],
  "points": [{"x": 4, "y": 2, "label": "(a, f(a))"}],
  "segments": [{"de": [4, 0], "a": [4, 2], "pointille": true, "couleur": "gris"}],
  "legende": "Près de x = 4, la courbe et la tangente sont presque confondues. Loin de 4, elles s'écartent."
}
```

### La différentielle

On change de notation. On part d'un point $x$ et on fait un petit pas $dx$. La lettre $d$ collée à $x$ forme un seul symbole : « un petit changement de $x$ ».

:::def La différentielle
Si $y = f(x)$, la différentielle de $y$ est $dy = f'(x)\,dx$. C'est la variation de $y$ **le long de la tangente**.
La variation réelle est $\Delta y = f(x+dx) - f(x)$ ($\Delta$, « delta », veut dire « variation »).
:::

L'approximation s'écrit alors $f(x + dx) \approx f(x) + f'(x)\,dx$. C'est la même formule qu'avant : on a remplacé $x$ par $x + dx$ et $a$ par $x$. En bref, $\Delta y \approx dy$ quand $dx$ est petit.

La figure de la slide 10 montre trois points : $P$ sur la courbe au départ, $R$ sur la tangente après le pas, $Q$ sur la courbe après le pas. La hauteur jusqu'à $R$ est $dy$. La hauteur jusqu'à $Q$ est $\Delta y$. L'écart $RQ$ est l'erreur.

```graph
{
  "x": [0, 2.6], "y": [-0.5, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^2", "label": "y = f(x)", "couleur": "bleu", "de": 0.2, "a": 2.2},
    {"f": "1+2*(x-1)", "label": "tangente en P", "couleur": "rose", "de": 0.5, "a": 2.3}
  ],
  "points": [{"x": 1, "y": 1, "label": "P"}, {"x": 2, "y": 3, "label": "R"}, {"x": 2, "y": 4, "label": "Q"}],
  "segments": [
    {"de": [1, 1], "a": [2, 1], "pointille": true, "couleur": "gris"},
    {"de": [2, 1], "a": [2, 3], "couleur": "vert"},
    {"de": [2, 3], "a": [2, 4], "couleur": "orange"}
  ],
  "textes": [{"x": 1.5, "y": 0.6, "t": "dx"}, {"x": 2.2, "y": 2, "t": "dy"}, {"x": 2.25, "y": 3.5, "t": "erreur"}],
  "legende": "Avec f(x) = x², x = 1 et dx = 1 : dy = 2 alors que Δy = 3. Le pas est grand, l'erreur se voit."
}
```

:::exemple dy contre Δy
$y = x^2$, $x = 3$, $dx = 0{,}1$. Alors $dy = 2 \times 3 \times 0{,}1 = 0{,}6$. La vraie variation est $\Delta y = 3{,}1^2 - 9 = 0{,}61$. L'écart est $0{,}01 = (dx)^2$.
:::

:::eco Coût marginal
Soit un coût $C(q) = 0{,}1q^2 + 5q + 100$, où $q$ est la quantité produite. En $q = 50$, $C'(50) = 15$. Pour 2 unités de plus, $dC = 15 \times 2 = 30$ euros. La vraie hausse est $C(52) - C(50) = 30{,}4$ euros. Le coût marginal est une très bonne estimation.
:::

### Les règles de calcul des différentielles

La slide 11 distingue deux notations. $\dfrac{d}{dx}(\ldots)$ veut dire « dérive ce qui est entre parenthèses par rapport à $x$ ». $d(\ldots)$ veut dire « prends la différentielle de ce qui est entre parenthèses ».

:::formule Règles des différentielles
Pour $f$ et $g$ dérivables, $a$ et $b$ constantes :
- $d(af + bg) = a\,df + b\,dg$
- $d(fg) = g\,df + f\,dg$
- $d\!\left(\dfrac{f}{g}\right) = \dfrac{g\,df - f\,dg}{g^2}$ (si $g \neq 0$)
:::

Ce sont les règles de dérivation multipliées par $dx$. Par exemple, $(fg)' = f'g + fg'$, donc $d(fg) = (f'g + fg')\,dx = g\,df + f\,dg$.

:::exemple Différentielle d'un quotient
Pour $y = \dfrac{x^2}{x+1}$, on a $f = x^2$, $df = 2x\,dx$, $g = x+1$, $dg = dx$.

$$dy = \frac{(x+1)\,2x\,dx - x^2\,dx}{(x+1)^2} = \frac{x^2 + 2x}{(x+1)^2}\,dx$$

En $x = 1$ : $dy = 0{,}75\,dx$.
:::

:::piege Dans le quotient, l'ordre compte
C'est $g\,df - f\,dg$, pas $f\,dg - g\,df$. Et une différentielle garde toujours un $dx$ (ou $dt$) : écrire $dy = 2x$ est faux, il faut $dy = 2x\,dx$.
:::

### Différentielles et fonctions composées

Supposons $y = f(x)$ avec $x = g(t)$. Alors $y = h(t) = f(g(t))$ dépend de $t$. La règle de la chaîne donne $h'(t) = f'(g(t))\,g'(t)$. Donc $dy = f'(g(t))\,g'(t)\,dt$.

Or $x = g(t)$ entraîne $dx = g'(t)\,dt$. On peut remplacer : $dy = f'(x)\,dx$.

**Conclusion utile :** la formule $dy = f'(x)\,dx$ reste vraie que $x$ soit la variable de départ ou qu'il dépende lui-même d'une autre variable. C'est ce qui rend les différentielles pratiques.

:::exemple En deux étages
$y = \ln x$ avec $x = t^2 + 1$. On a $dx = 2t\,dt$ et $dy = \dfrac{1}{x}dx = \dfrac{2t}{t^2+1}\,dt$. En $t = 1$, $dy = dt$.
:::

## 7.5 Les approximations polynomiales
{{slides 13}}

La tangente copie la valeur et la pente de $f$ en $a$. Elle ne copie pas la courbure. Pour faire mieux, on utilise un polynôme de degré plus élevé, qui copie aussi $f''$, puis $f'''$, etc.

:::intuition D'où viennent les factorielles
On cherche $p(x) = c_0 + c_1(x-a) + c_2(x-a)^2 + c_3(x-a)^3$ avec les mêmes dérivées que $f$ en $a$. En dérivant $p$ puis en posant $x=a$, on trouve $p(a) = c_0$, $p'(a) = c_1$, $p''(a) = 2c_2$, $p'''(a) = 6c_3$. Donc $c_2 = f''(a)/2$ et $c_3 = f'''(a)/6$. Le nombre $n! = 1 \times 2 \times \ldots \times n$ (« factorielle $n$ ») apparaît à chaque étage.
:::

:::formule Approximation de Taylor de degré n autour de a
$$f(x) \approx f(a) + \frac{f'(a)}{1!}(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \ldots + \frac{f^{(n)}(a)}{n!}(x-a)^n$$
$f^{(n)}(a)$ est la dérivée $n$-ième de $f$ en $a$.
:::

Les cas $n = 2$ et $n = 3$ de la slide sont :

$$f(x) \approx f(a) + f'(a)(x-a) + \frac{f''(a)}{2}(x-a)^2$$

$$f(x) \approx f(a) + f'(a)(x-a) + \frac{f''(a)}{2}(x-a)^2 + \frac{f'''(a)}{6}(x-a)^3$$

:::erratum Approximation du troisième degré
La slide 13 écrit le dernier terme $\dfrac{f''(a)}{6}(x-a)^2$. Le terme correct est $\dfrac{f'''(a)}{6}(x-a)^3$ : dérivée **troisième** et puissance **3**. Sinon le polynôme n'est même pas de degré 3. La formule générale en bas de la même slide le confirme.
:::

:::erratum Notation de la dérivée n-ième
Les slides 13 à 15 écrivent $f^n(a)$ et $f^n(0)$. Il faut $f^{(n)}(a)$, avec des parenthèses : $f^n$ se lit comme « $f$ à la puissance $n$ ». Sur les slides 14 et 15, à l'inverse, la puissance $x^{(n+1)}$ n'a pas besoin de parenthèses : c'est $x^{n+1}$.
:::

### Les trois développements à connaître

**Exponentielle.** Toutes les dérivées de $e^x$ valent $e^x$, donc 1 en 0.

**Logarithme.** Pour $f(x) = \ln(1+x)$ : $f(0)=0$, $f' = (1+x)^{-1}$ donne 1, $f'' = -(1+x)^{-2}$ donne $-1$, $f''' = 2(1+x)^{-3}$ donne 2.

**Racine.** Pour $f(x) = \sqrt{1+x}$ : $f(0)=1$, $f'(0) = 1/2$, $f''(0) = -1/4$, $f'''(0) = 3/8$.

:::formule Développements autour de 0 (x proche de 0)
$$e^x \approx 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$$
$$\ln(1+x) \approx x - \frac{x^2}{2} + \frac{x^3}{3}$$
$$\sqrt{1+x} \approx 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16}$$
:::

:::exemple La précision augmente avec le degré
Pour $\ln(1{,}05)$, soit $x = 0{,}05$ :
- degré 1 : $0{,}05$ ;
- degré 2 : $0{,}05 - 0{,}00125 = 0{,}04875$ ;
- degré 3 : $0{,}04875 + 0{,}0000417 = 0{,}0487917$ ;
- valeur exacte : $0{,}0487902$.
:::

:::exemple √4,1 au second degré
$f(x)=\sqrt x$, $a = 4$, $f''(x) = -\tfrac14 x^{-3/2}$, donc $f''(4) = -1/32$.

$$\sqrt{4{,}1} \approx 2 + \frac{0{,}1}{4} - \frac{1}{64}(0{,}1)^2 = 2{,}02484375$$

La vraie valeur est $2{,}02484567...$ L'erreur passe d'environ $0{,}00015$ à $0{,}000002$ : elle est à peu près 80 fois plus petite qu'avec la tangente.
:::

```graph
{
  "x": [-2, 2], "y": [-1, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "exp(x)", "label": "y = eˣ", "couleur": "bleu"},
    {"f": "1+x", "label": "degré 1", "couleur": "rose", "pointille": true},
    {"f": "1+x+x^2/2", "label": "degré 2", "couleur": "vert", "pointille": true}
  ],
  "points": [{"x": 0, "y": 1}],
  "legende": "Plus le degré est élevé, plus le polynôme colle longtemps à la courbe autour de 0."
}
```

## 7.6 La formule de Taylor
{{slides 14-15}}

Jusqu'ici on écrivait $\approx$. La formule de Taylor écrit une **égalité** : on ajoute l'erreur commise, appelée le **reste** et notée $R_{n+1}(x)$.

$$f(x) = \underbrace{f(0) + \frac{f'(0)}{1!}x + \ldots + \frac{f^{(n)}(0)}{n!}x^n}_{\text{polynôme de degré } n} + R_{n+1}(x)$$

Le reste n'est pas inconnu : Lagrange en donne une forme précise.

:::formule Formule de Taylor avec reste de Lagrange
Si $f$ est $n+1$ fois dérivable sur un intervalle contenant $0$ et $x$ :
$$f(x) = f(0) + \frac{f'(0)}{1!}x + \frac{f''(0)}{2!}x^2 + \ldots + \frac{f^{(n)}(0)}{n!}x^n + \frac{f^{(n+1)}(z)}{(n+1)!}x^{n+1}$$
où $z$ est un certain nombre compris entre $0$ et $x$.
:::

Le reste ressemble au terme suivant du polynôme, avec une différence : la dérivée est prise en $z$ et non en 0. On ne connaît pas $z$. Mais on sait où il est. On peut donc **majorer** le reste, c'est-à-dire trouver un nombre qu'il ne dépasse pas.

:::methode Majorer l'erreur
1. Écrire $R_{n+1}(x) = \dfrac{f^{(n+1)}(z)}{(n+1)!}x^{n+1}$.
2. Chercher la plus grande valeur possible $M$ de $|f^{(n+1)}(z)|$ pour $z$ entre $0$ et $x$.
3. Conclure : $|R_{n+1}(x)| \le \dfrac{M}{(n+1)!}|x|^{n+1}$.
:::

:::exemple e^0,5 avec un degré 3
Le polynôme donne $1 + 0{,}5 + 0{,}125 + 0{,}020833 = 1{,}645833$.

Le reste est $R_4 = \dfrac{e^z}{24}(0{,}5)^4$ avec $0 < z < 0{,}5$. Comme $e^z < e^{0{,}5} < 2$ :
$$0 < R_4 < \frac{2 \times 0{,}0625}{24} \approx 0{,}0052$$

Donc $e^{0{,}5}$ est entre $1{,}6458$ et $1{,}6511$. La vraie valeur, $1{,}6487$, est bien dedans.
:::

:::exemple √1,1 avec la tangente
$f(x) = \sqrt{1+x}$, $n = 1$, approximation $1 + 0{,}1/2 = 1{,}05$. On a $f''(z) = -\tfrac14(1+z)^{-3/2}$, donc $|f''(z)| \le 1/4$ pour $z \ge 0$.

$$|R_2| \le \frac{1/4}{2} \times 0{,}1^2 = 0{,}00125$$

Le reste est négatif : la tangente donne une valeur trop grande. L'erreur réelle est environ $0{,}0012$.
:::

:::exemple Combien de termes pour e à 0,001 près ?
Pour $x = 1$, $R_{n+1} = e^z/(n+1)!$ avec $e^z < e < 3$. Il suffit que $3/(n+1)! < 0{,}001$, donc $(n+1)! > 3000$. Or $6! = 720$ et $7! = 5040$. Il faut $n = 6$.
:::

:::piege z n'est pas x, ni 0
Le nombre $z$ est quelque part entre les deux, et on ne le calcule pas. Pour majorer, prends le pire cas sur tout l'intervalle. Remplacer $z$ par 0 donne seulement le terme suivant, pas une borne sûre.
:::

## 7.7 L'élasticité
{{slides 16-17}}

### Pourquoi des pourcentages

Une hausse de 1 euro n'a pas le même sens pour un soda à 1,50 euro (+67 %) et pour un loyer de 900 euros (+0,1 %). Comparer des variations en euros et en unités ne dit rien sur la sensibilité. De plus, la pente change si on mesure en litres ou en canettes, en euros ou en centimes.

La solution est de comparer des **variations relatives** (en pourcentage). Le prix passe de $P$ à $P + \Delta P$, la demande de $D(P)$ à $D(P+\Delta P)$. On divise la variation relative de la quantité par celle du prix :

$$\frac{\dfrac{D(P+\Delta P) - D(P)}{D(P)}}{\dfrac{\Delta P}{P}} = \frac{P}{D(P)} \cdot \frac{D(P+\Delta P) - D(P)}{\Delta P}$$

Quand $\Delta P$ tend vers 0, la dernière fraction devient la dérivée $D'(P)$.

:::formule Élasticité d'une fonction
$$El_x f(x) = \frac{x}{f(x)} f'(x)$$
Pour $x$ et $f(x)$ non nuls. Elle donne la variation en % de $f(x)$ quand $x$ augmente de 1 % (approximativement).
:::

:::erratum Phrase de définition de la slide 17
La slide dit que l'élasticité exprime « la variation en pourcentage de la quantité demandée lorsque la variation de prix tend vers 0 ». Cette variation-là tend vers 0. L'élasticité est la limite du **rapport** entre la variation en % de la quantité et la variation en % du prix, quand la variation de prix tend vers 0.
:::

:::exemple Demande linéaire
$D(P) = 100 - 2P$. À $P = 20$ : $D = 60$ et $D' = -2$, donc $El_P D = \dfrac{20}{60}\times(-2) = -\dfrac23$.

Contrôle : le prix monte de 1 % (20,2), la demande passe à $59{,}6$, soit $-0{,}67\,\%$.

À $P = 30$ : $D = 40$ et $El_P D = \dfrac{30}{40}\times(-2) = -1{,}5$. La pente est la même, l'élasticité ne l'est pas.
:::

:::piege Élasticité et pente
La pente est $D'(P)$. L'élasticité est $D'(P)$ **multipliée** par $P/D(P)$. Une droite a une pente constante mais une élasticité qui change en chaque point. L'élasticité n'a pas d'unité.
:::

### Élastique ou inélastique

L'élasticité de la demande est en général négative. On regarde sa valeur absolue.

:::def Demande élastique, inélastique, unitaire
- $|El_P D| > 1$ : demande **élastique**. La quantité réagit plus fort que le prix (en %).
- $|El_P D| < 1$ : demande **inélastique** (rigide). Elle réagit moins fort.
- $|El_P D| = 1$ : élasticité **unitaire**.
:::

Effet sur la recette $R(P) = P \cdot D(P)$. On dérive le produit, puis on met $D(P)$ en évidence :

$$R'(P) = D(P) + P\,D'(P) = D(P)\left[1 + \frac{P}{D(P)}D'(P)\right]$$

:::formule Recette et élasticité
$$R'(P) = D(P)\,\big(1 + El_P D(P)\big), \qquad El_P R = 1 + El_P D$$
Demande inélastique : augmenter le prix augmente la recette. Demande élastique : augmenter le prix la diminue. La recette est maximale (cas usuel) là où $El_P D = -1$.
:::

```graph
{
  "x": [0, 52], "y": [0, 1450], "xlabel": "P", "ylabel": "recette",
  "courbes": [{"f": "x*(100-2*x)", "label": "R(P) = P(100 − 2P)", "couleur": "bleu", "de": 0, "a": 50}],
  "points": [{"x": 25, "y": 1250, "label": "El = −1"}],
  "textes": [{"x": 11, "y": 200, "t": "inélastique : R monte"}, {"x": 38, "y": 200, "t": "élastique : R baisse"}],
  "legende": "La recette monte tant que la demande est inélastique, puis redescend."
}
```

Pour la demande linéaire $D = a - bP$, on a $El_P D = -\dfrac{bP}{a - bP}$. Elle vaut 0 à prix nul, $-1$ à $P = \dfrac{a}{2b}$, et sa valeur absolue devient très grande quand $D$ s'approche de 0.

### Élasticité constante et règles de calcul

Pour $f(x) = A x^r$ ($A$ et $r$ constantes, $x>0$), on a $f'(x) = rAx^{r-1}$. Donc $El_x f = \dfrac{x \cdot rAx^{r-1}}{Ax^r} = r$.

:::formule Élasticité d'une puissance
$$El_x\,(A x^r) = r$$
L'exposant **est** l'élasticité. Exemple : $D(P) = 200P^{-1{,}5}$ a une élasticité de $-1{,}5$ à tous les prix.
:::

Les règles suivantes ne sont pas sur les slides, mais elles découlent de la formule et font gagner du temps.

:::formule Règles de calcul des élasticités
- $El(c) = 0$ et $El(c \cdot f) = El(f)$ pour une constante $c \neq 0$
- $El(fg) = El f + El g$
- $El(f/g) = El f - El g$
- $El(f+g) = \dfrac{f\,El f + g\,El g}{f+g}$
- Composée : $El_x f(u(x)) = El_u f(u) \cdot El_x u$
:::

Preuve pour le produit : $\dfrac{x (f'g + fg')}{fg} = \dfrac{x f'}{f} + \dfrac{x g'}{g}$.

:::exemple Avec les règles
$f(x) = x^3 e^{2x}$. $El(x^3) = 3$ et $El(e^{2x}) = \dfrac{x \cdot 2e^{2x}}{e^{2x}} = 2x$. Donc $El f = 3 + 2x$.
:::

:::eco Des exemples typiques
Les biens sans substitut proche (électricité, médicaments indispensables) ont une demande plutôt inélastique. Un produit facile à remplacer (une marque de soda précise) a une demande plus élastique. Cela éclaire aussi la taxe du 7.2 : elle pèse surtout sur le côté le moins élastique.
:::

## 7.8 La continuité
{{slides 18-22}}

Intuitivement, une fonction est **continue** si tu peux tracer son graphique sans lever le crayon. La définition précise utilise la **limite** : $\lim_{x\to a} f(x)$ est la valeur dont $f(x)$ s'approche quand $x$ s'approche de $a$ sans être égal à $a$.

:::formule Continuité en un point
$f$ est continue en $a$ si $\lim\limits_{x\to a} f(x) = f(a)$. Cela demande trois choses :
1. $f$ est définie en $a$ ;
2. $\lim\limits_{x \to a} f(x)$ existe ;
3. cette limite est égale à $f(a)$.
:::

:::intuition Pas de surprise
La limite dit ce qu'on **attend** en $a$ d'après les voisins. $f(a)$ est ce qu'on **obtient**. Continue veut dire : les deux coïncident.
:::

### Les types de discontinuité

La figure de la slide 19 en montre deux. En $a$, la courbe **saute** : à gauche on arrive à une hauteur, à droite on repart d'une autre. En $b$, la courbe arrive à la hauteur $A$ des deux côtés, mais la valeur $f(b)$ est placée ailleurs.

```graph
{
  "x": [0, 7], "y": [0, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "2.5-0.125*x^2", "couleur": "bleu", "de": 0, "a": 2},
    {"f": "4-(x-2)^2/3", "couleur": "bleu", "de": 2, "a": 5},
    {"f": "1+(x-5)^2", "couleur": "bleu", "de": 5, "a": 6.7}
  ],
  "points": [
    {"x": 2, "y": 2, "ouvert": true}, {"x": 2, "y": 4, "label": "f(a)"},
    {"x": 5, "y": 1, "ouvert": true, "label": "A"}, {"x": 5, "y": 2, "label": "f(b)"}
  ],
  "segments": [{"de": [2, 0], "a": [2, 4], "pointille": true, "couleur": "gris"}, {"de": [5, 0], "a": [5, 2], "pointille": true, "couleur": "gris"}],
  "textes": [{"x": 2, "y": 0.3, "t": "a"}, {"x": 5, "y": 0.3, "t": "b"}],
  "legende": "En a : un saut. En b : la limite A existe mais f(b) vaut autre chose."
}
```

:::def Trois discontinuités à reconnaître
- **Réparable** (trou) : la limite existe, mais $f(a)$ est différente ou n'existe pas. Exemple : $\dfrac{x^2-4}{x-2}$ en 2, de limite 4.
- **Saut** : les limites à gauche et à droite existent mais sont différentes. Exemple : un tarif par paliers.
- **Infinie** : $f(x)$ devient arbitrairement grande près de $a$. Exemple : $\dfrac{1}{x-1}$ en 1.
:::

### Rendre continue une fonction par morceaux

:::methode Trouver le paramètre
1. Vérifier que chaque morceau est continu sur son intervalle.
2. Au point de raccord, calculer la limite à gauche avec le morceau de gauche, la limite à droite avec celui de droite.
3. Poser que les deux sont égales à $f(a)$ et résoudre.
:::

:::exemple Un paramètre
$f(x) = x^2 + 1$ si $x \le 2$, et $f(x) = kx - 1$ si $x > 2$. Quelle valeur de $k$ rend $f$ continue ?

À gauche : $2^2 + 1 = 5 = f(2)$. À droite : $2k - 1$. On pose $2k - 1 = 5$, donc $k = 3$.
:::

### Les opérations qui conservent la continuité

Si $f$ et $g$ sont continues en $a$, alors :
- $f+g$ et $f-g$ sont continues en $a$ ;
- $fg$ est continue en $a$, et $f/g$ aussi si $g(a) \neq 0$ ;
- $[f(x)]^r$ est continue en $a$ si $[f(a)]^r$ est définie ($r$ réel) ;
- si $f$ a une réciproque $f^{-1}$ sur l'intervalle $I$, cette réciproque est continue sur $f(I)$.

C'est vrai parce que les limites se comportent bien : la limite d'une somme est la somme des limites, etc.

**Polynômes et fractions rationnelles.** Les fonctions $f(x) = c$ et $f(x) = x$ sont continues. Un polynôme $P(x) = a_n x^n + \ldots + a_1 x + a_0$ se construit avec ces deux briques, par produits et sommes. Il est donc continu partout. Une fonction rationnelle $R(x) = P(x)/Q(x)$ est continue partout où $Q(x) \neq 0$.

**Composées.** Si $g$ est continue en $a$ et $f$ continue en $g(a)$, alors $u = g(x)$ tend vers $g(a)$, puis $f(u)$ tend vers $f(g(a))$. La composée est continue.

:::formule Conservation de la continuité
Toute fonction construite à partir de fonctions continues par addition, soustraction, multiplication, division (sauf par 0) et composition est continue en tout point où elle est définie.
:::

:::exemple Sans calcul
$h(x) = \dfrac{\ln(x^2+1)}{x-3}$ est continue pour tout $x \neq 3$. Et donc $\lim_{x\to 1} h(x) = h(1) = -\dfrac{\ln 2}{2}$ : on remplace simplement.
:::

:::eco Des sauts en économie
Un prix d'envoi par tranche de poids ou une prime accordée à partir d'un seuil de ventes créent des sauts. Près du seuil, un tout petit changement a un gros effet : les agents adaptent leur comportement.
:::

## 7.9 Approfondissement des limites
{{slides 23-29}}

### Rappel

$\lim_{x \to a} f(x) = A$ veut dire que $f(x)$ s'approche de $A$ quand $x$ s'approche de $a$, sans être égal à $a$. Si $f(x)$ ne s'approche d'aucun **nombre**, la limite n'existe pas.

### Asymptote verticale

Si $|f(x)|$ peut devenir aussi grand qu'on veut en prenant $x$ près de $a$, on dit que $f$ tend vers l'infini. Le symbole $\infty$ n'est pas un nombre : la limite « n'existe pas » au sens strict, mais on note $f(x) \to +\infty$ pour dire comment elle n'existe pas. La droite $x = a$ est une **asymptote verticale** : la courbe la longe sans la traverser en ce point.

La slide 24 donne $f(x) = \dfrac{1}{(x+2)^2}$. Le dénominateur est un carré qui tend vers 0 : la fraction explose, positivement des deux côtés.

```graph
{
  "x": [-6, 2], "y": [-0.5, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "1/(x+2)^2", "label": "y = 1/(x+2)²", "couleur": "bleu"}],
  "segments": [{"de": [-2, -0.5], "a": [-2, 6], "pointille": true, "couleur": "gris"}],
  "legende": "La droite x = −2 est asymptote verticale : f(x) tend vers +∞ des deux côtés."
}
```

La figure 7.9.2 montre l'autre cas : en $a$, la courbe arrive à $A$ par la gauche et à $B$ par la droite. Comme $A \neq B$, la limite n'existe pas.

### Limites à gauche et à droite

$x \to a^-$ veut dire : $x$ tend vers $a$ avec des valeurs **inférieures** à $a$. $x \to a^+$ : avec des valeurs **supérieures**.

:::formule Existence d'une limite
$$\lim_{x\to a} f(x) = A \iff \lim_{x\to a^-} f(x) = A = \lim_{x\to a^+} f(x)$$
:::

Le symbole $\iff$ veut dire « si et seulement si ».

:::exemple Deux cas
- $f(x) = |x|/x$ vaut $-1$ pour $x<0$ et $1$ pour $x>0$. En 0, la limite à gauche est $-1$, à droite $1$ : pas de limite.
- $f(x) = \dfrac{1}{x-1}$ : en $1^-$, le dénominateur est un petit négatif, donc $f \to -\infty$. En $1^+$, $f \to +\infty$.
:::

:::methode Trouver le signe près d'une asymptote
1. Calculer la limite du numérateur (un nombre non nul).
2. Trouver le signe du dénominateur juste à gauche, puis juste à droite (teste $a - 0{,}01$ et $a + 0{,}01$).
3. Appliquer la règle des signes.
:::

### Continuité d'un seul côté

$f$ est **continue à gauche** en $a$ si $\lim_{x\to a^-} f(x) = f(a)$, et **continue à droite** si $\lim_{x\to a^+} f(x) = f(a)$. L'intervalle $]c, a]$ de la slide contient $a$ mais pas $c$ ; $[a, d[$ contient $a$ mais pas $d$.

:::formule Continuité et limites latérales
$f$ est continue en $a$ si et seulement si
$$\lim_{x\to a^-} f(x) = f(a) = \lim_{x\to a^+} f(x)$$
:::

Exemple : la partie entière (le plus grand entier inférieur ou égal à $x$) est continue à droite en 2, pas à gauche.

### Limites à l'infini

$\lim_{x\to+\infty} f(x) = A$ veut dire que $f(x)$ devient aussi proche de $A$ qu'on veut quand $x$ est assez grand. La droite $y = A$ est alors une **asymptote horizontale**. Même chose pour $x \to -\infty$.

:::methode Limite d'une fraction rationnelle à l'infini
Diviser le numérateur et le dénominateur par la plus haute puissance de $x$ du dénominateur. Puis utiliser $\dfrac{1}{x^k} \to 0$.
:::

:::exemple Deux asymptotes
$f(x) = \dfrac{2x+1}{x-3} = \dfrac{2 + 1/x}{1 - 3/x} \to 2$ quand $x\to\pm\infty$. Asymptote horizontale $y = 2$. Asymptote verticale $x = 3$, avec $f \to -\infty$ à gauche et $+\infty$ à droite.
:::

```graph
{
  "x": [-5, 11], "y": [-10, 14], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "(2*x+1)/(x-3)", "label": "y = (2x+1)/(x−3)", "couleur": "bleu"},
    {"f": "2", "label": "y = 2", "couleur": "rose", "pointille": true}
  ],
  "segments": [{"de": [3, -10], "a": [3, 14], "pointille": true, "couleur": "gris"}],
  "legende": "Asymptote horizontale y = 2 et asymptote verticale x = 3."
}
```

:::eco Coût moyen
Avec $C(q) = 100 + 5q$, le coût moyen est $C(q)/q = 100/q + 5$. Quand $q \to +\infty$, il tend vers 5 : le coût fixe se dilue. Quand $q \to 0^+$, il tend vers $+\infty$.
:::

### Calculer avec l'infini

La slide 27 dit : si $f(x) \to +\infty$ et $g(x) \to +\infty$, alors $f(x) + g(x) \to +\infty$ et $f(x)\,g(x) \to +\infty$. (La slide écrit « $= +\infty$ » ; comprends « tend vers ».)

:::piege Les formes indéterminées
Rien n'est garanti pour $\infty - \infty$, $\dfrac{\infty}{\infty}$, $\dfrac00$ ou $0 \cdot \infty$. Par exemple, $x^2 - x \to +\infty$, mais $(x+5) - x \to 5$. Il faut transformer l'expression avant de conclure.
:::

### Dérivable implique continue

:::formule Dérivabilité et continuité
Si $f$ est dérivable en $a$, alors $f$ est continue en $a$. La réciproque est **fausse**.
:::

**Preuve.** Pour $h \neq 0$ :
$$f(a+h) - f(a) = \frac{f(a+h)-f(a)}{h}\cdot h \;\longrightarrow\; f'(a)\times 0 = 0$$
Donc $f(a+h) \to f(a)$. Conséquence utile : si $f$ n'est **pas** continue en $a$, elle n'est pas dérivable en $a$.

### Dérivées à gauche, à droite et point anguleux

:::def Dérivées latérales et point anguleux
$$f'(a^+) = \lim_{h\to 0^+}\frac{f(a+h)-f(a)}{h}, \qquad f'(a^-) = \lim_{h\to 0^-}\frac{f(a+h)-f(a)}{h}$$
si ces limites existent. Si $f'(a^+) \neq f'(a^-)$, la courbe a un **point anguleux** en $a$ : $f$ n'y est pas dérivable.
:::

:::exemple La valeur absolue en 0
$f(x) = |x|$ est continue en 0, car $|h| \to 0 = f(0)$. Mais $\dfrac{|h|}{h}$ vaut $1$ si $h>0$ et $-1$ si $h<0$. Donc $f'(0^+) = 1$ et $f'(0^-) = -1$. Pas de dérivée en 0.
:::

```graph
{
  "x": [-3, 3], "y": [-1, 3], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "-x", "label": "pente −1", "couleur": "rose", "de": -3, "a": 0},
    {"f": "x", "label": "pente 1", "couleur": "bleu", "de": 0, "a": 3}
  ],
  "points": [{"x": 0, "y": 0, "label": "point anguleux"}],
  "legende": "y = |x| : continue en 0, mais deux pentes différentes, donc pas de tangente unique."
}
```

La slide 29 le résume : une fonction peut être continue en $a$ sans avoir de tangente unique. Un point anguleux n'est pas le seul cas : $\sqrt[3]{x}$ est continue en 0 mais sa tangente y est verticale, donc elle n'est pas dérivable non plus.

:::eco Impôt par tranches
Impôt nul jusqu'à 10 000 euros, puis 25 % de la part qui dépasse. La fonction d'impôt est continue (pas de saut). En 10 000, elle a un point anguleux : le taux marginal passe de 0 à $0{,}25$.
:::

Les slides passent ensuite directement à la section 7.12. Les sections 7.10 et 7.11 ne sont pas dans les slides : c'est normal, elles ne sont pas traitées ici.

## 7.12 La règle de l'Hospital
{{slides 30-32}}

### Le problème

Que vaut $\lim_{x\to a}\dfrac{f(x)}{g(x)}$ quand $f(a) = g(a) = 0$ ? Remplacer donne $0/0$, qui ne veut rien dire : c'est une **forme indéterminée**.

**L'idée.** Comme $f(a) = g(a) = 0$, on peut écrire, pour $x \neq a$ :
$$\frac{f(x)}{g(x)} = \frac{[f(x)-f(a)]/(x-a)}{[g(x)-g(a)]/(x-a)}$$
Le haut tend vers $f'(a)$, le bas vers $g'(a)$.

:::formule Règle de l'Hospital, version simple
Si $f$ et $g$ sont dérivables en $a$, $f(a) = g(a) = 0$ et $g'(a) \neq 0$ :
$$\lim_{x\to a}\frac{f(x)}{g(x)} = \frac{f'(a)}{g'(a)}$$
:::

:::exemple Deux limites classiques
- $\lim\limits_{x\to 0}\dfrac{e^x - 1}{x}$ : forme $0/0$, on obtient $\dfrac{e^0}{1} = 1$.
- $\lim\limits_{x\to 1}\dfrac{\ln x}{x-1}$ : forme $0/0$, on obtient $\dfrac{1/1}{1} = 1$.
:::

### La version générale

:::formule Règle de l'Hospital, cas 0/0
$f$ et $g$ dérivables autour de $a$ (sauf peut-être en $a$), $\lim_{x\to a} f = \lim_{x\to a} g = 0$, $g'(x) \neq 0$ pour $x \neq a$ près de $a$, et $\lim\limits_{x\to a}\dfrac{f'(x)}{g'(x)} = L$. Alors
$$\lim_{x\to a}\frac{f(x)}{g(x)} = L$$
:::

La différence : on regarde la **limite** du quotient des dérivées, pas seulement sa valeur en $a$. On n'a pas besoin que $f$ et $g$ soient dérivables en $a$. La règle vaut aussi pour $\infty/\infty$ et quand $x \to \pm\infty$.

:::methode Appliquer la règle
1. Vérifier que la forme est $0/0$ ou $\infty/\infty$.
2. Dériver **séparément** le numérateur et le dénominateur.
3. Calculer la nouvelle limite.
4. Si elle est encore indéterminée, recommencer (après avoir simplifié).
:::

:::exemple Application répétée
$\lim\limits_{x\to 0}\dfrac{e^x - 1 - x}{x^2}$. Forme $0/0$. On dérive : $\dfrac{e^x - 1}{2x}$, encore $0/0$. On redérive : $\dfrac{e^x}{2} \to \dfrac12$.

C'est cohérent avec Taylor : $e^x - 1 - x \approx x^2/2$.
:::

Les remarques de la slide 31, en clair :
- si $g'(a) = 0$, la **version simple** ne s'applique pas telle quelle ;
- si $f'(a) = g'(a) = 0$ et $g''(a) \neq 0$ (avec $f$, $g$ deux fois dérivables), la limite vaut $f''(a)/g''(a)$ ;
- si on retombe sur $0/0$, on passe aux dérivées suivantes ;
- le résultat reste valable si $f$ et $g$ ne sont pas dérivables en $a$, avec la version générale.

:::piege Vérifier la forme d'abord
$\lim_{x\to 0}\dfrac{x+1}{x+2} = \dfrac12$ par simple remplacement. Appliquer l'Hospital donnerait $1$ : faux. Autre erreur : dériver $f/g$ avec la règle du quotient. Ici on dérive le haut et le bas séparément.
:::

### Une limite importante : l'exponentielle gagne

:::formule Exponentielle contre puissance
Pour toute base $a>1$ et tout exposant $p$ :
$$\lim_{x\to+\infty}\frac{x^p}{a^x} = 0$$
:::

**Pourquoi.** Pour $p>0$, la forme est $\infty/\infty$. Chaque dérivation baisse l'exposant du haut de 1. Le bas reste une exponentielle, multipliée par $\ln a > 0$. Après assez d'étapes, le haut ne grandit plus, et le bas explose.

$$\lim_{x\to+\infty}\frac{x^2}{e^x} = \lim\frac{2x}{e^x} = \lim\frac{2}{e^x} = 0$$

Avec des nombres : $x^2/2^x$ vaut environ $0{,}098$ en $x=10$ et $0{,}0004$ en $x = 20$.

:::eco Croissance exponentielle
Un capital à intérêts composés, $K(1{,}02)^t$, finit par dépasser n'importe quelle croissance en puissance de $t$, même $t^{10}$. Il peut falloir très longtemps, mais cela arrive toujours.
:::

De même, $\dfrac{\ln x}{x} \to 0$ quand $x\to+\infty$ : en dérivant, on obtient $\dfrac{1/x}{1} \to 0$. Le logarithme croît plus lentement que toute puissance positive.

## À retenir

- Dérivation implicite : dériver les deux membres, ne pas oublier $y'$, isoler.
- Une taxe unitaire se partage : avec des droites, les acheteurs en paient la fraction $\beta/(b+\beta)$.
- Réciproque : $g'(y_0) = 1/f'(x_0)$ avec $y_0 = f(x_0)$.
- Près de $a$ : $f(x) \approx f(a) + f'(a)(x-a)$, et $dy = f'(x)\,dx$.
- Taylor ajoute les termes $\dfrac{f^{(k)}(a)}{k!}(x-a)^k$ ; le reste de Lagrange permet de majorer l'erreur.
- Élasticité : $\dfrac{x}{f(x)}f'(x)$ ; pour $Ax^r$, elle vaut $r$.
- Continue en $a$ : limite à gauche = $f(a)$ = limite à droite.
- Dérivable implique continue, pas l'inverse ($|x|$ en 0).
- L'Hospital : seulement pour $0/0$ ou $\infty/\infty$ ; l'exponentielle bat toute puissance.

**Tu dois savoir faire :**
- calculer $y'$ et la tangente à partir d'une équation implicite ;
- résoudre le modèle de la taxe et l'interpréter ;
- approcher un nombre et majorer l'erreur ;
- calculer et interpréter une élasticité ;
- trouver un paramètre qui rend une fonction continue ou dérivable ;
- chercher les asymptotes ;
- lever une indétermination avec l'Hospital.
