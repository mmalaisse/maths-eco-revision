## 2.1 Les nombres réels
{{slides 2-3}}

Ce chapitre est ta boîte à outils. Tout le reste du cours (équations, fonctions, dérivées) suppose que tu calcules sans hésiter. Commençons par les nombres eux-mêmes.

### Les familles de nombres

Chaque famille est créée parce que la précédente ne suffit plus.

- **Les entiers naturels** $\mathbb{N} = \{0, 1, 2, \ldots\}$ servent à compter. Problème : $3 - 5$ n'existe pas dans $\mathbb{N}$.
- **Les entiers relatifs** $\mathbb{Z} = \{0, \pm 1, \pm 2, \ldots\}$ ajoutent les négatifs (la slide dit « entiers rationnels », c'est le même ensemble). Le signe $\pm$ veut dire « plus ou moins ». Problème : $3/4$ n'existe pas dans $\mathbb{Z}$.
- **Les rationnels** $\mathbb{Q}$ sont les quotients $a/b$ de deux entiers, avec $b \neq 0$. Le symbole $\in$ veut dire « appartient à ».
- **Les irrationnels** ne peuvent pas s'écrire comme un quotient d'entiers : $\sqrt{2}$, $\pi$.
- **Les réels** $\mathbb{R}$ regroupent les rationnels et les irrationnels.

:::erratum Définition de Q : il manque b ≠ 0
La slide définit $\mathbb{Q}$ comme l'ensemble des $a/b$ avec $a, b \in \mathbb{Z}$. Il faut ajouter $b \neq 0$. Sans cette condition, $1/0$ serait un rationnel, alors que la division par zéro n'est pas définie.
:::

### Reconnaître un rationnel à ses décimales

La slide dit : l'écriture décimale d'un rationnel est soit **finie**, soit **périodique** (un bloc se répète sans fin).

- $1/4 = 0{,}25$ : finie.
- $1/3 = 0{,}3333\ldots$ : le bloc « 3 » se répète.
- $-10/11 = -0{,}909090\ldots$ : le bloc « 90 » se répète.

Pourquoi ? Quand tu poses la division de $a$ par $b$, chaque étape donne un reste compris entre $0$ et $b-1$. Il n'y a que $b$ restes possibles. Soit tu tombes sur $0$ (écriture finie), soit un reste revient, et les mêmes chiffres recommencent.

L'inverse est vrai aussi : toute écriture périodique est un rationnel.

:::methode Passer d'une écriture périodique à une fraction
1. Appelle le nombre $x$.
2. Multiplie par $10^k$, où $k$ est la longueur du bloc répété.
3. Soustrais $x$ : la partie qui se répète disparaît.
4. Isole $x$ et simplifie.
:::

:::exemple 0,454545… en fraction
On pose $x = 0{,}454545\ldots$. Le bloc « 45 » a deux chiffres, donc $100x = 45{,}454545\ldots$. Alors $100x - x = 45$, donc $99x = 45$ et $x = 45/99 = 5/11$.
:::

Un irrationnel a une écriture infinie **et non périodique** : $\sqrt{2} = 1{,}41421356\ldots$ ne se répète jamais.

### La droite réelle

À chaque réel correspond un point de la droite graduée, et inversement. Avec les réels, la droite n'a aucun « trou ». Avec les seuls rationnels, il manquerait par exemple le point $\sqrt{2}$.

La slide dit aussi que les rationnels et les irrationnels sont **denses** : entre deux nombres différents, aussi proches soient-ils, il y a toujours un rationnel et un irrationnel. Entre $0{,}1$ et $0{,}2$, il y a le rationnel $0{,}15$ et l'irrationnel $\sqrt{2}/10 = 0{,}1414\ldots$. En recommençant, tu en trouves une infinité.

Enfin, additionner, soustraire, multiplier ou diviser des réels donne un réel. Une seule exception : **on ne divise pas par zéro**.

:::intuition Pourquoi pas de division par zéro
Diviser $6$ par $2$, c'est chercher le nombre qui, multiplié par $2$, donne $6$. Diviser $6$ par $0$, ce serait chercher un nombre qui, multiplié par $0$, donne $6$. Aucun n'existe. Pour $0/0$, tous les nombres conviennent : pas de réponse unique non plus.
:::

## 2.2 Les puissances entières
{{slides 4}}

### Définition

:::def Puissance entière
Pour $n$ entier $\geq 1$ : $a^n = a \times a \times \cdots \times a$ ($n$ facteurs). $a$ est la **base**, $n$ l'**exposant**. De plus, pour $a \neq 0$ : $a^0 = 1$ et $a^{-n} = \dfrac{1}{a^n}$.
:::

$2^4 = 2 \times 2 \times 2 \times 2 = 16$. Il y a quatre facteurs, donc trois multiplications. C'est le « $n-1$ fois » de la slide.

### Pourquoi a⁰ = 1 et a⁻ⁿ = 1/aⁿ

Ce ne sont pas des hasards. Ce sont les seules valeurs qui gardent les règles de calcul vraies.

Regarde la suite $2^3 = 8$, $2^2 = 4$, $2^1 = 2$. Quand l'exposant baisse de 1, on divise par 2. Continue : $2^0 = 1$, $2^{-1} = 1/2$, $2^{-2} = 1/4$.

En formule : on veut que $a^r a^s = a^{r+s}$ reste vraie.

- Avec $s = 0$ : $a^r \cdot a^0 = a^{r+0} = a^r$. Le nombre $a^0$ ne change rien quand on multiplie par lui, donc $a^0 = 1$.
- Avec $r = n$ et $s = -n$ : $a^n \cdot a^{-n} = a^0 = 1$. Donc $a^{-n}$ est l'inverse de $a^n$ : $a^{-n} = 1/a^n$.

On exige $a \neq 0$ parce qu'on divise par $a^n$. Et pour $0^0$, le premier raisonnement donne $0 \cdot 0^0 = 0$ : toute valeur conviendrait, donc rien n'impose 1.

### Les cinq règles

:::formule Règles des puissances
Pour $a, b$ non nuls et $r, s$ entiers :
$$a^r a^s = a^{r+s} \qquad (a^r)^s = a^{rs} \qquad \frac{a^r}{a^s} = a^{r-s}$$
$$(ab)^r = a^r b^r \qquad \left(\frac{a}{b}\right)^r = \frac{a^r}{b^r} = a^r b^{-r}$$
:::

Elles viennent toutes du comptage des facteurs :

- $a^3 a^2 = (aaa)(aa) = a^5$ : on met les facteurs bout à bout.
- $(a^3)^2 = (aaa)(aaa) = a^6$ : deux paquets de trois.
- $a^5/a^2 = aaaaa/(aa) = a^3$ : on barre les facteurs communs.
- $(ab)^3 = ababab = aaa \cdot bbb$ : on change l'ordre.

:::exemple Simplifier une expression
$$\frac{(2x^3)^2 \, x^{-1}}{8x^2} = \frac{4x^6 \cdot x^{-1}}{8x^2} = \frac{4x^5}{8x^2} = \frac{x^3}{2}$$
Le carré porte sur le $2$ **et** sur $x^3$.
:::

:::piege Les quatre erreurs les plus fréquentes
- $(a+b)^2 \neq a^2 + b^2$ : la puissance ne se distribue pas sur une somme.
- $a^3 + a^2 \neq a^5$ : la règle d'addition des exposants vaut pour un **produit**.
- $-3^2 = -9$ mais $(-3)^2 = 9$ : sans parenthèses, le carré ne porte que sur $3$.
- $2x^{-1} = 2/x$, et non $1/(2x)$.
:::

### Croissance exponentielle et intérêts composés

Un montant $K$ croît de $p\,\%$ par an. Après un an, tu as l'ancien montant plus $p\,\%$ de ce montant :
$$K + K\frac{p}{100} = K\left(1 + \frac{p}{100}\right)$$
Augmenter de $p\,\%$, c'est donc **multiplier** par $1 + p/100$, appelé le coefficient multiplicateur. La deuxième année, on multiplie encore par ce coefficient, et ainsi de suite.

:::formule Intérêts composés
Un capital $K$ placé au taux de $p\,\%$ par an vaut, après $t$ années :
$$K\left(1+\frac{p}{100}\right)^t$$
Pour une baisse de $p\,\%$ par an, le coefficient est $1 - p/100$. Pour remonter de $t$ années dans le passé, on divise par le coefficient puissance $t$ (exposant $-t$).
:::

:::exemple 1 000 euros à 5 %
Après 3 ans : $1000 \times 1{,}05^3 = 1157{,}625$, soit environ $1157{,}63$ euros.
Après 10 ans : $1000 \times 1{,}05^{10} \approx 1628{,}89$ euros.
Il y a 3 ans, pour avoir 1 000 euros aujourd'hui, il fallait placer $1000 \times 1{,}05^{-3} \approx 863{,}84$ euros.
:::

:::eco Intérêts simples ou composés
Avec des intérêts **simples**, tu touches chaque année $5\,\%$ du capital de départ : après 10 ans, $1000 + 10 \times 50 = 1500$ euros. Avec des intérêts **composés**, les intérêts rapportent eux-mêmes des intérêts : $1628{,}89$ euros. La même formule sert pour le PIB, l'inflation ou une population.
:::

```graph
{
  "x": [0, 30], "y": [0, 4500], "xlabel": "années", "ylabel": "euros",
  "courbes": [
    {"f": "1000*1.05^x", "label": "composés", "couleur": "bleu"},
    {"f": "1000+50*x", "label": "simples", "couleur": "orange"}
  ],
  "legende": "1 000 euros à 5 % : les intérêts composés (courbe) s'écartent de plus en plus des intérêts simples (droite)."
}
```

:::piege Les pourcentages ne s'additionnent pas
Une hausse de $10\,\%$ puis une baisse de $10\,\%$ ne ramènent pas au départ : $1{,}10 \times 0{,}90 = 0{,}99$, soit une baisse de $1\,\%$. Et $5\,\%$ pendant 3 ans ne font pas $15\,\%$ mais environ $15{,}76\,\%$.
:::

## 2.3 Les règles de calcul algébrique
{{slides 5}}

### Regrouper les termes semblables

Une **expression algébrique** mêle des nombres et des lettres. Un **terme** est un morceau séparé par $+$ ou $-$. Deux termes sont **semblables** s'ils ont les mêmes lettres avec les mêmes exposants. On additionne alors leurs coefficients (les nombres devant).

L'exemple de la slide : $3xy - 5x^2y^3 + 2xy + 6y^3x^2 - 3x + 5yx + 8$.

- Les termes en $xy$ : $3xy + 2xy + 5yx = 10xy$ (car $yx = xy$).
- Les termes en $x^2y^3$ : $-5x^2y^3 + 6y^3x^2 = x^2y^3$.
- Restent $-3x$ et $8$.

Résultat : $x^2y^3 + 10xy - 3x + 8$.

### Développer

Tout repose sur la **distributivité** : $a(b+c) = ab + ac$. Pour deux parenthèses, chaque terme de la première multiplie chaque terme de la seconde :
$$(a+b)(c+d) = ac + ad + bc + bd$$
Attention au signe $-$ devant une parenthèse : $-(x - 4) = -x + 4$.

### Les trois identités remarquables

:::formule Identités remarquables
$$(a+b)^2 = a^2 + 2ab + b^2$$
$$(a-b)^2 = a^2 - 2ab + b^2$$
$$(a+b)(a-b) = a^2 - b^2$$
:::

Les preuves tiennent en une ligne chacune, avec la distributivité :

- $(a+b)^2 = (a+b)(a+b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$.
- $(a-b)^2 = (a-b)(a-b) = a^2 - ab - ba + b^2 = a^2 - 2ab + b^2$.
- $(a+b)(a-b) = a^2 - ab + ba - b^2 = a^2 - b^2$.

:::intuition La première identité en image
Dessine un carré de côté $a+b$. Découpe chaque côté en un morceau $a$ et un morceau $b$. Tu obtiens un carré $a^2$, un carré $b^2$ et deux rectangles $ab$. D'où le « double produit » $2ab$.
:::

:::exemple Elles servent aussi en calcul mental
- $51^2 = (50+1)^2 = 2500 + 100 + 1 = 2601$.
- $49^2 = (50-1)^2 = 2500 - 100 + 1 = 2401$.
- $52 \times 48 = (50+2)(50-2) = 2500 - 4 = 2496$.
:::

### Factoriser

Factoriser, c'est le chemin inverse : écrire une somme comme un **produit**. C'est indispensable pour simplifier une fraction, résoudre une équation (un produit est nul si l'un des facteurs est nul) et étudier un signe.

La slide donne $49 = 7 \times 7$ (le « x » écrit entre les deux 7 est le signe de multiplication) et
$$5x^2y^3 - 15xy^2 = 5xy^2(xy - 3)$$
Comment trouver $5xy^2$ ? Prends le plus grand diviseur commun des nombres ($5$), puis chaque lettre avec son plus petit exposant ($x^1$ et $y^2$). Vérifie en redéveloppant.

:::methode Factoriser dans le bon ordre
1. Mettre en évidence le facteur commun à tous les termes.
2. Chercher une identité remarquable dans ce qui reste.
3. Pour quatre termes, grouper deux par deux.
4. Redévelopper pour contrôler.
:::

:::exemple Trois factorisations
- $3x^3 - 12x = 3x(x^2 - 4) = 3x(x-2)(x+2)$.
- $x^2 + 6x + 9 = (x+3)^2$, car $6x = 2 \cdot x \cdot 3$ et $9 = 3^2$.
- $ax + ay + 2x + 2y = a(x+y) + 2(x+y) = (x+y)(a+2)$.
:::

:::piege La somme de deux carrés
$a^2 - b^2$ se factorise. $a^2 + b^2$ ne se factorise pas avec des réels. En particulier $x^2 + 9 \neq (x+3)^2$.
:::

## 2.4 Les fractions
{{slides 6}}

### Vocabulaire

Dans $\dfrac{a}{b}$, $a$ est le **numérateur** (en haut) et $b$ le **dénominateur** (en bas), avec $b \neq 0$. Pour des entiers positifs, une fraction **propre** a un numérateur plus petit que le dénominateur : elle est inférieure à 1 ($3/5$). Une fraction **impropre** a un numérateur plus grand : elle dépasse 1 ($7/5$), et peut s'écrire avec une partie entière : $7/5 = 1 + 2/5$. Avec un signe moins, on compare sans tenir compte du signe : $-7/2$ est impropre.

La slide s'arrête au vocabulaire. Voici toutes les opérations, qu'il faut maîtriser.

### Simplifier

On peut multiplier ou diviser le haut **et** le bas par un même nombre non nul :
$$\frac{ac}{bc} = \frac{a}{b}$$
Exemple : $\dfrac{18}{24} = \dfrac{6 \times 3}{6 \times 4} = \dfrac{3}{4}$.

:::piege On simplifie des facteurs, jamais des termes
$\dfrac{x+3}{x+5}$ ne se simplifie pas en $3/5$. Avec $x = 1$, la fraction vaut $4/6$, pas $3/5$. Factorise d'abord, barre ensuite.
:::

### Additionner et soustraire

Il faut un **dénominateur commun** : on n'additionne que des parts de même taille.

:::formule Opérations sur les fractions
Avec des dénominateurs non nuls :
$$\frac{a}{c} \pm \frac{b}{c} = \frac{a \pm b}{c} \qquad \frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}$$
$$\frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd} \qquad \frac{a/b}{c/d} = \frac{a}{b} \cdot \frac{d}{c} \; (c \neq 0) \qquad -\frac{a}{b} = \frac{-a}{b} = \frac{a}{-b}$$
:::

Le plus petit dénominateur commun évite les grands nombres. Pour $1/6 + 3/4$, on prend $12$ :
$$\frac{1}{6} + \frac{3}{4} = \frac{2}{12} + \frac{9}{12} = \frac{11}{12}$$

### Multiplier et diviser

Pour multiplier, pas besoin de dénominateur commun : $\dfrac{2}{3} \cdot \dfrac{9}{4} = \dfrac{18}{12} = \dfrac{3}{2}$.

Diviser par une fraction, c'est multiplier par son **inverse** : $\dfrac{3}{5} : \dfrac{9}{10} = \dfrac{3}{5} \cdot \dfrac{10}{9} = \dfrac{2}{3}$.

### Avec des lettres

Mêmes règles. On factorise les dénominateurs et on note les valeurs interdites.

:::exemple Une soustraction avec des lettres
$$\frac{2}{x-1} - \frac{1}{x+1} = \frac{2(x+1) - (x-1)}{(x-1)(x+1)} = \frac{x+3}{x^2-1} \qquad (x \neq 1 \text{ et } x \neq -1)$$
La parenthèse autour de $x-1$ est obligatoire : le signe $-$ porte sur les deux termes.
:::

:::exemple Une simplification avec des lettres
$$\frac{x^2-4}{x^2+2x} = \frac{(x-2)(x+2)}{x(x+2)} = \frac{x-2}{x} \qquad (x \neq 0 \text{ et } x \neq -2)$$
:::

:::eco Coût moyen
Le coût moyen est le coût total divisé par la quantité $q$. Si le coût total vaut $500 + 4q$, le coût moyen vaut $\dfrac{500+4q}{q} = \dfrac{500}{q} + 4$. On a le droit de couper le **numérateur** en deux, jamais le dénominateur.
:::

## 2.5 Les exposants fractionnaires
{{slides 7-8}}

La question de la slide : que vaut $a^x$ quand $x$ est une fraction ? La réponse est dictée par une exigence : les règles des puissances doivent rester vraies.

### La racine carrée

Si $a^r a^s = a^{r+s}$ reste vraie, alors $a^{1/2} \cdot a^{1/2} = a^{1/2+1/2} = a^1 = a$. Le nombre $a^{1/2}$ est donc un nombre dont le carré vaut $a$.

:::def Racine carrée
Pour $a \geq 0$, $\sqrt{a} = a^{1/2}$ est **le** nombre positif ou nul dont le carré vaut $a$.
:::

Pourquoi faut-il $a \geq 0$ ? Un carré n'est jamais négatif : $3^2 = 9$ et $(-3)^2 = 9$. Donc $\sqrt{-9}$ n'existe pas dans $\mathbb{R}$.

:::piege √4 vaut 2, pas ±2
L'équation $x^2 = 4$ a **deux** solutions : $x = 2$ et $x = -2$. Le symbole $\sqrt{4}$ désigne seulement la positive. Élever les deux membres à la puissance $1/2$ fait perdre la solution négative. Écris $x = \pm\sqrt{4}$. De même, $\sqrt{x^2} = \lvert x\rvert$ (la valeur absolue, voir 2.7).
:::

:::formule Règles des racines carrées
Pour $a \geq 0$ et $b > 0$ :
$$\sqrt{ab} = \sqrt{a}\sqrt{b} \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$$
En revanche, si $a > 0$ et $b > 0$ : $\sqrt{a+b} \neq \sqrt{a} + \sqrt{b}$.
:::

Pourquoi le produit marche : le carré de $\sqrt{a}\sqrt{b}$ vaut $ab$. Pourquoi la somme échoue : le carré de $\sqrt{a}+\sqrt{b}$ vaut $a + b + 2\sqrt{a}\sqrt{b}$, avec un double produit en trop. Contre-exemple à retenir : $\sqrt{9+16} = \sqrt{25} = 5$, alors que $\sqrt{9} + \sqrt{16} = 7$.

:::methode Simplifier une racine et rendre un dénominateur rationnel
1. Sors les carrés parfaits : $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$.
2. Pour $\dfrac{1}{\sqrt{3}}$, multiplie haut et bas par $\sqrt{3}$ : $\dfrac{\sqrt{3}}{3}$.
3. Pour $\dfrac{1}{\sqrt{5}-2}$, multiplie par le **conjugué** $\sqrt{5}+2$ (même expression, signe central changé) : $\dfrac{\sqrt5+2}{5-4} = \sqrt{5}+2$.
:::

### La racine n-ième

$a^{1/n}$, aussi noté $\sqrt[n]{a}$, avec $n$ entier $\geq 1$, est un nombre qui, élevé à la puissance $n$, redonne $a$. Il faut distinguer deux cas.

- **$n$ pair** (2, 4, 6…) : il faut $a \geq 0$, et on prend la racine positive. $\sqrt[4]{81} = 3$.
- **$n$ impair** (3, 5…) : $a$ peut être négatif. $(-8)^{1/3} = -2$ car $(-2)^3 = -8$. Une puissance impaire conserve le signe.

```graph
{
  "x": [-4, 4], "y": [-2.5, 2.5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "sqrt(x)", "label": "√x", "couleur": "bleu", "de": 0},
    {"f": "cbrt(x)", "label": "∛x", "couleur": "rose"}
  ],
  "points": [{"x": 4, "y": 2, "label": "(4, 2)"}, {"x": -1, "y": -1, "label": "(−1, −1)"}],
  "legende": "La racine carrée n'existe que pour x ≥ 0. La racine cubique existe pour tout réel."
}
```

### Le cas général p/q

Soit $p$ un entier relatif et $q$ un entier $\geq 1$. Comme $\dfrac{p}{q} = \dfrac{1}{q} \cdot p = p \cdot \dfrac{1}{q}$, la règle $(a^r)^s = a^{rs}$ donne deux écritures.

:::formule Exposant fractionnaire
Pour $a > 0$, $p$ entier relatif et $q$ entier $\geq 1$ :
$$a^{p/q} = \left(\sqrt[q]{a}\right)^p = \sqrt[q]{a^p}$$
Le dénominateur $q$ est l'indice de la racine, le numérateur $p$ la puissance.
:::

:::erratum La règle sur a^(p/q) demande a > 0
Les slides écrivent $a^{p/q} = (a^p)^{1/q}$ sans condition sur $a$. Avec $a < 0$, on peut obtenir une contradiction : $(-8)^{1/3} = -2$, mais en écrivant $1/3 = 2/6$, on trouve $\left((-8)^2\right)^{1/6} = 64^{1/6} = 2$. La formule générale s'emploie pour $a > 0$.
:::

:::exemple Calculer sans calculatrice
- $8^{2/3} = (\sqrt[3]{8})^2 = 2^2 = 4$.
- $25^{3/2} = (\sqrt{25})^3 = 125$.
- $16^{-3/4} = \dfrac{1}{(\sqrt[4]{16})^3} = \dfrac{1}{8}$.

Commence par la racine : les nombres restent petits.
:::

:::eco Taux de croissance annuel moyen
Un chiffre d'affaires passe de 100 à 133,1 en 3 ans. Le coefficient annuel $c$ vérifie $c^3 = 1{,}331$, donc $c = 1{,}331^{1/3} = 1{,}1$. La croissance moyenne est de $10\,\%$ par an, et non de $33{,}1/3 \approx 11\,\%$.
:::

## 2.6 Les inégalités
{{slides 9}}

### Ce que veut dire a > b

$a > b$ signifie $a - b > 0$ : la différence est positive. Sur la droite, $a$ est à droite de $b$. $a \geq b$ signifie $a - b \geq 0$ : « plus grand ou égal ».

Les propriétés de la slide découlent de cette définition et de deux faits : la somme et le produit de deux positifs sont positifs.

- Si $a > b$ et $b > 0$, alors $a$ est positif aussi, donc $a+b > 0$ et $ab > 0$.
- Si $a \geq b$, alors $a + c \geq b + c$, car la différence $a-b$ ne change pas.
- Si $a > b$ et $b > c$, alors $a > c$, car $a - c = (a-b) + (b-c)$.
- Si $a > b$ et $c > d$, alors $a + c > b + d$, car $(a+c) - (b+d) = (a-b) + (c-d)$, somme de deux positifs. Attention, on ne peut pas soustraire deux inégalités : $5 > 4$ et $3 > 1$, mais $5 - 3 < 4 - 1$.

### Pourquoi le sens change quand on multiplie par un négatif

On part de $a > b$, donc $a - b > 0$. On calcule $ac - bc = (a-b)c$.

- Si $c > 0$ : positif fois positif donne positif. Donc $ac > bc$.
- Si $c < 0$ : positif fois négatif donne négatif. Donc $ac < bc$.

:::intuition L'effet miroir
$5 > 2$. Multiplie par $-1$ : tu obtiens $-5$ et $-2$. Sur la droite, tout est retourné autour de zéro. $-5$ est maintenant à gauche : $-5 < -2$. Avec les dettes : devoir 5 euros est pire que devoir 2 euros.
:::

:::formule Règles des inéquations
Ajouter ou soustraire un même nombre : le sens est conservé. Multiplier ou diviser par un nombre **positif** : conservé. Multiplier ou diviser par un nombre **négatif** : le sens est **inversé**.
:::

:::exemple Une inéquation du premier degré
$7 - 3x > 1$. On soustrait 7 : $-3x > -6$. On divise par $-3$ et on **inverse** : $x < 2$. Solutions : $]-\infty, 2[$.
Contrôle : $x = 0$ donne $7 > 1$, vrai. $x = 3$ donne $-2 > 1$, faux.
:::

:::piege Multiplier par une expression de signe inconnu
Pour résoudre $\dfrac{1}{x} < 1$, ne multiplie pas par $x$ : tu ignores son signe. Écris $\dfrac{1}{x} - 1 < 0$, soit $\dfrac{1-x}{x} < 0$, puis étudie le signe. Si $x < 0$ : haut positif, bas négatif, quotient négatif. Si $0 < x < 1$ : tout est positif. Si $x > 1$ : haut négatif, bas positif, quotient négatif. Réponse : $x < 0$ ou $x > 1$. En multipliant par $x$, tu aurais perdu les solutions négatives.
:::

### La question de la slide : (x − 1)(3 − x) > 0

Un produit est positif quand ses deux facteurs ont le **même signe**. Chaque facteur change de signe en un seul point : $x - 1$ s'annule en $1$, et $3 - x$ en $3$. Attention : $3 - x$ est positif **avant** 3.

| $x$ | $x<1$ | $x=1$ | $1<x<3$ | $x=3$ | $x>3$ |
|---|---|---|---|---|---|
| $x-1$ | $-$ | $0$ | $+$ | $+$ | $+$ |
| $3-x$ | $+$ | $+$ | $+$ | $0$ | $-$ |
| produit | $-$ | $0$ | $+$ | $0$ | $-$ |

On veut un produit **strictement** positif :
$$S = \,]1, 3[$$
$S$ désigne l'ensemble des solutions.

```graph
{
  "x": [-1, 5], "y": [-4, 2], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "(x-1)*(3-x)", "label": "y = (x−1)(3−x)", "couleur": "bleu"}],
  "zones": [{"entre": ["(x-1)*(3-x)", "0"], "de": 1, "a": 3, "couleur": "vert"}],
  "points": [{"x": 1, "y": 0, "ouvert": true}, {"x": 3, "y": 0, "ouvert": true}],
  "legende": "Le produit est positif là où la courbe passe au-dessus de l'axe : entre 1 et 3, bornes exclues."
}
```

## 2.7 Les intervalles et la valeur absolue
{{slides 10-11}}

### Les intervalles

Un intervalle contient **tous** les réels situés entre deux bornes. Le crochet tourné vers l'intérieur inclut la borne, vers l'extérieur il l'exclut.

| Notation | Signifie | Nom |
|---|---|---|
| $[a, b]$ | $a \leq x \leq b$ | fermé |
| $]a, b[$ | $a < x < b$ | ouvert |
| $]a, b]$ | $a < x \leq b$ | semi-ouvert à gauche |
| $[a, b[$ | $a \leq x < b$ | semi-ouvert à droite |
| $[a, +\infty[$ | $x \geq a$ | non borné |
| $]-\infty, b[$ | $x < b$ | non borné |
| $]-\infty, +\infty[$ | tout réel | $\mathbb{R}$ |

Un intervalle est **borné** si ses deux bornes sont finies : $]-1, 2[$ l'est, $[-1, +\infty[$ non. Le symbole $\infty$ (infini) n'est pas un nombre : le crochet est toujours ouvert de son côté.

Deux symboles utiles pour écrire les solutions : $\cup$ (**union** : dans l'un ou dans l'autre) et $\cap$ (**intersection** : dans les deux à la fois). Par exemple $[0, 5] \cap \,]3, 8] = \,]3, 5]$.

### La valeur absolue

:::def Valeur absolue
$$\lvert x\rvert = \begin{cases} x & \text{si } x \geq 0 \\ -x & \text{si } x < 0 \end{cases}$$
:::

La slide sépare trois cas, avec $\lvert 0\rvert = 0$. C'est la même chose. Si $x$ est négatif, $-x$ est positif : $\lvert -7\rvert = -(-7) = 7$. Une valeur absolue n'est donc jamais négative.

```graph
{
  "x": [-4, 4], "y": [-1, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "abs(x)", "label": "y = |x|", "couleur": "violet"}],
  "legende": "La valeur absolue forme un V : y = −x à gauche de zéro, y = x à droite."
}
```

### La distance

La distance entre deux points $x_1$ et $x_2$ de la droite vaut $\lvert x_1 - x_2\rvert = \lvert x_2 - x_1\rvert$ : l'ordre ne compte pas. Entre $-3$ et $5$ : $\lvert -3-5\rvert = 8$.

:::intuition Lire une valeur absolue
$\lvert x - a\rvert$ se lit « la distance entre $x$ et $a$ ». Et $\lvert x + 2\rvert = \lvert x - (-2)\rvert$ est la distance à $-2$.
:::

### Équations et inéquations

:::formule Valeur absolue : équations et inéquations
Pour $b > 0$ :
$$\lvert x-a\rvert = b \iff x = a - b \text{ ou } x = a + b$$
$$\lvert x-a\rvert < b \iff a - b < x < a + b$$
$$\lvert x-a\rvert > b \iff x < a - b \text{ ou } x > a + b$$
:::

Le signe $\iff$ veut dire « équivaut à ». La logique : on cherche les points situés à une distance égale à $b$, inférieure à $b$ ou supérieure à $b$ du point $a$.

:::exemple Trois cas
- $\lvert x-2\rvert = 3$ : $x = -1$ ou $x = 5$.
- $\lvert x-2\rvert < 3$ : $x \in \,]-1, 5[$.
- $\lvert 2x+1\rvert \geq 7$ : soit $2x+1 \geq 7$, donc $2x \geq 6$ et $x \geq 3$. Soit $2x+1 \leq -7$, donc $2x \leq -8$ et $x \leq -4$. Solutions : $]-\infty, -4] \cup [3, +\infty[$.
:::

```graph
{
  "x": [-3, 7], "y": [-1, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "abs(x-2)", "label": "y = |x−2|", "couleur": "bleu"},
    {"f": "3", "label": "y = 3", "couleur": "orange", "pointille": true}
  ],
  "points": [{"x": -1, "y": 3, "ouvert": true}, {"x": 5, "y": 3, "ouvert": true}],
  "legende": "|x−2| < 3 : le V passe sous la droite y = 3 entre x = −1 et x = 5."
}
```

:::piege Second membre négatif
$\lvert x-4\rvert = -2$ n'a aucune solution, et $\lvert x-4\rvert < -2$ non plus. $\lvert x-4\rvert > -2$ est vrai pour tout $x$.
:::

## 2.8 Les tableaux de signes
{{slides 12}}

Un tableau de signes résout une inéquation du type « produit ou quotient comparé à zéro ». Il marche parce que le signe d'un produit ne dépend que des signes de ses facteurs, et qu'un facteur comme $x-4$ ne change de signe que là où il s'annule. Entre deux zéros, tous les signes sont donc fixes.

:::methode Construire un tableau de signes
1. Mettre **zéro** d'un côté.
2. Factoriser l'autre côté (une seule fraction s'il y a des dénominateurs).
3. Chercher la valeur qui annule chaque facteur, et les ranger par ordre croissant.
4. Écrire une ligne par facteur. Pour $mx + p$ avec $m > 0$ : $-$ avant le zéro, $+$ après. Si $m < 0$, c'est l'inverse.
5. Appliquer la règle des signes colonne par colonne.
6. Lire les solutions. Bornes incluses seulement si $\geq$ ou $\leq$ ; un zéro du dénominateur est toujours exclu.
:::

### L'exemple de la slide : (x − 4)(x + 2) > 0

Les facteurs s'annulent en $-2$ et en $4$.

| $x$ | $x<-2$ | $x=-2$ | $-2<x<4$ | $x=4$ | $x>4$ |
|---|---|---|---|---|---|
| $x+2$ | $-$ | $0$ | $+$ | $+$ | $+$ |
| $x-4$ | $-$ | $-$ | $-$ | $0$ | $+$ |
| produit | $+$ | $0$ | $-$ | $0$ | $+$ |

$$S = \,]-\infty, -2[ \,\cup\, ]4, +\infty[$$

```graph
{
  "x": [-4, 6], "y": [-10, 10], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "(x-4)*(x+2)", "label": "y = (x−4)(x+2)", "couleur": "rose"}],
  "points": [{"x": -2, "y": 0, "ouvert": true}, {"x": 4, "y": 0, "ouvert": true}],
  "legende": "La courbe est au-dessus de l'axe à gauche de −2 et à droite de 4."
}
```

### Un quotient : (x − 2)/(x + 1) ≤ 0

Un quotient suit la même règle des signes qu'un produit. La différence : le dénominateur ne peut pas être nul. On note une **double barre** $\|$ à cet endroit.

| $x$ | $x<-1$ | $x=-1$ | $-1<x<2$ | $x=2$ | $x>2$ |
|---|---|---|---|---|---|
| $x-2$ | $-$ | $-$ | $-$ | $0$ | $+$ |
| $x+1$ | $-$ | $0$ | $+$ | $+$ | $+$ |
| quotient | $+$ | $\|$ | $-$ | $0$ | $+$ |

$$S = \,]-1, 2]$$
La borne $2$ est prise (le quotient vaut 0). La borne $-1$ est exclue (le quotient n'existe pas).

:::piege Ne pas développer
Pour un signe, la forme factorisée est la bonne. Si tu développes $(x-4)(x+2)$ en $x^2 - 2x - 8$, tu perds l'information. Et $(x-4)(x+2) > 0$ ne signifie pas « $x > 4$ et $x > -2$ » : deux facteurs négatifs donnent aussi un produit positif.
:::

:::eco Seuil de rentabilité
Si le profit vaut $(q - 20)(100 - q)$ pour une quantité $q \geq 0$, le tableau de signes montre que l'entreprise gagne de l'argent pour $20 < q < 100$. En dessous, elle ne produit pas assez. Au-dessus, ses coûts l'emportent.
:::

## 2.9 La sommation
{{slides 13}}

Le symbole $\sum$ (sigma majuscule, le « S » de somme) évite d'écrire de longues additions.

:::def Symbole de sommation
$$\sum_{i=1}^{n} x_i = x_1 + x_2 + \cdots + x_n$$
$i$ est l'**indice**, $1$ la borne de départ, $n$ la borne d'arrivée. $x_i$ est le terme numéro $i$. L'indice avance de 1 en 1.
:::

L'exemple de la slide : si $N_i$ est la population de la région numéro $i$ (la slide dit « région » puis « pays » : c'est la même chose ici), alors $\sum_{i=1}^{3} N_i = N_1 + N_2 + N_3$. Avec $11$, $6$ et $4$ millions, le total est $21$ millions. Avec $n$ pays, on écrit $\sum_{i=1}^{n} N_i$.

La lettre de l'indice n'a aucune importance : $\sum_{i=1}^{n} N_i = \sum_{j=1}^{n} N_j$. Le résultat ne dépend pas de $i$ : on parle d'indice **muet**.

:::exemple Lire une somme
- $\sum_{i=1}^{4} i^2 = 1 + 4 + 9 + 16 = 30$.
- $\sum_{k=3}^{6} (2k - 1) = 5 + 7 + 9 + 11 = 32$.

De $3$ à $6$, il y a $6 - 3 + 1 = 4$ termes.
:::

## 2.10 Les règles de calcul avec des sommes
{{slides 14}}

### Les trois règles de base

:::formule Règles des sommes
$$\sum_{i=1}^{n} (a_i + b_i) = \sum_{i=1}^{n} a_i + \sum_{i=1}^{n} b_i \qquad \sum_{i=1}^{n} c\,a_i = c \sum_{i=1}^{n} a_i \qquad \sum_{i=1}^{n} c = nc$$
$c$ est une constante : elle ne dépend pas de l'indice $i$.
:::

Ce sont des propriétés de l'addition écrites avec $\sum$. La première : on change l'ordre des termes. La deuxième : on met $c$ en évidence. La troisième : on additionne $n$ fois le même nombre ($\sum_{i=1}^{5} 3 = 15$, pas $3$). La slide la tire de la deuxième en prenant $a_i = 1$ : $\sum_{i=1}^{n} c \cdot 1 = c\sum_{i=1}^{n} 1 = c \cdot n$.

:::piege Ce qui ne marche pas
En général $\sum a_i b_i \neq \left(\sum a_i\right)\left(\sum b_i\right)$ et $\sum a_i^2 \neq \left(\sum a_i\right)^2$. Avec $1$ et $2$ : $1^2 + 2^2 = 5$, mais $(1+2)^2 = 9$.
:::

### La moyenne

:::formule Moyenne
La moyenne de $T$ nombres $x_1, \ldots, x_T$, notée $\mu_x$ (« mu indice x »), vaut
$$\mu_x = \frac{1}{T}\sum_{i=1}^{T} x_i$$
On en tire $\sum_{i=1}^{T} x_i = T\mu_x$.
:::

### La somme des écarts à la moyenne est nulle

L'**écart** d'une observation est $x_i - \mu_x$. Preuve, avec les règles ci-dessus ($\mu_x$ est une constante) :
$$\sum_{i=1}^{T} (x_i - \mu_x) = \sum_{i=1}^{T} x_i - \sum_{i=1}^{T} \mu_x = T\mu_x - T\mu_x = 0$$
Les écarts positifs compensent exactement les écarts négatifs. La moyenne est le point d'équilibre.

### La variance

La **variance** mesure la dispersion : c'est la moyenne des carrés des écarts. On met au carré pour empêcher la compensation.

:::formule Variance
$$\frac{1}{T}\sum_{i=1}^{T}(x_i-\mu_x)^2 = \frac{1}{T}\sum_{i=1}^{T} x_i^2 - \mu_x^2$$
La moyenne des carrés moins le carré de la moyenne.
:::

Preuve. On développe le carré avec l'identité remarquable, puis on sépare la somme :
$$\frac{1}{T}\sum_{i=1}^{T}(x_i^2 - 2\mu_x x_i + \mu_x^2) = \frac{1}{T}\sum_{i=1}^{T} x_i^2 - 2\mu_x \cdot \frac{1}{T}\sum_{i=1}^{T} x_i + \frac{1}{T} \cdot T\mu_x^2$$
Le facteur $2\mu_x$ est une constante, donc il sort de la somme ; et on additionne $T$ fois la constante $\mu_x^2$. Or $\dfrac{1}{T}\sum x_i = \mu_x$. Il reste
$$\frac{1}{T}\sum_{i=1}^{T} x_i^2 - 2\mu_x^2 + \mu_x^2 = \frac{1}{T}\sum_{i=1}^{T} x_i^2 - \mu_x^2$$

:::erratum Formule de la variance : la somme doit aller jusqu'à T
Sur la slide, les deux sommes de la formule de la variance vont jusqu'à $n$, alors que la moyenne porte sur $T$ nombres et qu'on divise par $T$. Il faut lire $\sum_{i=1}^{T}$ des deux côtés. Sinon, si $n \neq T$, l'égalité est fausse en général.
:::

:::exemple Vérifier sur trois notes
Notes : $8$, $12$, $13$. Moyenne : $33/3 = 11$.
Écarts : $-3$, $1$, $2$, de somme $0$.
Variance, première façon : $(9 + 1 + 4)/3 = 14/3$.
Deuxième façon : $(64+144+169)/3 - 121 = 377/3 - 363/3 = 14/3$.
:::

:::eco Risque d'un placement
Deux actions rapportent en moyenne $5\,\%$. Celle dont la variance est la plus grande a des rendements plus irréguliers : elle est plus risquée. La racine carrée de la variance s'appelle l'**écart-type**, exprimé dans la même unité que les données.
:::

### La somme des n premiers entiers

:::formule Somme des n premiers entiers
$$\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$$
:::

Preuve : écris la somme à l'endroit puis à l'envers.
$$S = 1 + 2 + \cdots + n \qquad S = n + (n-1) + \cdots + 1$$
En additionnant colonne par colonne, chaque paire vaut $n+1$, et il y a $n$ paires. Donc $2S = n(n+1)$. Pour $n = 100$ : $100 \times 101 / 2 = 5050$.

## 2.11 La formule du binôme de Newton
{{slides 15}}

Un **binôme** est une somme de deux termes, $a + b$. La formule donne $(a+b)^m$ pour tout entier $m \geq 1$ sans multiplier les parenthèses une à une.

### Factorielle et coefficients binomiaux

La **factorielle** $m!$ est le produit $1 \times 2 \times \cdots \times m$. Par convention $0! = 1$. Exemple : $4! = 24$.

:::formule Binôme de Newton
$$(a+b)^m = \sum_{k=0}^{m} \binom{m}{k} a^{m-k} b^k \qquad \text{avec} \qquad \binom{m}{k} = \frac{m!}{(m-k)!\,k!}$$
$\binom{m}{k}$ se lit « $k$ parmi $m$ ». On a $\binom{m}{0} = \binom{m}{m} = 1$, $\binom{m}{1} = m$ et $\binom{m}{k} = \binom{m}{m-k}$.
:::

Exemple : $\dbinom{4}{2} = \dfrac{4!}{2!\,2!} = \dfrac{24}{4} = 6$.

:::intuition D'où viennent ces coefficients
$(a+b)^4 = (a+b)(a+b)(a+b)(a+b)$. Pour développer, tu choisis $a$ ou $b$ dans chaque parenthèse. Le terme $a^2b^2$ apparaît chaque fois que tu choisis $b$ dans exactement 2 parenthèses sur 4. Il y a $4 \times 3 = 12$ façons de choisir une parenthèse puis une autre, mais chaque paire est comptée deux fois (1 puis 3, ou 3 puis 1). Il reste $12/2 = 6 = \binom{4}{2}$.
:::

### Le triangle de Pascal

Chaque ligne commence et finit par 1. Entre les deux, chaque nombre est la somme de deux voisins de la ligne précédente : dans la ligne 5, $1+4 = 5$ et $4+6 = 10$. La ligne $m$ donne les coefficients de $(a+b)^m$.

| $m$ | coefficients |
|---|---|
| 0 | 1 |
| 1 | 1, 1 |
| 2 | 1, 2, 1 |
| 3 | 1, 3, 3, 1 |
| 4 | 1, 4, 6, 4, 1 |
| 5 | 1, 5, 10, 10, 5, 1 |
| 6 | 1, 6, 15, 20, 15, 6, 1 |

:::formule Développements d'ordre 3 et 4
$$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$$
$$(a+b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$$
:::

Les exposants de $a$ descendent de $m$ à $0$, ceux de $b$ montent de $0$ à $m$. Leur somme vaut toujours $m$.

:::exemple Deux applications
$(x+3)^4 = x^4 + 4x^3 \cdot 3 + 6x^2 \cdot 9 + 4x \cdot 27 + 81 = x^4 + 12x^3 + 54x^2 + 108x + 81$.

$(x-2)^3$ : on prend $b = -2$. $x^3 + 3x^2(-2) + 3x(-2)^2 + (-2)^3 = x^3 - 6x^2 + 12x - 8$. Les signes alternent.
:::

:::eco Approcher un intérêt composé
$1{,}03^4 = (1 + 0{,}03)^4 = 1 + 0{,}12 + 0{,}0054 + 0{,}000108 + 0{,}00000081 = 1{,}12550881$. Les deux premiers termes ($1{,}12$) sont les intérêts simples. Le reste vient des intérêts sur les intérêts.
:::

## 2.12 Les doubles sommes
{{slides 16}}

### Deux indices

Quand une donnée dépend de deux critères, on la note $a_{ij}$ : ligne $i$, colonne $j$. Un tableau de $m$ lignes et $n$ colonnes s'appelle une **matrice**.

$$\sum_{i=1}^{m}\sum_{j=1}^{n} a_{ij}$$

Elle se lit de l'intérieur vers l'extérieur : pour chaque $i$, on fait varier $j$ de $1$ à $n$, puis on additionne les résultats sur $i$. C'est la somme des $m \times n$ cases.

:::formule Inversion des doubles sommes
$$\sum_{i=1}^{m}\sum_{j=1}^{n} a_{ij} = \sum_{j=1}^{n}\sum_{i=1}^{m} a_{ij}$$
Valable quand les bornes d'une somme ne dépendent pas de l'indice de l'autre.
:::

Tel quel, $\sum_i\sum_j a_{ij}$ se calcule ligne par ligne. La slide, elle, regroupe les cases colonne par colonne : $\sum_i a_{i1} + \sum_i a_{i2} + \cdots + \sum_i a_{in}$. Sommer par lignes ou par colonnes donne le même total, puisqu'on additionne les mêmes nombres dans un autre ordre.

:::exemple Un tableau 2 × 3
Ventes (en milliers d'unités) de 2 magasins ($i$) pour 3 produits ($j$) :

| | $j=1$ | $j=2$ | $j=3$ | total ligne |
|---|---|---|---|---|
| $i=1$ | 3 | 5 | 2 | **10** |
| $i=2$ | 4 | 1 | 6 | **11** |
| total colonne | **7** | **6** | **8** | **21** |

Par lignes : $10 + 11 = 21$. Par colonnes : $7 + 6 + 8 = 21$. Les totaux de ligne sont les ventes par magasin, ceux de colonne les ventes par produit.
:::

:::erratum Dernière ligne de la matrice
La slide écrit $a_{m1}, a_{2m2}, \ldots, a_{mn}$. Le deuxième élément est $a_{m2}$ (ligne $m$, colonne 2). « $a_{2m2}$ » est une faute de frappe.
:::

:::exemple Calculer une double somme avec une formule
$$\sum_{i=1}^{2}\sum_{j=1}^{3} ij = \sum_{i=1}^{2} (i + 2i + 3i) = \sum_{i=1}^{2} 6i = 6 + 12 = 18$$
Dans la somme sur $j$, l'indice $i$ est une constante.
:::

:::piege Quand une borne dépend de l'autre indice
Dans $\sum_{i=1}^{3}\sum_{j=1}^{i} a_{ij}$, la somme intérieure s'arrête à $i$ : c'est un triangle. On ne peut pas simplement échanger les deux sigmas. Il faut écrire $\sum_{j=1}^{3}\sum_{i=j}^{3} a_{ij}$.
:::

## À retenir

- $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$ (le signe $\subset$ veut dire « est inclus dans »). On ne divise jamais par zéro.
- $a^0 = 1$ et $a^{-n} = 1/a^n$ pour $a \neq 0$ ; les règles des puissances portent sur les produits, pas sur les sommes.
- Augmenter de $p\,\%$ pendant $t$ ans : multiplier par $(1+p/100)^t$.
- $(a \pm b)^2 = a^2 \pm 2ab + b^2$ et $(a+b)(a-b) = a^2 - b^2$.
- On ne simplifie une fraction que par un facteur commun.
- $a^{p/q} = \sqrt[q]{a^p}$ pour $a > 0$ ; $\sqrt{x^2} = \lvert x\rvert$.
- Multiplier une inégalité par un négatif inverse son sens.
- $\lvert x - a\rvert$ est la distance entre $x$ et $a$.
- La somme des écarts à la moyenne est nulle ; variance = moyenne des carrés moins carré de la moyenne.
- Les coefficients de $(a+b)^m$ sont sur la ligne $m$ du triangle de Pascal.

**Tu dois savoir faire**

- Simplifier des puissances, des racines et des fractions avec des lettres.
- Calculer un capital futur ou passé.
- Factoriser et développer.
- Résoudre une inéquation avec un tableau de signes.
- Résoudre une équation ou inéquation avec valeur absolue.
- Manipuler $\sum$, développer un binôme, sommer un tableau.
