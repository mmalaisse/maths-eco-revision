## 1.1 Un aperçu de la théorie des ensembles
{{slides 2-3}}

Les ensembles sont le vocabulaire de base des maths. Quand tu écris « les solutions d'une équation » ou « les paniers de biens que je peux acheter », tu parles d'un ensemble.

### Ensemble et éléments

:::def Ensemble, élément
Un **ensemble** est une collection d'objets. Chaque objet de la collection est un **élément**. On écrit les éléments entre accolades : $E = \{a, b, c\}$.

- $a \in E$ se lit « $a$ appartient à $E$ ».
- $d \notin E$ se lit « $d$ n'appartient pas à $E$ ».
:::

Deux choses ne comptent pas dans un ensemble : l'**ordre** et les **répétitions**. Ainsi $\{1, 2, 3\}$, $\{3, 1, 2\}$ et $\{1, 1, 2, 3\}$ sont le même ensemble.

Il y a deux façons de décrire un ensemble :

1. **En listant** ses éléments : $A = \{2, 4, 6, 8\}$.
2. **Par une propriété** : $A = \{x : x \text{ est un entier pair compris entre } 1 \text{ et } 9\}$. Les deux points « : » se lisent « tels que ».

La deuxième façon est indispensable quand il y a une infinité d'éléments. Par exemple $\{x : x > 0\}$, l'ensemble des nombres strictement positifs.

### Égalité, ensemble vide, sous-ensemble

:::def Égalité de deux ensembles
$A = B$ quand $A$ et $B$ ont exactement les mêmes éléments : tout élément de $A$ est dans $B$, et tout élément de $B$ est dans $A$.
:::

:::def L'ensemble vide
L'**ensemble vide**, noté $\varnothing$, est l'ensemble qui n'a aucun élément.
:::

Exemple : l'ensemble des nombres réels $x$ tels que $x^2 = -1$ est vide, car un carré n'est jamais négatif. L'ensemble vide est utile pour dire « il n'y a pas de solution ».

Attention : $\{0\}$ n'est pas vide. Il contient un élément, le nombre zéro.

:::erratum Le symbole de l'ensemble vide
Les slides 2 et 3 notent l'ensemble vide avec la lettre grecque « phi » ($\phi$). Le symbole correct est $\varnothing$ (un rond barré). $\phi$ est une lettre, qui peut servir à nommer un angle ou une fonction. $\varnothing$ désigne l'ensemble sans élément. Écris $A \cap B = \varnothing$.
:::

:::def Sous-ensemble
$A \subseteq B$ (« $A$ est un **sous-ensemble** de $B$ », ou « $A$ est inclus dans $B$ ») quand tout élément de $A$ est aussi un élément de $B$.
:::

Exemple : $\{2, 4\} \subseteq \{1, 2, 3, 4\}$. En revanche $\{2, 5\}$ n'est pas inclus dans $\{1, 2, 3, 4\}$, à cause du $5$.

Deux conséquences à connaître. Tout ensemble est inclus dans lui-même : $A \subseteq A$. Et $\varnothing \subseteq A$ pour tout ensemble $A$, car il n'y a aucun élément qui pourrait poser problème.

:::methode Démontrer que deux ensembles sont égaux
1. Prends un élément quelconque de $A$ et montre qu'il est dans $B$ (donc $A \subseteq B$).
2. Prends un élément quelconque de $B$ et montre qu'il est dans $A$ (donc $B \subseteq A$).
3. Conclus que $A = B$.
:::

:::piege Confondre $\in$ et $\subseteq$
$\in$ relie un **élément** à un ensemble : $2 \in \{1, 2\}$. $\subseteq$ relie un **ensemble** à un ensemble : $\{2\} \subseteq \{1, 2\}$. Écrire $2 \subseteq \{1, 2\}$ n'a pas de sens.
:::

### L'ensemble de budget

La slide 2 donne l'exemple le plus important pour toi :

$$B = \{(x, y) : px + qy \leq m,\ x \geq 0,\ y \geq 0\}$$

Voici chaque lettre :

- $x$ est la quantité achetée du premier bien, $y$ celle du second ;
- $(x, y)$ est un **panier** : un couple de quantités, dans cet ordre ;
- $p$ est le prix d'une unité du premier bien, $q$ le prix d'une unité du second ;
- $m$ est le revenu disponible ;
- $px + qy$ est la dépense totale ;
- $px + qy \leq m$ dit que tu ne dépenses pas plus que ce que tu as ;
- $x \geq 0$ et $y \geq 0$ disent qu'on n'achète pas une quantité négative.

:::exemple Sorties du mois
Tu as $m = 60$ euros. Une place de cinéma coûte $p = 5$ euros. Un concert coûte $q = 10$ euros. L'ensemble de budget est $B = \{(x, y) : 5x + 10y \leq 60,\ x \geq 0,\ y \geq 0\}$.

- Le panier $(4, 3)$ coûte $20 + 30 = 50$ euros : il est dans $B$.
- Le panier $(6, 3)$ coûte $30 + 30 = 60$ euros : il est dans $B$, tu dépenses tout.
- Le panier $(8, 3)$ coûte $40 + 30 = 70$ euros : il n'est pas dans $B$.
:::

Pour le dessiner, on part de la **droite de budget** $5x + 10y = 60$. On isole $y$ : $y = 6 - 0{,}5x$. Elle coupe l'axe vertical en $y = 6$ (tout en concerts) et l'axe horizontal en $x = 12$ (tout en cinéma). L'ensemble $B$ est le triangle situé sous cette droite, dans le quart positif.

```graph
{
  "x": [0, 14], "y": [0, 8], "xlabel": "x (cinéma)", "ylabel": "y (concerts)",
  "courbes": [{"f": "6-0.5*x", "label": "5x + 10y = 60", "couleur": "bleu", "de": 0, "a": 12}],
  "zones": [{"entre": ["6-0.5*x", "0"], "de": 0, "a": 12, "couleur": "vert"}],
  "points": [{"x": 4, "y": 3, "label": "(4, 3)"}, {"x": 6, "y": 3, "label": "(6, 3)"}, {"x": 8, "y": 3, "label": "(8, 3)"}],
  "legende": "La zone colorée est l'ensemble de budget B. (4, 3) est dedans, (6, 3) est sur le bord, (8, 3) est dehors."
}
```

:::eco Ce que change un prix ou un revenu
Si $m$ augmente, la droite de budget se déplace parallèlement vers l'extérieur : l'ancien ensemble est inclus dans le nouveau. Si $p$ augmente, la droite pivote et l'ensemble rétrécit. La pente de la droite de budget est $-p/q$ : ici $-0{,}5$, donc un concert « coûte » deux places de cinéma.
:::

### Les opérations sur les ensembles

La slide 3 définit trois façons de fabriquer un nouvel ensemble à partir de $A$ et $B$.

:::formule Union, intersection, différence
- Union : $A \cup B = \{x : x \in A \text{ ou } x \in B\}$
- Intersection : $A \cap B = \{x : x \in A \text{ et } x \in B\}$
- Différence : $A \setminus B = \{x : x \in A \text{ et } x \notin B\}$
- $A$ et $B$ sont **disjoints** quand $A \cap B = \varnothing$.
:::

Le « ou » des maths est **inclusif** : un élément qui est dans les deux ensembles est bien dans l'union. Ce n'est pas le « fromage ou dessert » du restaurant.

:::exemple Avec des nombres
Prends $A = \{1, 2, 3, 4\}$ et $B = \{3, 4, 5\}$.

| Ensemble | Éléments | Comment on le lit |
|---|---|---|
| $A \cup B$ | $\{1, 2, 3, 4, 5\}$ | dans au moins un des deux |
| $A \cap B$ | $\{3, 4\}$ | dans les deux |
| $A \setminus B$ | $\{1, 2\}$ | dans $A$ mais pas dans $B$ |
| $B \setminus A$ | $\{5\}$ | dans $B$ mais pas dans $A$ |
:::

Remarque que $A \setminus B$ et $B \setminus A$ sont différents. L'ordre compte pour la différence, pas pour l'union ni l'intersection.

Pour compter, note $n(A)$ le nombre d'éléments de $A$. On a :

$$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$

Pourquoi ? En additionnant $n(A)$ et $n(B)$, les éléments communs sont comptés deux fois. On les retire une fois. Avec l'exemple : $4 + 3 - 2 = 5$.

:::intuition L'image à garder
Dessine deux cercles qui se chevauchent. L'union, c'est toute la surface des deux cercles. L'intersection, c'est la partie commune. $A \setminus B$, c'est le cercle $A$ sans la partie commune.
:::

## 1.2 Quelques notions de logique
{{slides 4-5}}

La logique sert à savoir ce qu'on a le droit de conclure. C'est la compétence qui évite les raisonnements faux, en maths comme en économie.

### Propositions

:::def Proposition et proposition ouverte
Une **proposition** est un énoncé qui est soit vrai, soit faux. Une **proposition ouverte** contient une variable : sa vérité dépend de la valeur choisie.
:::

- « $7$ est un nombre pair » est une proposition. Elle est fausse.
- « Ferme la porte » n'est pas une proposition : un ordre n'est ni vrai ni faux.
- « $x^2 = 9$ » est une proposition ouverte. Elle est vraie pour $x = 3$ et $x = -3$, fausse pour les autres valeurs.

La **négation** de $P$, notée « non $P$ », est vraie quand $P$ est fausse, et inversement. La négation de « $x > 2$ » est « $x \leq 2$ » (et pas « $x < 2$ » : il ne faut pas oublier l'égalité).

### L'implication

:::def Implication
$P \Longrightarrow Q$ signifie : **chaque fois que $P$ est vraie, $Q$ est vraie aussi**. On lit « $P$ implique $Q$ » ou « si $P$, alors $Q$ ».
:::

Exemple : $x > 5 \Longrightarrow x > 2$. Tout nombre plus grand que $5$ est aussi plus grand que $2$.

L'implication a un sens unique. La flèche retournée, $x > 2 \Longrightarrow x > 5$, est fausse : $x = 3$ est plus grand que $2$ mais pas que $5$.

:::methode Montrer qu'une implication est fausse
Il suffit d'un seul **contre-exemple** : une situation où $P$ est vraie et $Q$ est fausse.
:::

### La table de vérité

Une **table de vérité** liste tous les cas possibles. V veut dire vrai, F veut dire faux.

| $P$ | $Q$ | $P \Longrightarrow Q$ | $Q \Longrightarrow P$ | non $Q \Longrightarrow$ non $P$ | $P \Longleftrightarrow Q$ |
|---|---|---|---|---|---|
| V | V | V | V | V | V |
| V | F | F | V | F | F |
| F | V | V | F | V | F |
| F | F | V | V | V | V |

Une seule ligne rend $P \Longrightarrow Q$ fausse : $P$ vraie et $Q$ fausse.

Les deux dernières lignes surprennent : quand $P$ est fausse, l'implication est déclarée vraie. Pense à la promesse « s'il pleut, je te prête mon parapluie ». S'il ne pleut pas, je n'ai pas trahi ma promesse, quoi que je fasse.

### L'équivalence

:::def Équivalence
$P \Longleftrightarrow Q$ signifie qu'on a à la fois $P \Longrightarrow Q$ et $Q \Longrightarrow P$. On lit « $P$ si et seulement si $Q$ ». Les deux propositions sont vraies ou fausses en même temps.
:::

Exemple vrai : $2x + 1 = 7 \Longleftrightarrow x = 3$. Exemple faux : $x^2 = 9 \Longleftrightarrow x = 3$, car $x = -3$ vérifie la première mais pas la seconde. La version juste est $x^2 = 9 \Longleftrightarrow (x = 3 \text{ ou } x = -3)$.

### Condition nécessaire, condition suffisante

C'est la même flèche $P \Longrightarrow Q$, lue de deux façons.

:::formule Condition nécessaire et condition suffisante
Si $P \Longrightarrow Q$ :

- $P$ est une **condition suffisante** pour $Q$ (avoir $P$ suffit pour avoir $Q$) ;
- $Q$ est une **condition nécessaire** pour $P$ (sans $Q$, pas de $P$).

Si $P \Longleftrightarrow Q$ : $Q$ est une **condition nécessaire et suffisante** pour $P$.
:::

:::intuition Au départ ou à l'arrivée de la flèche
Le **S**uffisant est au **départ** de la flèche. Le nécessaire est à l'arrivée. Suffisant veut dire « ça me garantit le résultat ». Nécessaire veut dire « je ne peux pas m'en passer ».
:::

Exemples de tous les jours :

| Implication vraie | Ce qu'on peut dire |
|---|---|
| Habiter à Bruxelles $\Longrightarrow$ habiter en Belgique | habiter à Bruxelles suffit ; habiter en Belgique est nécessaire |
| Réussir le permis $\Longrightarrow$ avoir passé l'examen | passer l'examen est nécessaire, mais ne suffit pas |
| Avoir 20/20 $\Longrightarrow$ réussir | avoir 20/20 suffit, mais n'est pas nécessaire |

Exemples mathématiques, avec $x$ réel et $n$ entier :

| Condition pour... | Condition proposée | Type |
|---|---|---|
| $x > 0$ | $x > 10$ | suffisante, pas nécessaire ($x = 1$) |
| $n$ divisible par $4$ | $n$ pair | nécessaire, pas suffisante ($n = 6$) |
| $x^2 = 0$ | $x = 0$ | nécessaire et suffisante |

:::methode Trouver le type de condition
On demande : « $A$ est-elle une condition ... pour $B$ ? »

1. Teste $A \Longrightarrow B$. Si c'est vrai, $A$ est suffisante.
2. Teste $B \Longrightarrow A$. Si c'est vrai, $A$ est nécessaire.
3. Pour chaque « faux », donne un contre-exemple.
:::

:::eco En économie
Au cours de math, tu verras que « la dérivée est nulle » est une condition **nécessaire** pour qu'une fonction lisse atteigne un maximum à l'intérieur d'un intervalle. Ce n'est pas une condition suffisante : la dérivée de $x^3$ est nulle en $0$, sans maximum. Confondre les deux mène à annoncer un profit maximal qui n'en est pas un.
:::

## 1.3 Les démonstrations en mathématiques
{{slides 6}}

:::def Théorème, hypothèses, thèse
Un **théorème** est un résultat démontré qu'on peut écrire $P \Longrightarrow Q$. $P$ regroupe les **hypothèses** (ce qu'on suppose). $Q$ est la **thèse** (ce qu'on veut obtenir).
:::

Démontrer, c'est expliquer pourquoi la thèse est obligatoirement vraie dès que les hypothèses le sont. Vérifier sur quelques exemples ne suffit jamais.

### La démonstration directe

On part de $P$ et on avance pas à pas : $P \Longrightarrow Z \Longrightarrow \ldots \Longrightarrow Q$. La lettre $Z$ désigne une étape intermédiaire.

:::exemple La somme de deux nombres pairs est paire
Un entier est **pair** s'il s'écrit $2k$ avec $k$ entier. Il est **impair** s'il s'écrit $2k + 1$.

Hypothèse : $a$ et $b$ sont pairs. Thèse : $a + b$ est pair.

1. Puisque $a$ et $b$ sont pairs, $a = 2k$ et $b = 2l$, avec $k$ et $l$ entiers.
2. Donc $a + b = 2k + 2l = 2(k + l)$.
3. $k + l$ est un entier. Donc $a + b$ est pair. C'est démontré.
:::

### La démonstration indirecte, ou par contraposition

La **contraposée** de $P \Longrightarrow Q$ est « non $Q \Longrightarrow$ non $P$ ». On retourne la flèche **et** on nie les deux propositions.

:::formule Contraposition
$$(P \Longrightarrow Q) \Longleftrightarrow (\text{non } Q \Longrightarrow \text{non } P)$$

Une implication et sa contraposée sont toujours vraies ou fausses ensemble. Démontrer l'une, c'est démontrer l'autre.
:::

Pourquoi c'est vrai ? Regarde la table de vérité plus haut : les colonnes $P \Longrightarrow Q$ et « non $Q \Longrightarrow$ non $P$ » sont identiques. En mots : les deux disent qu'il est impossible d'avoir $P$ vraie avec $Q$ fausse.

Ce que la slide appelle « démonstration indirecte » est cette **démonstration par contraposition**.

Les deux exemples de la slide :

- « Si $X$ est un carré, alors $X$ est un rectangle » équivaut à « si $X$ n'est pas un rectangle, alors $X$ n'est pas un carré ».
- « S'il pleut, l'herbe est mouillée » équivaut à « si l'herbe n'est pas mouillée, alors il ne pleut pas ».

:::exemple Si $n^2$ est pair, alors $n$ est pair
En direct, on est bloqué : savoir que $n^2 = 2k$ ne dit pas facilement à quoi ressemble $n$. On démontre la contraposée : « si $n$ est impair, alors $n^2$ est impair ».

1. $n$ impair : $n = 2k + 1$.
2. $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$.
3. Donc $n^2$ est impair. La contraposée est vraie, donc l'énoncé de départ aussi.
:::

:::piege Réciproque et contraposée
Partons de « s'il pleut, l'herbe est mouillée ».

| Nom | Forme | Phrase | Équivalente au départ ? |
|---|---|---|---|
| Réciproque | $Q \Longrightarrow P$ | si l'herbe est mouillée, il pleut | **non** (arrosage) |
| Inverse | non $P \Longrightarrow$ non $Q$ | s'il ne pleut pas, l'herbe est sèche | **non** (arrosage) |
| Contraposée | non $Q \Longrightarrow$ non $P$ | si l'herbe est sèche, il ne pleut pas | **oui** |

L'erreur classique est de conclure « il a plu » parce que l'herbe est mouillée. C'est utiliser la réciproque, qui n'a pas été démontrée.
:::

### Et la démonstration par l'absurde ?

Ce n'est pas la même chose que la contraposition.

- **Contraposition** : on suppose non $Q$ et on arrive à non $P$. Le point d'arrivée est connu d'avance.
- **Absurde** : on suppose $P$ **et** non $Q$ en même temps, et on cherche une contradiction, n'importe laquelle. Si la situation est impossible, c'est que $P$ entraîne $Q$.

:::exemple Par l'absurde : il n'y a pas de plus grand entier
Suppose qu'il existe un plus grand entier $N$. Alors $N + 1$ est un entier, et $N + 1 > N$. Cela contredit le fait que $N$ soit le plus grand. La supposition est donc fausse.
:::

:::eco Raisonnement économique
« Si la demande augmente (à offre inchangée), le prix augmente. » Sa contraposée est « si le prix n'a pas augmenté, la demande n'a pas augmenté à offre inchangée ». Sa réciproque, « le prix a augmenté donc la demande a augmenté », est un raisonnement faux : une baisse de l'offre fait aussi monter le prix.
:::

## 1.4 L'induction mathématique
{{slides 7}}

On veut prouver qu'une formule $A(n)$, qui dépend d'un entier $n$, est vraie pour **tous** les entiers à partir de $1$. On ne peut pas les tester un par un : il y en a une infinité. L'induction (ou **récurrence**) règle le problème en deux étapes.

:::formule Principe d'induction
Soit $A(n)$ une proposition qui dépend de l'entier $n$. Si

1. $A(1)$ est vraie (**initialisation**),
2. pour tout entier $k \geq 1$, $A(k) \Longrightarrow A(k+1)$ (**hérédité**),

alors $A(n)$ est vraie pour tout entier $n \geq 1$.
:::

:::intuition Les dominos
Des dominos sont alignés à l'infini. L'hérédité dit : si un domino tombe, le suivant tombe. L'initialisation dit : je pousse le premier. Alors tous tombent. Sans l'une des deux conditions, ça ne marche pas.
:::

Dans l'hérédité, on **ne suppose pas** que la formule est vraie partout. On suppose seulement qu'elle est vraie au rang $k$ (c'est l'**hypothèse d'induction**), et on en déduit qu'elle est vraie au rang $k+1$.

:::erratum À partir de quel entier ?
La slide 7 vérifie la formule pour $n = 1$ puis conclut qu'elle vaut « pour tout entier naturel $n$ ». Or le chapitre 2 définit les entiers naturels par $\mathbb{N} = \{0, 1, 2, \ldots\}$, qui contient $0$. En partant de $n = 1$, on prouve la formule pour $n \geq 1$ seulement. Pour l'avoir sur tout $\mathbb{N}$, il faut vérifier $A(0)$.
:::

### La démonstration complète à connaître

:::formule Somme des n premiers entiers
Pour tout entier $n \geq 1$ :
$$1 + 2 + 3 + \ldots + n = \frac{n(n+1)}{2}$$
:::

**Ce que dit $A(n)$.** La somme de tous les entiers de $1$ à $n$ vaut $\frac{n(n+1)}{2}$.

**Initialisation ($n = 1$).** À gauche, la somme ne contient qu'un terme : $1$. À droite : $\frac{1 \times 2}{2} = 1$. Les deux sont égaux, donc $A(1)$ est vraie.

**Hérédité.** Prends un entier $k \geq 1$ et suppose $A(k)$ vraie :

$$1 + 2 + \ldots + k = \frac{k(k+1)}{2}$$

Il faut obtenir $A(k+1)$, c'est-à-dire la même formule avec $k+1$ à la place de $k$ :

$$1 + 2 + \ldots + k + (k+1) = \frac{(k+1)(k+2)}{2}$$

On part du membre de gauche. On remplace les $k$ premiers termes grâce à l'hypothèse :

$$1 + \ldots + k + (k+1) = \frac{k(k+1)}{2} + (k+1)$$

On met au même dénominateur, puis on met $(k+1)$ en évidence :

$$\frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2}$$

C'est exactement $A(k+1)$.

**Conclusion.** Par induction, la formule est vraie pour tout $n \geq 1$.

Exemple chiffré : la somme $1 + 2 + \ldots + 100$ vaut $\frac{100 \times 101}{2} = 5050$. Si $n = 0$, la somme est vide, elle vaut $0$, et la formule donne aussi $0$.

:::methode Rédiger une induction
1. Écris clairement $A(n)$.
2. Initialisation : calcule séparément les deux membres au premier rang.
3. Écris l'hypothèse $A(k)$, puis le but $A(k+1)$.
4. Pars d'un membre de $A(k+1)$, fais apparaître $A(k)$, utilise l'hypothèse, simplifie.
5. Conclus par une phrase.
:::

:::piege Deux erreurs qui coûtent des points
- Oublier l'initialisation. La formule « $1 + 2 + \ldots + n = \frac{n(n+1)}{2} + 7$ » passe l'hérédité (ajoute $k+1$ des deux côtés), mais elle est fausse pour tous les $n$.
- Écrire $A(k+1)$ comme si c'était acquis et « simplifier des deux côtés ». $A(k+1)$ est le but, pas un point de départ.
:::

## À retenir

1. $\in$ relie un élément à un ensemble, $\subseteq$ relie deux ensembles, $\varnothing$ est l'ensemble vide.
2. Union = « ou » inclusif ; intersection = « et » ; différence $A \setminus B$ = dans $A$ mais pas dans $B$.
3. L'ensemble de budget est $\{(x,y) : px + qy \leq m,\ x \geq 0,\ y \geq 0\}$ : un triangle sous la droite de budget.
4. $P \Longrightarrow Q$ n'est fausse que si $P$ est vraie et $Q$ fausse.
5. Dans $P \Longrightarrow Q$ : $P$ est suffisante pour $Q$, $Q$ est nécessaire pour $P$.
6. La contraposée « non $Q \Longrightarrow$ non $P$ » équivaut à l'implication ; la réciproque non.
7. Contraposition et absurde sont deux méthodes différentes.
8. Induction : initialisation, puis hérédité. Les deux sont obligatoires.
9. $1 + 2 + \ldots + n = \frac{n(n+1)}{2}$.

**Tu dois savoir faire**

- Calculer une union, une intersection, une différence.
- Dessiner un ensemble de budget et tester si un panier en fait partie.
- Dire si une condition est nécessaire, suffisante, les deux ou aucune, avec contre-exemple.
- Écrire la réciproque et la contraposée d'une phrase.
- Rédiger une preuve directe, par contraposition et par induction.
