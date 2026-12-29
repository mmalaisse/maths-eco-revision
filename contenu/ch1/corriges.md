### 1.1
@reponses: éléments de A ∪ B = 8 ; éléments de A ∩ B = 3 ; éléments de A \ B = 3 ; éléments de B \ A = 2

**a)** Les diviseurs de $12$ sont les entiers qui le divisent sans reste : **$A = \{1, 2, 3, 4, 6, 12\}$**.

**b)** L'union réunit tout, sans répéter : **$A \cup B = \{1, 2, 3, 4, 6, 8, 10, 12\}$**.

L'intersection garde les éléments communs : **$A \cap B = \{2, 4, 6\}$**.

$A \setminus B$ est $A$ privé des éléments de $B$ : **$A \setminus B = \{1, 3, 12\}$**.

$B \setminus A$ est $B$ privé des éléments de $A$ : **$B \setminus A = \{8, 10\}$**.

**c)** On compte : **$8$, $3$, $3$ et $2$ éléments**. Contrôle : $n(A \cup B) = 6 + 5 - 3 = 8$.

### 1.2
@reponses: maximum de livres = 15 ; maximum de repas = 24

**a)** La dépense est $8x + 5y$. Donc **$B = \{(x, y) : 8x + 5y \leq 120,\ x \geq 0,\ y \geq 0\}$**.

**b)** On vérifie les trois conditions.

- $(10, 8)$ : $80 + 40 = 120 \leq 120$. **Il est dans $B$** (tout le budget est dépensé).
- $(12, 5)$ : $96 + 25 = 121 > 120$. **Il n'est pas dans $B$**.
- $(0, 24)$ : $0 + 120 = 120$. **Il est dans $B$**.
- $(-1, 3)$ : la dépense vaut $7$, mais $x < 0$. **Il n'est pas dans $B$**.

**c)** Avec $y = 0$ : $8x \leq 120$, donc $x \leq 15$. Avec $x = 0$ : $5y \leq 120$, donc $y \leq 24$. Réponse : **$15$ livres au maximum, $24$ repas au maximum**.

### 1.3

**a)** Si $x > 5$, alors $x > 2$ : vrai. La réciproque est fausse ($x = 3$). **$P$ est suffisante, pas nécessaire.**

**b)** $x^2 = 16$ n'entraîne pas $x = 4$ : contre-exemple $x = -4$. En revanche $x = 4$ entraîne $x^2 = 16$. **$P$ est nécessaire, pas suffisante.**

**c)** Un losange a quatre côtés égaux sans être forcément un carré. Mais tout carré a quatre côtés égaux. **$P$ est nécessaire, pas suffisante.**

**d)** $2x - 6 = 0$ équivaut à $2x = 6$, donc à $x = 3$. **$P$ est nécessaire et suffisante.**

### 1.4

On note $P$ : « l'entreprise réalise un bénéfice » et $Q$ : « ses recettes sont strictement positives ».

**a)** Réciproque ($Q \Longrightarrow P$) : **« si les recettes sont strictement positives, alors l'entreprise réalise un bénéfice »**.

Contraposée (non $Q \Longrightarrow$ non $P$) : **« si les recettes ne sont pas strictement positives, alors l'entreprise ne réalise pas de bénéfice »**.

**b)** La phrase de départ est vraie : un bénéfice signifie recettes $-$ coûts $> 0$, donc recettes $>$ coûts $\geq 0$.

La contraposée est **vraie**, puisqu'elle est équivalente à la phrase de départ.

La réciproque est **fausse**. Contre-exemple : des recettes de $100$ euros et des coûts de $150$ euros donnent une perte de $50$ euros.

### 1.5

**a)**

| $P$ | $Q$ | non $P$ | (non $P$) ou $Q$ | $P \Longrightarrow Q$ |
|---|---|---|---|---|
| V | V | F | V | V |
| V | F | F | F | F |
| F | V | V | V | V |
| F | F | V | V | V |

Les deux dernières colonnes sont identiques : **$P \Longrightarrow Q$ équivaut à « (non $P$) ou $Q$ »**.

**b)**

| $P$ | $Q$ | non $Q$ | $P$ et (non $Q$) |
|---|---|---|---|
| V | V | F | F |
| V | F | V | V |
| F | V | F | F |
| F | F | V | F |

La colonne est exactement l'opposée de celle de $P \Longrightarrow Q$. Donc **la négation de $P \Longrightarrow Q$ est « $P$ et non $Q$ »**.

**c)** La négation est : **« le prix baisse et les ventes n'augmentent pas »**. Ce n'est pas une phrase en « si... alors ».

### 1.6
@reponses: au moins un des deux = 165 ; les deux = 45 ; voiture sans vélo = 75 ; vélo sans voiture = 45

On note $V$ l'ensemble des ménages avec voiture et $C$ celui des ménages avec vélo (cycle).

**a)** Les ménages qui ont au moins un des deux sont tous sauf ceux qui n'ont rien : $n(V \cup C) = 200 - 35 = $ **$165$**.

**b)** La formule $n(V \cup C) = n(V) + n(C) - n(V \cap C)$ donne $165 = 120 + 90 - n(V \cap C)$. Donc $n(V \cap C) = 210 - 165 = $ **$45$**.

**c)** $n(V \setminus C) = 120 - 45 = $ **$75$** et $n(C \setminus V) = 90 - 45 = $ **$45$**.

Contrôle : $75 + 45 + 45 + 35 = 200$.

### 1.7

**a)** La contraposée est : **« si $n$ n'est pas impair (donc pair), alors $n^2$ n'est pas impair (donc pair) »**.

**b)** Si $n$ est pair, $n = 2k$ avec $k$ entier. Alors $n^2 = 4k^2 = 2(2k^2)$. Comme $2k^2$ est entier, **$n^2$ est pair**. La contraposée est démontrée, donc l'énoncé aussi.

**c)** Réciproque : « si $n$ est impair, alors $n^2$ est impair ». Avec $n = 2k + 1$ : $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$. C'est un impair, donc la réciproque est vraie. Les deux sens étant démontrés : **$n$ est impair $\Longleftrightarrow$ $n^2$ est impair**.

### 1.8
@reponses: somme des 50 premiers impairs = 2500

**a)** On trouve $1$, $4$, $9$, $16$ : **ce sont les carrés** $1^2, 2^2, 3^2, 4^2$. C'est une observation, pas encore une preuve.

**b)** Initialisation : pour $n = 1$, le membre de gauche vaut $1$ et $1^2 = 1$. C'est vrai.

Hérédité : supposons $1 + 3 + \ldots + (2k-1) = k^2$ pour un entier $k \geq 1$. Le terme suivant est $2(k+1) - 1 = 2k + 1$. Alors

$$1 + 3 + \ldots + (2k-1) + (2k+1) = k^2 + 2k + 1 = (k+1)^2$$

On a utilisé l'hypothèse, puis un produit remarquable. C'est la formule au rang $k+1$.

Conclusion : **la formule est vraie pour tout $n \geq 1$**.

**c)** Avec $n = 50$ : $50^2 = $ **$2500$**.

### 1.9

On a $B = \{(x, y) : 4x + 6y \leq 240,\ x \geq 0,\ y \geq 0\}$ et $B' = \{(x, y) : 5x + 6y \leq 240,\ x \geq 0,\ y \geq 0\}$.

**a)** Prenons un panier quelconque $(x, y)$ de $B'$. Comme $x \geq 0$, on a $4x \leq 5x$. Donc $4x + 6y \leq 5x + 6y \leq 240$. Les conditions $x \geq 0$ et $y \geq 0$ sont aussi vraies. Le panier est dans $B$. Donc **$B' \subseteq B$**.

**b)** Il faut $4x + 6y \leq 240$ et $5x + 6y > 240$. Par exemple **$(60, 0)$** : $4 \times 60 = 240$ (dans $B$), mais $5 \times 60 = 300 > 240$ (pas dans $B'$).

**c)** $B'' = \{(x, y) : 8x + 12y \leq 480,\ x \geq 0,\ y \geq 0\}$. L'inégalité $8x + 12y \leq 480$ s'obtient en multipliant $4x + 6y \leq 240$ par $2$, qui est positif : le sens est conservé. En divisant par $2$, on revient en arrière. Donc un panier de $B$ est dans $B''$ (première inclusion) et un panier de $B''$ est dans $B$ (seconde inclusion). Ainsi **$B'' = B$**.

**d)** **Si tous les prix et le revenu sont multipliés par le même nombre positif, les possibilités d'achat ne changent pas** : ce sont les prix relatifs et le revenu réel qui comptent.

### 1.10
@reponses: capital en euros = 11463.88

**a)** Initialisation : pour $n = 0$, le membre de gauche vaut $1$. Le membre de droite vaut $\frac{r - 1}{r - 1} = 1$ (possible car $r \neq 1$). C'est vrai.

Hérédité : supposons la formule vraie au rang $k \geq 0$. Alors

$$1 + r + \ldots + r^k + r^{k+1} = \frac{r^{k+1} - 1}{r - 1} + r^{k+1}$$

On met au même dénominateur :

$$\frac{r^{k+1} - 1 + r^{k+1}(r - 1)}{r - 1} = \frac{r^{k+1} - 1 + r^{k+2} - r^{k+1}}{r - 1} = \frac{r^{k+2} - 1}{r - 1}$$

C'est la formule au rang $k+1$. **La formule est donc vraie pour tout $n \geq 0$.**

**b)** Si $r = 1$, le dénominateur $r - 1$ est nul, et on ne divise pas par zéro. La somme contient alors $n+1$ termes égaux à $1$ : **elle vaut $n + 1$**.

**c)** Juste après le dixième versement, ce dernier vaut $1000$. Celui de l'année précédente vaut $1000 \times 1{,}03$. Le premier a fructifié $9$ ans : $1000 \times 1{,}03^9$. Le capital est

$$1000 (1 + 1{,}03 + \ldots + 1{,}03^9) = 1000 \times \frac{1{,}03^{10} - 1}{0{,}03}$$

Ici $r = 1{,}03$ et $n = 9$. On obtient **environ $11\,463{,}88$ euros**.
