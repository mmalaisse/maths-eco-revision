Q: Définition d'une fonction concave sur $I$ ?
R: Pour tous $a, b \in I$ et $\lambda \in [0,1]$ : $f(\lambda a + (1-\lambda)b) \ge \lambda f(a) + (1-\lambda) f(b)$.

Q: Définition d'une fonction convexe sur $I$ ?
R: Pour tous $a, b \in I$ et $\lambda \in [0,1]$ : $f(\lambda a + (1-\lambda)b) \le \lambda f(a) + (1-\lambda) f(b)$.

Q: Que représente $\lambda a + (1-\lambda) b$ ?
R: Une moyenne pondérée : un point entre $a$ et $b$. $\lambda$ est le poids de $a$.

Q: Convexe : où est la corde par rapport au graphe ?
R: Au-dessus (ou confondue). Modèle : le bol $x^2$.

Q: Pente de la sécante $s(a,x)$ ?
R: $s(a,x) = \frac{f(x) - f(a)}{x - a}$, avec $x \ne a$.

Q: Convexité et pente de la sécante ?
R: $f$ convexe si et seulement si $s(a,x)$ est croissante en $x$ pour tout $a$ ; concave si et seulement si elle est décroissante.

Q: Que devient la courbure quand on multiplie par $k < 0$ ?
R: Elle s'inverse : concave devient convexe et inversement.

Q: Somme de deux fonctions concaves ?
R: Concave. (Somme de convexes : convexe.)

Q: Min et max : quelles sont les deux règles vraies ?
R: Min de concaves : concave. Max de convexes : convexe.

Q: Contre-exemple : un max de deux concaves non concave ?
R: $\max\{-(x-1)^2, -(x+1)^2\}$ : vaut $0$ en $\pm 1$ et $-1$ en $0$.

Q: Contre-exemple : un min de deux convexes non convexe ?
R: $\min\{(x-1)^2, (x+1)^2\}$ : vaut $0$ en $\pm 1$ et $1$ en $0$.

Q: Quand $g(f(x))$ est-elle concave ?
R: $f$ concave et $g$ concave **croissante**.

Q: Dérivée seconde de $g(f(x))$ ?
R: $g''(f(x))[f'(x)]^2 + g'(f(x)) f''(x)$

Q: Réciproque d'une fonction croissante et convexe ?
R: Croissante et concave (exemple : $e^x$ et $\ln x$).

Q: Réciproque d'une fonction décroissante ?
R: Décroissante, avec la **même** courbure.

Q: Définition d'un supergradient $p$ de $f$ en $a$ ?
R: $f(x) \le f(a) + p(x-a)$ pour tout $x \in I$ (droite au-dessus).

Q: Définition d'un sous-gradient $p$ de $f$ en $a$ ?
R: $f(x) \ge f(a) + p(x-a)$ pour tout $x \in I$ (droite en dessous).

Q: Sous-gradients de $|x|$ en $0$ ?
R: Tous les $p \in [-1, 1]$.

Q: Concave et dérivable : lien avec les tangentes ?
R: $f(x) \le f(a) + f'(a)(x-a)$ : le graphe est sous ses tangentes (équivalence).

Q: $f$ concave et dérivable avec $f'(a) = 0$ : que dire de $f(a)$ ?
R: C'est la plus grande valeur de $f$ (convexe : la plus petite).

Q: Test de la dérivée seconde ?
R: $f'' \ge 0$ à l'intérieur de $I$ : convexe. $f'' \le 0$ : concave.

Q: $f$ strictement convexe implique-t-il $f'' > 0$ ?
R: Non. Contre-exemple : $x^4$, avec $f''(0) = 0$.

Q: Courbure de $Y = AK^a$ ($A>0$, $K>0$) ?
R: $0<a<1$ : concave ; $a=1$ : linéaire ; $a>1$ : convexe.

Q: Que signifient des rendements marginaux décroissants ?
R: $Y' > 0$ et $Y'' < 0$ : la production monte, mais de moins en moins vite.

Q: Définition d'un point d'inflexion ?
R: Point du graphe où $f''$ change de signe (la courbure bascule).

Q: $f''(c) = 0$ suffit-il pour une inflexion ?
R: Non, il faut un changement de signe. Contre-exemple : $x^4$ en $0$.

Q: Courbures de $e^x$, $\ln x$, $\sqrt{x}$ ?
R: $e^x$ convexe ; $\ln x$ concave ; $\sqrt{x}$ concave.
