### 8.1 | facile | La définition avec des nombres
Soit $f(x) = x^2$, $c = 2$, $d = 6$ et $\lambda = 0{,}25$.

**a)** Calcule le point $\bar{x} = \lambda c + (1-\lambda) d$.

**b)** Calcule la hauteur du graphe $f(\bar{x})$ et la hauteur de la corde $\lambda f(c) + (1-\lambda) f(d)$.

**c)** Quelle inégalité obtiens-tu ? Est-elle compatible avec une fonction convexe ?

@indice: Le poids 0,25 va à c, le poids 0,75 va à d.

### 8.2 | facile | Reconnaître les quatre formes
Pour chaque fonction, sur $]0, +\infty[$, dis si elle est croissante ou décroissante, puis concave ou convexe. Justifie avec $f'$ et $f''$.

**a)** $f(x) = \ln x$

**b)** $g(x) = e^{-2x}$

**c)** $h(x) = 5 - e^{x}$

**d)** $k(x) = x^2$

@indice: Le signe de la dérivée première donne le sens de variation, celui de la dérivée seconde donne la courbure.

### 8.3 | facile | Un point d'inflexion
Soit $f(x) = x^3 - 9x^2 + 2$ sur $\mathbb{R}$.

**a)** Calcule $f''(x)$.

**b)** Sur quels intervalles $f$ est-elle concave ? convexe ?

**c)** Donne les coordonnées du point d'inflexion.

@indice: Fais le tableau de signes de la dérivée seconde.

### 8.4 | facile | La pente de la sécante
Soit $f(x) = x^2 - 4x$.

**a)** Calcule et simplifie $s(1, x) = \frac{f(x) - f(1)}{x - 1}$ pour $x \ne 1$.

**b)** Calcule $s(1, 5)$.

**c)** Que déduis-tu du sens de variation de $s(1,x)$ sur la courbure de $f$ ? Confirme avec $f''$.

@indice: Le numérateur se factorise par (x − 1).

### 8.5 | moyen | Conclure sans dériver
Utilise uniquement les propriétés générales pour les trois premières questions.

**a)** $u(x) = 3\sqrt{x} + \ln x$ sur $]0, +\infty[$ : concave ou convexe ?

**b)** $v(x) = \max\{x^2, 2x+3\}$ sur $\mathbb{R}$ : concave ou convexe ? Calcule $v(0)$.

**c)** $w(x) = \min\{\ln x, 4 - x\}$ sur $]0, +\infty[$ : concave ou convexe ? Calcule $w(1)$.

**d)** Soit $q(x) = \max\{-x^2, -(x-4)^2\}$. Calcule $q(0)$, $q(2)$ et $q(4)$. La fonction $q$ est-elle concave ?

@indice: Le min et le max ne suivent pas la même règle. Pour d), compare le point du milieu à la corde.

### 8.6 | moyen | Productivité du travail
Une entreprise produit $Q(L) = 20\sqrt{L}$ unités avec $L > 0$ heures de travail.

**a)** Montre que la fonction de production est strictement concave. Interprète.

**b)** Écris l'équation de la tangente en $L = 25$.

**c)** Utilise la tangente pour estimer $Q(36)$, puis compare avec la vraie valeur. Explique le sens de l'erreur.

@indice: Pour une fonction concave, de quel côté se trouve la tangente ?

### 8.7 | moyen | Fonctions composées
**a)** Montre que $h(x) = e^{x^2 - 4x}$ est convexe sur $\mathbb{R}$ avec la règle de composition.

**b)** Montre que $k(x) = \ln(9 - x^2)$ est concave sur $]-3, 3[$.

**c)** Calcule $h''(2) / h(2)$ et $k''(0)$.

@indice: Identifie la fonction intérieure f et la fonction extérieure g, puis vérifie que g est croissante.

### 8.8 | moyen | Une fonction à coin
Soit $f(x) = \min\{2x + 1, 7 - x\}$.

**a)** En quel point $x_0$ les deux droites se croisent-elles ? Que vaut $f(x_0)$ ?

**b)** $f$ est-elle concave ou convexe ?

**c)** $f$ est-elle dérivable en $x_0$ ? Détermine tous les supergradients de $f$ en $x_0$.

@indice: Cherche les pentes p telles que la droite passant par le coin reste au-dessus des deux branches.

### 8.9 | moyen | Réciproques
**a)** Soit $f(x) = \ln(x+1)$ pour $x > -1$. Donne sa réciproque. Compare le sens de variation et la courbure de $f$ et de $f^{-1}$.

**b)** Calcule $(f^{-1})''(0)$.

**c)** Soit $g(x) = 1/x^2$ pour $x > 0$. Donne $g^{-1}$, puis son sens de variation et sa courbure.

@indice: Résous y = f(x) en isolant x.

### 8.10 | examen | La fonction de coût
Le coût total de production de $q \ge 0$ unités est $C(q) = q^3 - 12q^2 + 60q + 100$.

**a)** Montre que le coût est toujours croissant.

**b)** Étudie la courbure de $C$ et trouve le point d'inflexion.

**c)** Quelle est la plus petite valeur du coût marginal $C'(q)$ et où est-elle atteinte ?

**d)** Interprète économiquement le point d'inflexion.

@indice: Écris le coût marginal comme un carré plus une constante.

### 8.11 | examen | La recette d'un monopole
La demande est $p(q) = e^{-q}$ (prix $p$, quantité $q \ge 0$). La recette est $R(q) = q\,e^{-q}$.

**a)** Calcule $R'(q)$ et $R''(q)$.

**b)** Sur quels intervalles la recette est-elle concave, convexe ? Donne le point d'inflexion.

**c)** Écris l'équation de la tangente au point d'inflexion.

**d)** Trouve la quantité $q^*$ où $R'(q^*) = 0$. Avec la tangente en $q^*$ et la réponse b), montre que $R(q) \le R(q^*)$ sur $[0, 2]$. Conclus ensuite pour tout $q \ge 0$.

@indice: Utilise la règle du produit ; l'exponentielle est toujours positive, donc le signe vient de l'autre facteur.

### 8.12 | examen | Une famille de fonctions
Soit $f_k(x) = x^4 + k x^2$, où $k$ est un réel.

**a)** Pour quelles valeurs de $k$ la fonction est-elle convexe sur $\mathbb{R}$ ?

**b)** Pour $k = -6$, trouve les points d'inflexion et les intervalles de concavité.

**c)** Pour $k = 0$, on a $f''(0) = 0$. Y a-t-il un point d'inflexion ? La fonction est-elle strictement convexe ?

**d)** Pour $k = -6$, montre avec la définition que $f$ n'est pas convexe (utilise $x = -1$, $x = 1$ et leur milieu), puis qu'elle n'est pas concave (utilise $x = 1$, $x = 3$ et leur milieu).

@indice: La dérivée seconde est un polynôme du second degré ; regarde quand elle peut devenir négative.
