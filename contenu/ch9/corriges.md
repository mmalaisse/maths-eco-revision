### 9.1
@reponses: a) plus petit point stationnaire = -2 ; a) plus grand point stationnaire = 2 ; b) f au plus petit = 20 ; b) f au plus grand = -12

**a)** $f'(x) = 3x^2 - 12 = 3(x-2)(x+2)$. Elle s'annule pour **$x = -2$ et $x = 2$**.

**b)** $f(-2) = -8 + 24 + 4 = 20$ et $f(2) = 8 - 24 + 4 = -12$. **$f(-2) = 20$ et $f(2) = -12$.**

**c)** Quand $x$ devient très grand, $x^3$ l'emporte et $f(x)$ dépasse toute valeur. Un maximum global serait en un point stationnaire ($\mathbb{R}$ n'a pas de bord), donc vaudrait au plus $20$. Or $f(10) = 884 > 20$. **Il n'y a pas de maximum global** ; $20$ n'est qu'un maximum local.

### 9.2
@reponses: point = 3 ; valeur = 11

$f'(x) = -4x + 12$, nulle pour $x = 3$. $f''(x) = -4 < 0$ partout : $f$ est strictement concave sur $\mathbb{R}$.

Un point stationnaire d'une fonction concave est un maximum global. La concavité stricte assure qu'il n'y en a pas d'autre. $f(3) = -18 + 36 - 7 = 11$.

**Maximum global unique en $x = 3$, de valeur $11$.**

### 9.3
@reponses: maximum = 4 ; minimum = 1

$f$ est continue sur $[0, 5]$, fermé borné : les extrema existent.

Pour $x < 3$, $f(x) = 4 - x$ et $f'(x) = -1$. Pour $x > 3$, $f(x) = x - 2$ et $f'(x) = 1$. La dérivée ne s'annule jamais et n'existe pas en $3$.

Candidats : $0$, $3$, $5$. Valeurs : $f(0) = 4$, $f(3) = 1$, $f(5) = 3$.

**Maximum $4$ en $x = 0$ ; minimum $1$ en $x = 3$.**

### 9.4
@reponses: pente de la corde = 8 ; x* = 3

$f$ est un polynôme : continue sur $[1, 5]$ et dérivable sur $]1, 5[$.

$f(1) = 3$ et $f(5) = 35$. La pente de la corde vaut $\frac{35 - 3}{5 - 1} = 8$.

On résout $f'(x^*) = 2x^* + 2 = 8$, d'où $x^* = 3$, bien situé dans $]1, 5[$.

**$x^* = 3$.**

### 9.5
@reponses: point du maximum local = -2 ; valeur du maximum local = 30 ; point du minimum local = 4 ; valeur du minimum local = -78

$f'(x) = 3x^2 - 6x - 24 = 3(x-4)(x+2)$ : points stationnaires $-2$ et $4$.

$f''(x) = 6x - 6$.

- $f''(-2) = -18 < 0$ : maximum local strict, $f(-2) = -8 - 12 + 48 + 2 = 30$.
- $f''(4) = 18 > 0$ : minimum local strict, $f(4) = 64 - 48 - 96 + 2 = -78$.

**Maximum local $30$ en $-2$ ; minimum local $-78$ en $4$.**

### 9.6
@reponses: maximum = 8 ; minimum = -1

$f$ est continue sur $[0, 3]$ : les extrema existent.

$f'(x) = 6x^2 - 18x + 12 = 6(x-1)(x-2)$. Les points $1$ et $2$ sont intérieurs.

| $x$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $f(x)$ | $-1$ | $4$ | $3$ | $8$ |

**Maximum $8$ en $x = 3$ ; minimum $-1$ en $x = 0$.** Les deux sont aux bords.

### 9.7
@reponses: b) maximum de g = 4 ; b) minimum de g = 0 ; c) maximum de h = 1

**a)** $f$ n'est ni définie ni continue en $2$ : **le théorème ne s'applique pas**. Près de $2$, $f(2{,}001) = 1000$ et $f(1{,}999) = -1000$. **Ni maximum ni minimum.**

**b)** L'intervalle $]-1, 2]$ n'est pas fermé : **le théorème ne s'applique pas**. Pourtant $x^2 \ge 0 = g(0)$, et sur cet intervalle $x^2 \le 4 = g(2)$. **Minimum $0$ en $0$, maximum $4$ en $2$.**

**c)** L'intervalle n'est pas borné : **le théorème ne s'applique pas**. $h'(x) = -e^{-x} < 0$ : $h$ décroît. **Maximum $1$ en $0$.** $h(x)$ s'approche de $0$ sans l'atteindre : **pas de minimum**.

### 9.8
@reponses: a) quantité = 12 ; a) coût moyen minimal = 15 ; b) coût marginal = 15

**a)** $CM(Q) = \frac{C(Q)}{Q} = 0{,}5Q + 3 + \frac{72}{Q}$.

$CM'(Q) = 0{,}5 - \frac{72}{Q^2} = 0$ donne $Q^2 = 144$, donc $Q = 12$ (la quantité est positive).

$CM''(Q) = \frac{144}{Q^3} > 0$ : $CM$ est strictement convexe, c'est l'unique minimum. $CM(12) = 6 + 3 + 6 = 15$.

**$Q = 12$ et coût moyen minimal $15$.**

**b)** $C'(Q) = Q + 3$, donc **$C'(12) = 15 = CM(12)$**.

### 9.9
@reponses: a) quantité = 15 ; a) prix = 75 ; a) profit = 575 ; b) quantité = 10 ; b) profit = 500

**a)** $\pi(Q) = (120 - 3Q)Q - 30Q - 100 = -3Q^2 + 90Q - 100$.

$\pi'(Q) = -6Q + 90 = 0$ pour $Q = 15$. $\pi'' = -6 < 0$ : profit concave, c'est le maximum. $P = 120 - 45 = 75$ et $\pi(15) = -675 + 1350 - 100 = 575$.

**$Q = 15$, $P = 75$, profit $575$.**

**b)** Sur $[0, 10]$, $\pi'(Q) = 90 - 6Q \ge 30 > 0$ : le profit croît sur tout l'intervalle. On produit à pleine capacité. $\pi(10) = -300 + 900 - 100 = 500$.

**$Q = 10$, profit $500$.** Ici $R' = 60$ reste supérieur à $C' = 30$ : solution au bord.

### 9.10
@reponses: valeur du minimum local = 0 ; point du maximum local = 2 ; valeur du maximum local = 0.5413

**a)** $f'(x) = 2x e^{-x} - x^2 e^{-x} = x(2 - x)e^{-x}$. Points stationnaires : $0$ et $2$. Le signe de $f'$ est celui de $x(2-x)$.

| $x$ | $x<0$ | $0$ | $0<x<2$ | $2$ | $x>2$ |
|---|---|---|---|---|---|
| $f'(x)$ | $-$ | $0$ | $+$ | $0$ | $-$ |
| $f(x)$ | décroît | $0$ | croît | $4e^{-2}$ | décroît |

**Minimum local $0$ en $0$ ; maximum local $4e^{-2} \approx 0{,}5413$ en $2$.**

**b)** $f(x) = x^2 e^{-x} \ge 0$ pour tout $x$ : **le minimum en $0$ est global**. En revanche, $f(-1) = e \approx 2{,}72 > 0{,}5413$ : **le maximum en $2$ n'est pas global**. Il n'y a pas de maximum global.

### 9.11
@reponses: b) maximum = 12 ; b) minimum = -13

**a)** $f$ est un polynôme, continue sur $[-1, 3]$, fermé borné. Par le théorème des bornes atteintes, **le maximum et le minimum existent**.

**b)** $f'(x) = 4x^3 - 16x = 4x(x-2)(x+2)$. Les solutions dans $]-1, 3[$ sont $0$ et $2$ ; $-2$ est hors de l'intervalle.

| $x$ | $-1$ | $0$ | $2$ | $3$ |
|---|---|---|---|---|
| $f(x)$ | $-4$ | $3$ | $-13$ | $12$ |

**Maximum $12$ en $x = 3$ ; minimum $-13$ en $x = 2$.**

**c)** Signe de $f'$ : positif sur $]-1, 0[$, négatif sur $]0, 2[$, positif sur $]2, 3[$. Donc :

- en $-1$, la fonction part en montant : **minimum local $-4$** ;
- en $0$ : **maximum local $3$** ;
- en $2$ : **minimum local $-13$** (aussi global) ;
- en $3$, la fonction arrive en montant : **maximum local $12$** (aussi global).

### 9.12
@reponses: a) quantité = 8 ; a) profit = 34/3 ; b) quantité = 0 ; b) profit = -10

**a)** $\pi(Q) = 14Q - C(Q) = -\frac{Q^3}{3} + 5Q^2 - 16Q - 10$.

$\pi'(Q) = -Q^2 + 10Q - 16 = -(Q-2)(Q-8)$. Elle est négative sur $[0, 2[$, positive sur $]2, 8[$, négative sur $]8, 12]$.

Donc $Q = 2$ est un **minimum** local du profit et $Q = 8$ un maximum local. Candidats au maximum global : $0$ et $8$ (le profit décroît après $8$).

$\pi(0) = -10$ et $\pi(8) = -\frac{512}{3} + 320 - 128 - 10 = \frac{34}{3} \approx 11{,}33$.

**$Q = 8$, profit $34/3$.**

**b)** $\pi(Q) = -\frac{Q^3}{3} + 5Q^2 - 22Q - 10$ et $\pi'(Q) = -(Q^2 - 10Q + 22)$, nulle en $Q = \frac{10 \pm \sqrt{100-88}}{2} = 5 \pm \sqrt{3}$. Le maximum local est en $Q = 5 + \sqrt{3} \approx 6{,}73$, avec $\pi \approx -33{,}20$.

C'est moins bien que $\pi(0) = -10$. **La firme ne produit rien ($Q = 0$) et perd seulement son coût fixe : profit $-10$.** Ici $P = C'$ en $6{,}73$ ne donne pas le maximum global.

### 9.13
@reponses: a) a = -3 ; a) b = -9 ; c) maximum = 5 ; c) minimum = -27

**a)** $f'(x) = 3x^2 + 2ax + b$.

$f'(-1) = 3 - 2a + b = 0$ et $f'(3) = 27 + 6a + b = 0$. En soustrayant la première de la seconde : $24 + 8a = 0$, donc $a = -3$. Puis $b = 2a - 3 = -9$.

**$a = -3$ et $b = -9$.**

**b)** $f''(x) = 6x - 6$. $f''(-1) = -12 < 0$ : **maximum local en $-1$**. $f''(3) = 12 > 0$ : **minimum local en $3$**.

**c)** $f(x) = x^3 - 3x^2 - 9x$ est continue sur $[-2, 5]$.

| $x$ | $-2$ | $-1$ | $3$ | $5$ |
|---|---|---|---|---|
| $f(x)$ | $-2$ | $5$ | $-27$ | $5$ |

**Maximum $5$, atteint en deux points ($-1$ et $5$) ; minimum $-27$, atteint en un seul point ($3$).** $f$ n'est pas strictement concave sur l'intervalle, donc deux points de maximum sont possibles.

### 9.14
@reponses: b) taux = 80 ; c) quantité = 10 ; c) prix = 160 ; c) recette fiscale = 800

**a)** $\pi(Q) = (200 - 4Q)Q - 40Q - tQ = -4Q^2 + (160 - t)Q$.

$\pi'(Q) = -8Q + 160 - t = 0$ et $\pi'' = -8 < 0$. **$Q(t) = \dfrac{160 - t}{8}$**, qui est positive ou nulle pour $0 \le t \le 160$.

**b)** $T(t) = t \cdot Q(t) = \frac{160t - t^2}{8}$. $T'(t) = \frac{160 - 2t}{8} = 0$ pour $t = 80$. $T'' = -\frac14 < 0$ : maximum. Aux bords, $T(0) = T(160) = 0$. **$t = 80$.**

**c)** $Q = \frac{160 - 80}{8} = 10$, $P = 200 - 40 = 160$, $T = 80 \times 10 = 800$. **$Q = 10$, $P = 160$, recette fiscale $800$.**
