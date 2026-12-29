### Que représente $f'(a)$ sur le graphique de $f$ ?
- [ ] La hauteur de la courbe en $a$
- [x] La pente de la tangente au point d'abscisse $a$
- [ ] La pente de la droite qui joint l'origine au point $(a, f(a))$
- [ ] L'aire sous la courbe jusqu'à $a$
> $f'(a)$ est une pente. La hauteur est $f(a)$. La droite passant par l'origine a pour pente $f(a)/a$, qui est autre chose.

### Si $f(3) = 2$ et $f'(3) = 4$, quelle est la tangente en $x = 3$ ?
- [ ] $y = 4x + 2$
- [ ] $y = 2x + 4$
- [x] $y = 4x - 10$
- [ ] $y = 4x - 1$
> $y - 2 = 4(x - 3)$ donne $y = 4x - 10$. $4x + 2$ oublie de retrancher $a$. $2x + 4$ échange hauteur et pente. $4x - 1$ soustrait 3 sans le multiplier par 4.

### Quelle est la dérivée de $f(x) = \dfrac{1}{x^4}$ ?
- [ ] $\dfrac{1}{4x^3}$
- [ ] $-4x^{-3}$
- [ ] $\dfrac{4}{x^5}$
- [x] $-\dfrac{4}{x^5}$
> $f(x) = x^{-4}$, donc $f'(x) = -4x^{-5}$. On retire 1 à $-4$, ce qui donne $-5$ et non $-3$. Dériver seulement le dénominateur est faux, et le signe moins ne doit pas disparaître.

### Que vaut la dérivée de $(x^2+1)(x-3)$ ?
- [ ] $2x$
- [x] $3x^2 - 6x + 1$
- [ ] $x^2 + 2x + 1$
- [ ] $2x^2 - 6x$
> Produit : $2x(x-3) + (x^2+1) = 3x^2 - 6x + 1$. $2x$ est le produit des dérivées, erreur classique. $x^2+2x+1$ oublie de multiplier $2x$ par $x-3$. $2x^2 - 6x$ oublie le deuxième terme.

### Quelle est la dérivée de $\dfrac{x}{x+1}$ ?
- [ ] $1$
- [ ] $-\dfrac{1}{(x+1)^2}$
- [x] $\dfrac{1}{(x+1)^2}$
- [ ] $\dfrac{2x+1}{(x+1)^2}$
> $(1\cdot(x+1) - x \cdot 1)/(x+1)^2 = 1/(x+1)^2$. Le $1$ vient du quotient des dérivées. Le signe moins apparaît si on inverse les deux termes du numérateur. $2x+1$ met un plus à la place du moins.

### Quelle est la dérivée de $(5x-2)^3$ ?
- [ ] $3(5x-2)^2$
- [x] $15(5x-2)^2$
- [ ] $3 \cdot 5^2$
- [ ] $15x(5x-2)^2$
> Composée : $3(5x-2)^2 \times 5$. La première réponse oublie la dérivée intérieure. $3 \cdot 5^2$ remplace l'intérieur par sa dérivée. La dérivée de $5x - 2$ est 5, pas $5x$.

### Quelle est la dérivée de $e^{4x}$ ?
- [ ] $e^{4x}$
- [ ] $4x\,e^{4x-1}$
- [x] $4e^{4x}$
- [ ] $4e^4$
> $(e^{g})' = e^{g} g'$ avec $g' = 4$. $4e^4$ remplace l'exposant par sa dérivée, alors qu'il ne change pas. $e^{4x}$ oublie $g'$. La deuxième réponse applique la règle de la puissance à une exponentielle.

### Quelle est la dérivée de $3^x$ ?
- [ ] $x\,3^{x-1}$
- [ ] $3^x$
- [ ] $\dfrac{3^x}{\ln 3}$
- [x] $3^x \ln 3$
> $3^x = e^{x\ln 3}$, donc la dérivée est multipliée par $\ln 3$. $x\,3^{x-1}$ est la règle de la puissance, inapplicable. Seule la base $e$ donne $(a^x)' = a^x$. Diviser par $\ln 3$ est l'opération inverse.

### Quelle est la dérivée de $\ln(x^2+5)$ ?
- [ ] $\dfrac{1}{x^2+5}$
- [x] $\dfrac{2x}{x^2+5}$
- [ ] $\dfrac{1}{2x}$
- [ ] $\dfrac{2x}{x^2}$
> $(\ln h)' = h'/h$. La première oublie $h'$. $1/(2x)$ applique $1/x$ à la dérivée de l'intérieur. La dernière perd la constante 5 dans le dénominateur, alors qu'on garde $h$ entier.

### Que vaut $\displaystyle\lim_{x\to 2} \frac{x^2-4}{x-2}$ ?
- [ ] $0$
- [ ] $1$
- [x] $4$
- [ ] La limite n'existe pas
> La forme $0/0$ se lève : $(x-2)(x+2)/(x-2) = x+2$, qui tend vers 4. $0/0$ ne vaut ni 0 ni 1, et le fait que la fonction n'existe pas en 2 n'empêche pas la limite.

### On sait que $f'(x) > 0$ sur $]0, 5[$. Que peut-on affirmer ?
- [ ] $f(x) > 0$ sur cet intervalle
- [x] $f$ est strictement croissante sur cet intervalle
- [ ] $f$ est convexe sur cet intervalle
- [ ] $f'$ est croissante sur cet intervalle
> Le signe de $f'$ renseigne sur les variations de $f$, pas sur son signe. La convexité et la croissance de $f'$ dépendent de $f''$.

### Laquelle de ces affirmations est vraie ?
- [ ] Si $f$ est strictement croissante, alors $f'(x) > 0$ partout
- [ ] Si $f'(a) = 0$, alors $f$ est constante
- [x] $x^3$ est strictement croissante bien que sa dérivée s'annule en 0
- [ ] Si $f'(x) > 0$ sur tout son domaine, $f$ est toujours croissante sur ce domaine
> $f' > 0$ est suffisant mais pas nécessaire. Une dérivée nulle en un seul point ne rend pas la fonction constante. La dernière est fausse pour un domaine en plusieurs morceaux, comme pour $-1/x$.

### Pour $f(x) = x^3 - 12x$, sur quel intervalle $f$ est-elle décroissante ?
- [x] $[-2, 2]$
- [ ] $[0, +\infty[$
- [ ] $]-\infty, -2]$
- [ ] $[-4, 4]$
> $f'(x) = 3(x-2)(x+2)$ est négative entre $-2$ et $2$. Avant $-2$, $f'$ est positive. Sur $[0, +\infty[$, c'est $f''(x) = 6x$ qui est positive : cela renseigne sur la convexité. $[-4, 4]$ vient de $x^2 = 4$ dont on oublie de prendre la racine.

### Le coût est $C(q) = q^2 + 3q + 10$. Que vaut le coût marginal en $q = 5$ ?
- [ ] $50$
- [ ] $10$
- [x] $13$
- [ ] $14$
> $C'(q) = 2q + 3$, donc 13. $50$ est le coût total, $10$ le coût moyen. $14$ est la différence $C(6) - C(5)$, proche du coût marginal mais différente.

### Une fonction vérifie $f(4) = 50$ et $f'(4) = 2$. Que vaut son taux de variation relatif en 4 ?
- [ ] $2$
- [ ] $25$
- [x] $0{,}04$
- [ ] $12{,}5$
> Le taux relatif est $f'(4)/f(4) = 2/50$, soit $4\ \%$. $2$ est le taux instantané absolu. $25$ inverse le quotient. $12{,}5$ est $f(4)/4$.

### Quelle est la dérivée seconde de $f(x) = x^4 + e^{2x}$ ?
- [ ] $12x^2 + e^{2x}$
- [ ] $12x^2 + 2e^{2x}$
- [x] $12x^2 + 4e^{2x}$
- [ ] $4x^3 + 2e^{2x}$
> $f' = 4x^3 + 2e^{2x}$, puis $f'' = 12x^2 + 4e^{2x}$. Le facteur 2 sort à chaque dérivation. La dernière réponse est la dérivée première.

### Si $f'(x) > 0$ et $f''(x) < 0$, comment se comporte $f$ ?
- [x] Elle croît de moins en moins vite
- [ ] Elle décroît
- [ ] Elle croît de plus en plus vite
- [ ] Elle croît puis décroît forcément
> $f' > 0$ : elle monte. $f'' < 0$ : la pente diminue. Une pente qui diminue peut rester positive indéfiniment, comme pour $\ln x$.

### Quelle est la dérivée de $x^x$ pour $x > 0$ ?
- [ ] $x \cdot x^{x-1}$
- [ ] $x^x \ln x$
- [ ] $x^x$
- [x] $x^x(\ln x + 1)$
> $\ln y = x\ln x$, donc $y'/y = \ln x + 1$. La première applique la règle de la puissance, la deuxième celle de $a^x$ : chacune ne voit qu'une des deux occurrences de la variable.

### Quelle est la dérivée de $\log_{10} x$ ?
- [ ] $\dfrac{1}{x}$
- [x] $\dfrac{1}{x \ln 10}$
- [ ] $\dfrac{\ln 10}{x}$
- [ ] $\dfrac{1}{10x}$
> $\log_{10} x = \ln x / \ln 10$. $1/x$ ne vaut que pour la base $e$. $\ln 10$ se place au dénominateur. $1/(10x)$ met la base au lieu de son logarithme.

### Que vaut la dérivée de $f(x) = |x|$ en $0$ ?
- [ ] $0$
- [ ] $1$
- [ ] $-1$
- [x] Elle n'existe pas
> Le quotient $|h|/h$ vaut 1 à droite et $-1$ à gauche : pas de limite unique. La courbe fait un coin en 0. Le fait que $f$ soit minimale en 0 ne suffit pas pour avoir une dérivée nulle.
