### 8.1
@reponses: a) point = 5 ; b) graphe = 25 ; b) corde = 28

**a)** $\bar{x} = 0{,}25 \times 2 + 0{,}75 \times 6 = 0{,}5 + 4{,}5 = 5$. **$\bar{x} = 5$**.

**b)** Graphe : $f(5) = 25$. Corde : $0{,}25 \times f(2) + 0{,}75 \times f(6) = 0{,}25 \times 4 + 0{,}75 \times 36 = 1 + 27 = 28$. **Graphe : $25$ ; corde : $28$.**

**c)** $25 \le 28$ : le graphe est sous la corde. **C'est compatible avec la convexité.** Un seul cas ne la prouve pas, mais $f''(x) = 2 > 0$ la confirme.

### 8.2

**a)** $f'(x) = 1/x > 0$ et $f''(x) = -1/x^2 < 0$. **Croissante et concave.**

**b)** $g'(x) = -2e^{-2x} < 0$ et $g''(x) = 4e^{-2x} > 0$. **Décroissante et convexe.**

**c)** $h'(x) = -e^x < 0$ et $h''(x) = -e^x < 0$. **Décroissante et concave.**

**d)** $k'(x) = 2x > 0$ sur $]0,+\infty[$ et $k''(x) = 2 > 0$. **Croissante et convexe.**

### 8.3
@reponses: c) abscisse = 3 ; c) ordonnée = -52

**a)** $f'(x) = 3x^2 - 18x$, donc **$f''(x) = 6x - 18 = 6(x-3)$**.

**b)** $f''$ est négative pour $x < 3$ et positive pour $x > 3$. **$f$ est concave sur $]-\infty, 3]$ et convexe sur $[3, +\infty[$.**

**c)** $f''(3) = 0$ avec changement de signe : il y a bien une inflexion. $f(3) = 27 - 81 + 2 = -52$. **Point d'inflexion $(3, -52)$.**

### 8.4
@reponses: b) pente = 2

**a)** $f(1) = 1 - 4 = -3$. Le numérateur est $x^2 - 4x + 3 = (x-1)(x-3)$. Pour $x \ne 1$, on simplifie : **$s(1,x) = x - 3$**.

**b)** **$s(1,5) = 2$**. Vérification : $f(5) = 5$, donc $(5 - (-3))/4 = 2$.

**c)** $x - 3$ est strictement croissante. Le théorème le demande pour **tout** $a$ : $f(x) - f(a) = x^2 - a^2 - 4(x-a) = (x-a)(x+a-4)$, donc $s(a,x) = x + a - 4$, croissante aussi. Par la caractérisation par la pente, **$f$ est strictement convexe**. Confirmation : $f''(x) = 2 > 0$.

### 8.5
@reponses: b) v(0) = 3 ; c) w(1) = 0 ; d) q(0) = 0 ; d) q(2) = -4 ; d) q(4) = 0

**a)** $\sqrt{x}$ est concave ; multipliée par $3 > 0$, elle le reste. $\ln x$ est concave. Une somme de concaves est concave. **$u$ est concave** (même strictement).

**b)** $x^2$ est convexe et $2x+3$ (affine) l'est aussi. Le max de deux convexes est convexe. **$v$ est convexe**, et $v(0) = \max\{0, 3\} = 3$.

**c)** $\ln x$ est concave et $4 - x$ (affine) aussi. Le min de deux concaves est concave. **$w$ est concave**, et $w(1) = \min\{0, 3\} = 0$.

**d)** $q(0) = \max\{0, -16\} = 0$. $q(2) = \max\{-4, -4\} = -4$. $q(4) = \max\{-16, 0\} = 0$. Au milieu de $0$ et $4$, la corde vaut $(0+0)/2 = 0$ et le graphe vaut $-4$. Le graphe passe sous la corde : **$q$ n'est pas concave**, bien que ce soit le max de deux fonctions concaves.

### 8.6
@reponses: c) estimation = 122 ; c) valeur exacte = 120

**a)** $Q'(L) = 10/\sqrt{L}$ et $Q''(L) = -5 L^{-3/2} < 0$ pour $L > 0$. **$Q$ est strictement concave.** La production augmente ($Q' > 0$) mais chaque heure en plus rapporte moins que la précédente : rendements marginaux décroissants.

**b)** $Q(25) = 100$ et $Q'(25) = 10/5 = 2$. Tangente : **$T(L) = 100 + 2(L - 25)$**, soit $T(L) = 2L + 50$.

**c)** $T(36) = 100 + 2 \times 11 = 122$. Vraie valeur : $Q(36) = 20 \times 6 = 120$. **La tangente surestime de $2$ unités.** C'est normal : une fonction concave est sous ses tangentes.

### 8.7
@reponses: c) premier nombre = 2 ; c) second nombre = -2/9

**a)** Intérieur : $f(x) = x^2 - 4x$, convexe ($f'' = 2 > 0$). Extérieur : $g(u) = e^u$, croissante et convexe. Composée d'une convexe par une croissante convexe : **$h$ est convexe**.

**b)** Intérieur : $f(x) = 9 - x^2$, concave, et strictement positive sur $]-3,3[$. Extérieur : $g(u) = \ln u$, croissante et concave. **$k$ est concave.**

**c)** $h'(x) = (2x-4)\,h(x)$. Règle du produit : $h''(x) = 2h(x) + (2x-4)^2 h(x)$. En $x = 2$, le second terme est nul : **$h''(2)/h(2) = 2$**.

$k'(x) = \frac{-2x}{9 - x^2}$. Règle du quotient : $k''(x) = \frac{-2(9-x^2) - (-2x)(-2x)}{(9-x^2)^2} = \frac{-18 - 2x^2}{(9-x^2)^2}$. **$k''(0) = -18/81 = -2/9$**, bien négatif.

### 8.8
@reponses: a) abscisse = 2 ; a) ordonnée = 5 ; c) plus petite pente = -1 ; c) plus grande pente = 2

**a)** $2x + 1 = 7 - x$ donne $3x = 6$, donc **$x_0 = 2$** et **$f(2) = 5$**.

**b)** $f$ est le min de deux fonctions affines, donc concaves. **$f$ est concave.**

**c)** À gauche de $2$, $f(x) = 2x+1$ (pente $2$). À droite, $f(x) = 7 - x$ (pente $-1$). Les pentes diffèrent : **$f$ n'est pas dérivable en $2$**.

On cherche $p$ tel que $f(x) \le 5 + p(x-2)$ pour tout $x$.

- Pour $x < 2$ : $f(x) - 5 = 2(x-2)$. Il faut $2(x-2) \le p(x-2)$. Comme $x - 2 < 0$, on retourne en divisant : $2 \ge p$.
- Pour $x > 2$ : $f(x) - 5 = -(x-2)$. Il faut $-(x-2) \le p(x-2)$, donc $p \ge -1$.

**Les supergradients en $2$ sont tous les $p \in [-1, 2]$.**

### 8.9
@reponses: b) valeur = 1

**a)** $y = \ln(x+1)$ donne $x + 1 = e^y$, donc **$f^{-1}(y) = e^y - 1$**. $f' = 1/(x+1) > 0$ et $f'' = -1/(x+1)^2 < 0$ : $f$ est croissante et concave. $(f^{-1})' = e^y > 0$ et $(f^{-1})'' = e^y > 0$ : **$f^{-1}$ est croissante et convexe**. La courbure s'est inversée, comme prévu pour une fonction croissante.

**b)** $(f^{-1})''(0) = e^0 = 1$. **Réponse : $1$.**

**c)** Pour $x > 0$, $y = 1/x^2 > 0$ donne $x^2 = 1/y$, donc $x = 1/\sqrt{y}$. **$g^{-1}(y) = y^{-1/2}$** pour $y > 0$. Sa dérivée $-\frac12 y^{-3/2}$ est négative et sa dérivée seconde $\frac34 y^{-5/2}$ est positive : **décroissante et convexe**, comme $g$.

### 8.10
@reponses: b) quantité au point d'inflexion = 4 ; b) coût en ce point = 212 ; c) coût marginal minimal = 12

**a)** $C'(q) = 3q^2 - 24q + 60 = 3(q^2 - 8q + 16) + 12 = 3(q-4)^2 + 12$. C'est toujours au moins $12 > 0$. **Le coût est strictement croissant.**

**b)** $C''(q) = 6q - 24 = 6(q-4)$. Négative sur $]0, 4[$, positive sur $]4, +\infty[$. **$C$ est concave sur $[0,4]$ et convexe sur $[4, +\infty[$.** $C(4) = 64 - 192 + 240 + 100 = 212$. **Point d'inflexion $(4, 212)$.**

**c)** Avec la forme du a), le carré est minimal (nul) en $q = 4$. **Le coût marginal minimal vaut $12$, atteint en $q = 4$.**

**d)** Avant $4$ unités, chaque unité en plus coûte moins que la précédente : l'entreprise profite de sa taille. Après $4$, chaque unité coûte plus cher : les capacités saturent. **Le point d'inflexion est le moment où le coût marginal cesse de baisser et se met à monter.**

### 8.11
@reponses: b) abscisse d'inflexion = 2 ; d) q* = 1

**a)** Règle du produit : $R'(q) = e^{-q} - q e^{-q} = (1-q)e^{-q}$. Puis $R''(q) = -e^{-q} - (1-q)e^{-q} = (q-2)e^{-q}$. **$R'(q) = (1-q)e^{-q}$ et $R''(q) = (q-2)e^{-q}$.**

**b)** $e^{-q} > 0$, donc $R''$ a le signe de $q - 2$. **Concave sur $[0, 2]$, convexe sur $[2, +\infty[$.** $R(2) = 2e^{-2} \approx 0{,}271$. **Point d'inflexion $(2, 2e^{-2})$.**

**c)** Pente : $R'(2) = -e^{-2}$. Tangente : $y = 2e^{-2} - e^{-2}(q - 2)$, soit **$y = e^{-2}(4 - q)$**.

**d)** $(1-q)e^{-q} = 0$ donne **$q^* = 1$**, et $R(1) = e^{-1} \approx 0{,}368$. La tangente en $1$ est horizontale : $y = e^{-1}$. Sur $[0, 2]$, $R$ est concave, donc sous cette tangente : $R(q) \le R(1)$. Pour $q > 2$, $R$ est convexe et l'argument ne vaut plus. Mais $R'(q) < 0$ : la recette décroît, donc $R(q) \le R(2) \le R(1)$. **La recette est maximale en $q^* = 1$.**

### 8.12
@reponses: b) abscisse positive d'inflexion = 1 ; b) ordonnée en ce point = -5

**a)** $f_k'(x) = 4x^3 + 2kx$ et $f_k''(x) = 12x^2 + 2k$. La plus petite valeur de $f_k''$ est $2k$, en $x = 0$. Il faut $f_k'' \ge 0$ partout, donc $2k \ge 0$. **$f_k$ est convexe sur $\mathbb{R}$ si et seulement si $k \ge 0$.**

**b)** $f''(x) = 12x^2 - 12 = 12(x-1)(x+1)$. Positive si $x < -1$ ou $x > 1$, négative entre $-1$ et $1$. Le signe change en $-1$ et en $1$. $f(\pm 1) = 1 - 6 = -5$. **Points d'inflexion $(-1, -5)$ et $(1, -5)$ ; concave sur $[-1, 1]$, convexe sur $]-\infty, -1]$ et sur $[1, +\infty[$.**

**c)** $f''(x) = 12x^2 \ge 0$ : pas de changement de signe en $0$. **Pas de point d'inflexion.** La dérivée $4x^3$ est strictement croissante : **$x^4$ est strictement convexe**, malgré $f''(0) = 0$.

**d)** Entre $-1$ et $1$ : $f(\pm 1) = -5$ et $f(0) = 0$. La corde vaut $-5$ au milieu, le graphe vaut $0$. Le graphe passe au-dessus de la corde : **$f$ n'est pas convexe**. Entre $1$ et $3$ : $f(1) = -5$, $f(3) = 27$ et $f(2) = -8$. La corde vaut $(-5 + 27)/2 = 11$ au milieu, le graphe vaut $-8$. Le graphe passe sous la corde : **$f$ n'est pas concave**.
