## 3.1 Comment résoudre des équations simples
{{slides 2}}

Une **équation** est une égalité qui contient une ou plusieurs inconnues, souvent notées $x$ ou $y$. Par exemple $3x - 4 = 11$.

:::def Résoudre une équation
Trouver **toutes** les valeurs des inconnues qui rendent l'égalité vraie. Ces valeurs sont les **solutions**. L'ensemble qui les réunit est l'**ensemble des solutions**, noté $S$.
:::

Le mot important est « toutes ». Pour $x^2 = 9$, répondre $x = 3$ est incomplet : $x = -3$ marche aussi. Il y a trois cas possibles :

| Équation | Ensemble des solutions |
|---|---|
| $x + 2 = 5$ | $S = \{3\}$ : une solution |
| $x + 2 = x + 5$ | $S = \varnothing$ : aucune solution |
| $2(x + 1) = 2x + 2$ | $S = \mathbb{R}$ : tous les réels |

($\varnothing$ est l'ensemble vide, $\mathbb{R}$ l'ensemble des nombres réels.)

### Les équations équivalentes

On ne devine pas la solution : on remplace l'équation par une autre, plus simple, qui a **les mêmes solutions**. On dit qu'elles sont **équivalentes**, et on les relie par $\Longleftrightarrow$ (« si et seulement si »).

:::formule Les opérations qui conservent les solutions
- Ajouter (ou soustraire) un même nombre aux deux membres.
- Multiplier (ou diviser) les deux membres par un même nombre **non nul**.
:::

Les **membres** sont les deux côtés du signe $=$. Pense à une balance en équilibre : si tu fais la même chose sur les deux plateaux, elle reste en équilibre.

Pourquoi « non nul » ? Parce que l'opération doit pouvoir être annulée. Après avoir multiplié par $5$, on divise par $5$ et on retrouve le départ. Après avoir multiplié par $0$, il reste $0 = 0$ et on ne peut plus revenir en arrière.

:::exemple Une équation avec parenthèses et fractions
Résous $\frac{x - 1}{2} + \frac{x}{3} = 7$.

1. On multiplie tout par $6$, le plus petit dénominateur commun : $3(x - 1) + 2x = 42$.
2. On développe : $5x - 3 = 42$.
3. On ajoute $3$ : $5x = 45$.
4. On divise par $5$ : $x = 9$.

Contrôle : $\frac{8}{2} + \frac{9}{3} = 4 + 3 = 7$. Donc $S = \{9\}$.
:::

:::methode Résoudre une équation du premier degré
1. Note les valeurs interdites (celles qui annulent un dénominateur).
2. Supprime les dénominateurs, puis les parenthèses.
3. Mets les termes avec $x$ à gauche, les nombres à droite.
4. Divise par le coefficient de $x$, s'il n'est pas nul.
5. Vérifie en remplaçant $x$ dans l'équation de départ.
:::

### Le produit nul

:::formule Règle du produit nul
$$ab = 0 \Longleftrightarrow a = 0 \text{ ou } b = 0$$
:::

Si aucun des deux nombres n'est nul, leur produit ne l'est pas non plus. Ainsi $(x - 2)(x + 7) = 0$ donne $x = 2$ ou $x = -7$. Attention : la règle ne vaut que pour un produit égal à **zéro**. De $(x - 2)(x + 7) = 10$, on ne peut rien tirer directement.

### Les trois pièges

:::piege Diviser par une expression qui peut être nulle
Résous $x^2 = 5x$. Si tu divises par $x$, tu obtiens $x = 5$ et tu **perds** la solution $x = 0$. La bonne méthode : $x^2 - 5x = 0$, puis $x(x - 5) = 0$. Donc $S = \{0, 5\}$.
:::

:::piege Multiplier par une expression qui peut être nulle
Résous $\frac{x^2 - 1}{x - 1} = 2$. La valeur $x = 1$ est interdite. En multipliant par $x - 1$ : $x^2 - 1 = 2x - 2$, soit $(x - 1)^2 = 0$, donc $x = 1$. Mais $1$ est interdit ! L'équation n'a **aucune solution** : $S = \varnothing$. Le cas extrême est la multiplication par $0$, qui transforme n'importe quelle égalité en $0 = 0$.
:::

:::piege Élever les deux membres au carré
$a = b$ entraîne $a^2 = b^2$, mais pas l'inverse : $(-2)^2 = 2^2$ alors que $-2 \neq 2$. Élever au carré peut donc **ajouter** des solutions parasites. Il faut vérifier chaque valeur dans l'équation de départ.
:::

:::exemple Une équation avec une racine carrée
Résous $\sqrt{x + 6} = x$.

1. On élève au carré : $x + 6 = x^2$, soit $x^2 - x - 6 = 0$.
2. Les racines sont $x = 3$ et $x = -2$.
3. Vérification : $\sqrt{9} = 3$, correct. $\sqrt{4} = 2$ et pas $-2$ : solution parasite.

Donc $S = \{3\}$.
:::

## 3.2 Les équations et leurs paramètres
{{slides 3}}

Un **modèle** est une description simplifiée de la réalité avec des équations. Les économistes s'en servent pour relier des grandeurs : prix et quantité, revenu et consommation.

La relation la plus simple est :

$$y = ax + b$$

- $x$ et $y$ sont les **variables** : les grandeurs qui changent ;
- $a$ et $b$ sont les **paramètres** : des nombres fixés pour une situation donnée, qu'on laisse sous forme de lettres pour traiter tous les cas d'un coup.

:::intuition Le sens de a et de b
Quand $x$ augmente d'une unité, $y$ passe de $ax + b$ à $a(x+1) + b$, donc augmente de $a$. C'est ce que dit la slide : la variation est **toujours la même**. Le paramètre $b$ est la valeur de $y$ quand $x = 0$.
:::

:::exemple Coût d'une impression
Une imprimerie demande $20$ euros de frais fixes et $0{,}10$ euro par page. Le coût de $x$ pages est $y = 0{,}1x + 20$. Ici $a = 0{,}1$ et $b = 20$. Pour $300$ pages : $y = 50$ euros. Pour un budget de $80$ euros, on résout $0{,}1x + 20 = 80$, donc $x = 600$ pages.
:::

```graph
{
  "x": [0, 700], "y": [0, 100], "xlabel": "pages", "ylabel": "coût (euros)",
  "courbes": [{"f": "0.1*x+20", "label": "y = 0,1x + 20", "couleur": "bleu"}],
  "points": [{"x": 300, "y": 50, "label": "(300, 50)"}, {"x": 600, "y": 80, "label": "(600, 80)"}],
  "legende": "Une droite : chaque page supplémentaire ajoute le même montant. Elle part de 20 euros, les frais fixes."
}
```

### Résoudre quand il y a des paramètres

On isole l'inconnue comme avec des nombres. Mais avant de diviser par une expression avec un paramètre, on se demande si elle peut être nulle.

:::exemple Discuter selon le paramètre m
Résous $(m - 2)x = m^2 - 4$, d'inconnue $x$.

On remarque que $m^2 - 4 = (m - 2)(m + 2)$.

- Si $m \neq 2$, on divise par $m - 2$ : $x = m + 2$. Une solution.
- Si $m = 2$, l'équation devient $0 \cdot x = 0$. Tous les réels sont solutions.
:::

:::methode Équation a x = c avec paramètres
1. Si $a \neq 0$ : une seule solution, $x = c/a$.
2. Si $a = 0$ et $c \neq 0$ : aucune solution.
3. Si $a = 0$ et $c = 0$ : une infinité de solutions.
:::

### Le modèle macroéconomique

C'est l'exemple type d'équations à paramètres. Pour une économie fermée et sans État :

$$Y = C + I \qquad C = a + bY$$

- $Y$ est le revenu national (la production) ;
- $C$ est la consommation totale ;
- $I$ est l'investissement, considéré comme donné ;
- $a$ est la consommation incompressible (même sans revenu), avec $a > 0$ ;
- $b$ est la **propension marginale à consommer** : la part d'un euro de revenu en plus qui est consommée, avec $0 < b < 1$.

On cherche $Y$ et $C$. On remplace $C$ dans la première équation :

$$Y = a + bY + I \Longleftrightarrow Y - bY = a + I \Longleftrightarrow (1 - b)Y = a + I$$

Comme $b < 1$, le nombre $1 - b$ n'est pas nul : on peut diviser.

:::formule Équilibre du modèle keynésien simple
Si $Y = C + I$ et $C = a + bY$ avec $0 < b < 1$ :
$$Y = \frac{a + I}{1 - b} \qquad C = \frac{a + bI}{1 - b}$$
Le nombre $\frac{1}{1 - b}$ est le **multiplicateur**.
:::

:::exemple Avec des chiffres
Prends $a = 100$, $b = 0{,}8$ et $I = 200$. Alors $Y = \frac{300}{0{,}2} = 1500$ et $C = 100 + 0{,}8 \times 1500 = 1300$. Contrôle : $C + I = 1300 + 200 = 1500 = Y$.
:::

:::eco Le multiplicateur
Si $I$ augmente de $10$ (de $200$ à $210$), $Y$ passe à $1550$ : il monte de $50$, soit $5$ fois plus. La raison : un euro investi devient un revenu, dont $80$ % sont dépensés, ce qui crée un nouveau revenu, et ainsi de suite.
:::

## 3.3 Les équations du second degré
{{slides 4-5}}

:::def Équation du second degré
Une équation de la forme $ax^2 + bx + c = 0$ avec $a \neq 0$. Les nombres $a$, $b$, $c$ sont les **coefficients**. Une solution s'appelle aussi une **racine**.
:::

Pourquoi $a \neq 0$ ? Si $a = 0$, le terme en $x^2$ disparaît et l'équation est du premier degré.

Comme $a \neq 0$, on peut tout diviser par $a$. On obtient l'équation équivalente

$$x^2 + px + q = 0 \quad \text{avec} \quad p = \frac{b}{a}, \quad q = \frac{c}{a}$$

### La formule, et d'où elle vient

L'idée est la **complétion du carré** : transformer le début en un carré parfait, à l'aide de $(x + h)^2 = x^2 + 2hx + h^2$.

:::exemple Sur des nombres d'abord
Résous $x^2 + 6x + 5 = 0$.

1. $x^2 + 6x$ est le début de $(x + 3)^2 = x^2 + 6x + 9$.
2. L'équation s'écrit $x^2 + 6x = -5$. On ajoute $9$ des deux côtés : $(x + 3)^2 = 4$.
3. Donc $x + 3 = 2$ ou $x + 3 = -2$.
4. Les solutions sont $x = -1$ et $x = -5$.
:::

Maintenant avec des lettres.

1. On divise par $a$ et on passe la constante à droite : $x^2 + \frac{b}{a}x = -\frac{c}{a}$.
2. Le début est celui de $\left(x + \frac{b}{2a}\right)^2$. On ajoute $\left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}$ des deux côtés :

$$\left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a}$$

3. On met le membre de droite au même dénominateur :

$$\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}$$

4. À gauche on a un carré, jamais négatif. En bas à droite, $4a^2 > 0$. Il faut donc $b^2 - 4ac \geq 0$.
5. On prend les deux racines carrées possibles :

$$x + \frac{b}{2a} = \pm\frac{\sqrt{b^2 - 4ac}}{2a}$$

6. On isole $x$ et on obtient la formule.

:::formule Racines d'une équation du second degré
Pour $ax^2 + bx + c = 0$ avec $a \neq 0$, on calcule le **discriminant** $\Delta = b^2 - 4ac$.

- Si $\Delta > 0$ : deux solutions $x = \frac{-b \pm \sqrt{\Delta}}{2a}$
- Si $\Delta = 0$ : une seule solution (dite double) $x = -\frac{b}{2a}$
- Si $\Delta < 0$ : aucune solution réelle
:::

Le symbole $\pm$ veut dire « une fois avec $+$, une fois avec $-$ ».

Graphiquement, les solutions sont les abscisses des points où la parabole $y = ax^2 + bx + c$ coupe l'axe horizontal.

```graph
{
  "x": [-2, 6], "y": [-3, 8], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^2-4*x+3", "label": "Δ > 0", "couleur": "bleu"},
    {"f": "x^2-4*x+4", "label": "Δ = 0", "couleur": "vert"},
    {"f": "x^2-4*x+6", "label": "Δ < 0", "couleur": "rose"}
  ],
  "points": [{"x": 1, "y": 0, "label": "1"}, {"x": 3, "y": 0, "label": "3"}, {"x": 2, "y": 0}],
  "legende": "Deux points sur l'axe si Δ > 0, un seul si Δ = 0, aucun si Δ < 0."
}
```

:::exemple Les trois cas
- $2x^2 - 5x - 3 = 0$ : $\Delta = 25 + 24 = 49$, donc $x = \frac{5 \pm 7}{4}$. Solutions $3$ et $-\frac{1}{2}$.
- $4x^2 - 12x + 9 = 0$ : $\Delta = 144 - 144 = 0$. Solution unique $\frac{3}{2}$.
- $x^2 + 2x + 5 = 0$ : $\Delta = 4 - 20 = -16$. Aucune solution réelle.
:::

:::piege Les erreurs de signe
- Avec $b = -5$, on a $-b = 5$ et $b^2 = (-5)^2 = 25$, jamais $-25$.
- Avec $c$ négatif, $-4ac$ devient positif.
- Le dénominateur $2a$ divise **tout** le numérateur, pas seulement la racine.
- Ordonne d'abord l'équation : tout d'un côté, zéro de l'autre.
:::

:::intuition Les raccourcis
Pas besoin de la formule si $c = 0$ ($x(ax + b) = 0$) ou si $b = 0$ ($x^2 = -c/a$).
:::

### La factorisation

**Factoriser**, c'est écrire une somme sous forme de produit.

:::formule Factorisation du trinôme
Si $x_1$ et $x_2$ sont les racines de $ax^2 + bx + c = 0$ :
$$ax^2 + bx + c = a(x - x_1)(x - x_2)$$
Si $\Delta = 0$, on a $x_1 = x_2$. Si $\Delta < 0$, le trinôme ne se factorise pas avec des réels.
:::

Exemple : $2x^2 - 5x - 3 = 2(x - 3)(x + 0{,}5) = (x - 3)(2x + 1)$. N'oublie pas le facteur $a$ devant.

### Somme et produit des racines

Prends $a = 1$. On a $x^2 + px + q = (x - x_1)(x - x_2)$ pour tout $x$. On développe le membre de droite :

$$(x - x_1)(x - x_2) = x^2 - (x_1 + x_2)x + x_1 x_2$$

Deux polynômes égaux pour tout $x$ ont les mêmes coefficients. On identifie donc $p = -(x_1 + x_2)$ et $q = x_1 x_2$.

:::formule Somme et produit des racines
Si $x_1$ et $x_2$ sont les racines de $x^2 + px + q = 0$ :
$$x_1 + x_2 = -p \qquad x_1 x_2 = q$$
Pour $ax^2 + bx + c = 0$ : $x_1 + x_2 = -\frac{b}{a}$ et $x_1 x_2 = \frac{c}{a}$.
:::

On peut le vérifier avec la formule : en additionnant $\frac{-b + \sqrt{\Delta}}{2a}$ et $\frac{-b - \sqrt{\Delta}}{2a}$, les racines carrées s'annulent et il reste $-\frac{b}{a}$.

:::exemple À quoi ça sert
- Contrôler un résultat : pour $2x^2 - 5x - 3 = 0$, $3 + (-0{,}5) = 2{,}5 = \frac{5}{2}$ et $3 \times (-0{,}5) = -1{,}5 = -\frac{3}{2}$.
- Deviner les racines : $x^2 - 7x + 10 = 0$. On cherche deux nombres de somme $7$ et de produit $10$ : ce sont $2$ et $5$.
- Trouver la seconde racine : si $x = 4$ résout $x^2 - x - 12 = 0$, l'autre vaut $1 - 4 = -3$.
:::

## 3.4 Systèmes de deux équations à deux inconnues
{{slides 6}}

:::def Système et solution
Un **système** est un ensemble d'équations qui doivent être vraies **en même temps**. Une solution d'un système à deux inconnues est un couple $(x, y)$ qui vérifie les deux équations.
:::

La slide pose le système suivant sans le résoudre :

$$2x + 3y = 18 \qquad (1)$$
$$3x - 4y = -7 \qquad (2)$$

On le résout de deux façons.

### Méthode 1 : la substitution

On isole une inconnue dans une équation, puis on la remplace dans l'autre.

1. De (1) : $2x = 18 - 3y$, donc $x = 9 - 1{,}5y$.
2. Dans (2) : $3(9 - 1{,}5y) - 4y = -7$.
3. On développe : $27 - 4{,}5y - 4y = -7$, donc $-8{,}5y = -34$.
4. $y = 4$, puis $x = 9 - 6 = 3$.

### Méthode 2 : la combinaison

On multiplie les équations pour obtenir le même coefficient devant une inconnue, puis on soustrait.

1. $3 \times (1)$ : $6x + 9y = 54$.
2. $2 \times (2)$ : $6x - 8y = -14$.
3. On soustrait la seconde de la première : $17y = 68$, donc $y = 4$.
4. Dans (1) : $2x + 12 = 18$, donc $x = 3$.

**Solution : $(x, y) = (3, 4)$.** Contrôle dans les deux équations : $6 + 12 = 18$ et $9 - 16 = -7$.

:::methode Choisir sa méthode
1. Une inconnue a un coefficient $1$ ou $-1$ : substitution.
2. Sinon : combinaison, qui évite les fractions.
3. Dans les deux cas, vérifie le couple dans **les deux** équations.
:::

### Le sens graphique

Chaque équation est une droite : (1) donne $y = 6 - \frac{2}{3}x$ et (2) donne $y = 0{,}75x + 1{,}75$. La solution est leur point d'intersection.

```graph
{
  "x": [-1, 9], "y": [-1, 9], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "6-2*x/3", "label": "2x + 3y = 18", "couleur": "bleu"},
    {"f": "0.75*x+1.75", "label": "3x − 4y = −7", "couleur": "rose"}
  ],
  "points": [{"x": 3, "y": 4, "label": "(3, 4)"}],
  "segments": [{"de": [3, 0], "a": [3, 4], "pointille": true, "couleur": "gris"}, {"de": [0, 4], "a": [3, 4], "pointille": true, "couleur": "gris"}],
  "legende": "La solution du système est le seul point qui est sur les deux droites à la fois."
}
```

### Aucune solution, ou une infinité

Deux droites peuvent être sécantes, parallèles distinctes, ou confondues.

| Système | Ce qui se passe | Solutions |
|---|---|---|
| $x + 2y = 4$ et $x - y = 1$ | droites sécantes | une : $(2, 1)$ |
| $x + 2y = 4$ et $2x + 4y = 10$ | droites parallèles | aucune |
| $x + 2y = 4$ et $2x + 4y = 8$ | même droite | une infinité |

Dans la deuxième ligne, doubler la première équation donne $2x + 4y = 8$, qui contredit $2x + 4y = 10$. On tombe sur $0 = 2$ : **impossible**. Dans la troisième ligne, les deux équations disent la même chose. On tombe sur $0 = 0$. Les solutions sont tous les couples $(4 - 2t, t)$, où $t$ est un réel quelconque.

```graph
{
  "x": [-1, 7], "y": [-1, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "2-0.5*x", "label": "x + 2y = 4", "couleur": "bleu"},
    {"f": "2.5-0.5*x", "label": "2x + 4y = 10", "couleur": "orange"}
  ],
  "legende": "Deux droites parallèles ne se coupent jamais : le système n'a pas de solution."
}
```

:::formule Nombre de solutions d'un système 2 × 2
Pour $ax + by = e$ et $cx + dy = f$, on calcule $D = ad - bc$.

- Si $D \neq 0$ : une solution unique, $x = \frac{de - bf}{D}$ et $y = \frac{af - ce}{D}$.
- Si $D = 0$ : aucune solution ou une infinité (à départager en combinant les équations).
:::

Avec le système de la slide : $D = 2 \times (-4) - 3 \times 3 = -17 \neq 0$, donc une seule solution, comme trouvé.

:::eco L'équilibre d'un marché
Demande : $Q = 100 - 2P$. Offre : $Q = -20 + 4P$, avec $P$ le prix et $Q$ la quantité. À l'équilibre, les deux sont vraies en même temps : $100 - 2P = -20 + 4P$, donc $P = 20$ et $Q = 60$. C'est un système de deux équations résolu par substitution.
:::

:::piege Donner une demi-réponse
La solution d'un système est un **couple**. Après avoir trouvé $y$, calcule aussi $x$. Et respecte l'ordre : $(3, 4)$ n'est pas $(4, 3)$.
:::

## À retenir

1. Résoudre, c'est trouver **toutes** les solutions.
2. On a le droit d'ajouter un même nombre, et de multiplier ou diviser par un nombre non nul.
3. Ne divise jamais par une expression qui peut être nulle ; vérifie après une élévation au carré.
4. $ab = 0$ équivaut à $a = 0$ ou $b = 0$.
5. Second degré : $\Delta = b^2 - 4ac$ et $x = \frac{-b \pm \sqrt{\Delta}}{2a}$.
6. $ax^2 + bx + c = a(x - x_1)(x - x_2)$.
7. Somme des racines $-b/a$, produit $c/a$.
8. Un système 2 × 2 a une solution, aucune, ou une infinité.
9. Modèle $Y = C + I$, $C = a + bY$ : $Y = \frac{a + I}{1 - b}$.

**Tu dois savoir faire**

- Résoudre une équation du premier degré avec parenthèses et fractions.
- Discuter une équation selon un paramètre.
- Démontrer la formule du second degré par complétion du carré.
- Factoriser un trinôme.
- Résoudre un système par substitution et par combinaison.
- Calculer l'équilibre d'un marché ou d'un modèle macroéconomique.
