### Le graphe d'une fonction convexe est…
- [ ] au-dessus de ses cordes et sous ses tangentes
- [x] sous ses cordes et au-dessus de ses tangentes
- [ ] sous ses cordes et sous ses tangentes
- [ ] au-dessus de ses cordes et au-dessus de ses tangentes
> Prends $x^2$ : la corde passe au-dessus, la tangente en dessous. La première réponse décrit une fonction concave. Les deux autres oublient que cordes et tangentes sont de côtés opposés.

### Pour $a = 2$, $b = 10$ et $\lambda = 0{,}25$, que vaut $\lambda a + (1-\lambda)b$ ?
- [ ] $4$
- [ ] $6$
- [x] $8$
- [ ] $3$
> $0{,}25 \times 2 + 0{,}75 \times 10 = 8$. La réponse $4$ échange les poids : $\lambda$ est le poids de $a$. La réponse $6$ prend le milieu. La réponse $3$ donne le poids $0{,}25$ aux deux points.

### La fonction $f(x) = 3x - 7$ est…
- [ ] convexe seulement
- [ ] concave seulement
- [ ] ni concave ni convexe
- [x] concave et convexe, mais pas strictement
> Graphe et cordes sont confondus : les deux inégalités larges sont vraies, les strictes jamais. Croire qu'il faut choisir entre concave et convexe est l'erreur classique.

### Si $f$ et $g$ sont concaves, quelle fonction est **à coup sûr** concave ?
- [x] $\min\{f, g\}$
- [ ] $\max\{f, g\}$
- [ ] $f - g$
- [ ] $f \times g$
> Le min de deux concaves est concave. Le max peut créer un creux (deux bosses côte à côte), même si la slide 8 affirme le contraire. $-g$ est convexe, donc $f - g$ n'est pas garantie. Il n'y a pas de règle pour le produit.

### La fonction $\max\{(x-1)^2, (x+1)^2\}$ est…
- [ ] concave
- [x] convexe
- [ ] ni l'une ni l'autre
- [ ] affine
> C'est le max de deux convexes, donc une convexe. C'est le **min** de ces deux paraboles qui n'est ni concave ni convexe.

### $f$ est croissante et concave. Sa réciproque est…
- [ ] croissante et concave
- [ ] décroissante et convexe
- [x] croissante et convexe
- [ ] décroissante et concave
> La réciproque d'une fonction croissante est croissante et la courbure s'inverse, comme $\sqrt{x}$ et $x^2$. La courbure n'est conservée que pour une fonction décroissante. Prendre la réciproque ne rend pas la fonction décroissante.

### $g(f(x))$ est à coup sûr convexe quand…
- [ ] $f$ et $g$ sont convexes
- [x] $f$ est convexe et $g$ est convexe et croissante
- [ ] $f$ est croissante et $g$ est convexe
- [ ] $f$ est convexe et $g$ est croissante
> Il faut les trois conditions. Sans « $g$ croissante », $e^{-u}$ appliquée à $x^2$ donne la courbe en cloche, qui n'est pas convexe. $g$ croissante sans courbure ne suffit pas non plus.

### Quels sont les sous-gradients de $f(x) = |x|$ en $0$ ?
- [ ] aucun, car $f$ n'est pas dérivable
- [ ] seulement $0$
- [ ] $-1$ et $1$ seulement
- [x] tous les $p$ de $[-1, 1]$
> Il faut $|x| \ge px$ pour tout $x$, ce qui donne $-1 \le p \le 1$. L'absence de dérivée n'empêche pas les sous-gradients. $0$, $-1$ et $1$ n'en sont que quelques-uns.

### $f$ est concave et dérivable, $f(3) = 10$ et $f'(3) = 2$. Que peut-on dire de $f(5)$ ?
- [ ] $f(5) \ge 14$
- [x] $f(5) \le 14$
- [ ] $f(5) = 14$
- [ ] $f(5) \le 12$
> Une concave est sous sa tangente : $f(5) \le 10 + 2 \times 2 = 14$. L'inégalité $\ge$ correspond au cas convexe. L'égalité suppose que $f$ est affine entre $3$ et $5$. La valeur $12$ oublie de multiplier la pente par l'écart $2$.

### Quel est le plus grand intervalle où $f(x) = x^3 - 3x^2$ est convexe ?
- [ ] $]-\infty, 1]$
- [x] $[1, +\infty[$
- [ ] $[2, +\infty[$
- [ ] $[0, 2]$
> $f''(x) = 6x - 6 \ge 0$ si $x \ge 1$. $]-\infty, 1]$ est la zone concave. $f$ est convexe sur $[2, +\infty[$, mais ce n'est pas le plus grand intervalle. $2$ est la racine non nulle de $f'$ et $[0, 2]$ est la zone de décroissance : on a confondu $f'$ et $f''$.

### $f(x) = x^4$ en $x = 0$ :
- [ ] a un point d'inflexion car $f''(0) = 0$
- [ ] n'est pas strictement convexe car $f''(0) = 0$
- [x] n'a pas de point d'inflexion et est strictement convexe
- [ ] est concave à gauche et convexe à droite
> $f''(x) = 12x^2$ ne change pas de signe. $f''(c) = 0$ est nécessaire pour une inflexion, pas suffisant. $f'' > 0$ partout n'est pas nécessaire à la stricte convexité.

### Quelle fonction de production a des rendements marginaux décroissants ($K > 0$) ?
- [ ] $Y = 5K^2$
- [ ] $Y = 5K$
- [x] $Y = 5K^{0{,}4}$
- [ ] $Y = 5K^{1{,}4}$
> $Y = AK^a$ est strictement concave quand $0 < a < 1$. Avec $a = 1$ les rendements sont constants, avec $a > 1$ croissants.

### $f$ est convexe. Que peut-on dire de $-4f$ ?
- [ ] elle est convexe
- [x] elle est concave
- [ ] elle est affine
- [ ] on ne peut rien dire
> Multiplier par un nombre négatif retourne l'inégalité. Répondre « convexe » oublie le signe de la constante.

### Avec $f(x) = x^2$, la pente $s(3, x)$ de la sécante vaut, pour $x \ne 3$ :
- [ ] $x - 3$
- [x] $x + 3$
- [ ] $2x$
- [ ] $6$
> $\frac{x^2 - 9}{x - 3} = x + 3$, croissante : la fonction est convexe. $x - 3$ est le mauvais facteur. $2x$ est la dérivée en $x$ et $6$ la dérivée en $3$ : ce sont des pentes de tangentes.

### Le point d'inflexion de $f(x) = x^3 + 3x^2$ est :
- [ ] $(0, 0)$
- [ ] $(-2, 4)$
- [x] $(-1, 2)$
- [ ] $(1, 4)$
> $f''(x) = 6x + 6 = 0$ donne $x = -1$, avec changement de signe, et $f(-1) = 2$. $(0,0)$ et $(-2,4)$ sont les points où $f' = 0$. $(1,4)$ vient d'une erreur de signe.

### La fonction $1/x$, définie pour $x \ne 0$ :
- [ ] a un point d'inflexion en $0$
- [ ] est convexe partout où elle est définie
- [x] est concave sur $]-\infty, 0[$, convexe sur $]0, +\infty[$, sans point d'inflexion
- [ ] est convexe sur $]-\infty, 0[$, concave sur $]0, +\infty[$
> $f''(x) = 2/x^3$ a le signe de $x$. $0$ n'appartient pas au domaine : pas de point, pas d'inflexion. La dernière réponse inverse les signes.
