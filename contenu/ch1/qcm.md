### Que vaut $\{1, 2, 3, 4\} \setminus \{3, 4, 5\}$ ?
- [ ] $\{5\}$
- [x] $\{1, 2\}$
- [ ] $\{1, 2, 5\}$
- [ ] $\{3, 4\}$
> $A \setminus B$ garde les éléments de $A$ qui ne sont pas dans $B$. $\{5\}$ est $B \setminus A$. $\{1, 2, 5\}$ mélange les deux différences. $\{3, 4\}$ est l'intersection.

### Si $n(A) = 30$, $n(B) = 25$ et $n(A \cap B) = 10$, que vaut $n(A \cup B)$ ?
- [ ] $55$
- [ ] $65$
- [x] $45$
- [ ] $35$
> $30 + 25 - 10 = 45$. $55$ oublie de retirer les éléments comptés deux fois. $65$ les ajoute au lieu de les retirer. $35$ les retire deux fois.

### Laquelle de ces écritures est correcte ?
- [ ] $3 \subseteq \{1, 3\}$
- [ ] $\{3\} \in \{1, 3\}$
- [ ] $\varnothing = \{0\}$
- [x] $\{3\} \subseteq \{1, 3\}$
> $\subseteq$ relie deux ensembles, $\in$ relie un élément à un ensemble. $3$ est un élément, donc $3 \in \{1, 3\}$. Et $\{0\}$ contient un élément : il n'est pas vide.

### Le panier $(6, 4)$ appartient-il à $\{(x, y) : 5x + 8y \leq 60,\ x \geq 0,\ y \geq 0\}$ ?
- [ ] Oui, car $6 + 4 \leq 60$
- [ ] Oui, car chaque dépense est inférieure à $60$
- [ ] Non, car il faut dépenser exactement $60$
- [x] Non, car il coûte $62$
> $5 \times 6 + 8 \times 4 = 62 > 60$. Il faut pondérer les quantités par les prix et additionner les dépenses. Dépenser moins que $60$ serait permis.

### Quand l'implication $P \Longrightarrow Q$ est-elle fausse ?
- [x] Quand $P$ est vraie et $Q$ fausse
- [ ] Quand $P$ est fausse et $Q$ vraie
- [ ] Quand $P$ et $Q$ sont fausses
- [ ] Dès que $P$ est fausse
> La seule violation d'une promesse « si $P$ alors $Q$ » : $P$ arrive et $Q$ n'arrive pas. Quand $P$ est fausse, l'implication est vraie.

### « $x > 3$ » est, pour « $x > 1$ », une condition...
- [ ] nécessaire mais pas suffisante
- [x] suffisante mais pas nécessaire
- [ ] nécessaire et suffisante
- [ ] ni nécessaire ni suffisante
> $x > 3$ entraîne $x > 1$ : suffisante. Mais $x = 2$ vérifie $x > 1$ sans vérifier $x > 3$ : pas nécessaire. « Nécessaire » vient d'une flèche lue à l'envers.

### Quelle est la contraposée de « si $x = 2$, alors $x^2 = 4$ » ?
- [ ] Si $x^2 = 4$, alors $x = 2$
- [ ] Si $x \neq 2$, alors $x^2 \neq 4$
- [x] Si $x^2 \neq 4$, alors $x \neq 2$
- [ ] $x = 2$ et $x^2 \neq 4$
> La contraposée retourne la flèche et nie les deux côtés. La première réponse est la réciproque, la deuxième l'inverse (fausses toutes deux à cause de $x = -2$), la dernière la négation.

### On sait que « s'il pleut, le sol est mouillé ». Le sol est mouillé. Que peut-on conclure ?
- [ ] Il pleut
- [ ] Il ne pleut pas
- [ ] La phrase de départ est fausse
- [x] Rien sur la pluie
> Conclure « il pleut » revient à utiliser la réciproque, qui n'est pas donnée : on a pu arroser. On pourrait conclure quelque chose seulement si le sol était sec.

### Quelle est la négation de « $x \geq 5$ » ?
- [x] $x < 5$
- [ ] $x \leq 5$
- [ ] $x > 5$
- [ ] $x \leq -5$
> Le contraire de « supérieur ou égal » est « strictement inférieur ». $x \leq 5$ laisse $x = 5$ des deux côtés. $x \leq -5$ confond négation logique et opposé.

### Quelle équivalence est vraie pour tout réel $x$ ?
- [ ] $x^2 = 25 \Longleftrightarrow x = 5$
- [ ] $x > 2 \Longleftrightarrow x^2 > 4$
- [x] $x^2 = 25 \Longleftrightarrow (x = 5 \text{ ou } x = -5)$
- [ ] $xy = 0 \Longleftrightarrow x = 0$
> La première oublie $-5$. La deuxième : $x = -3$ donne $x^2 = 9 > 4$ sans $x > 2$. La quatrième : $y = 0$ suffit pour annuler le produit.

### Quelle est la négation de « si le taux monte, les crédits diminuent » ?
- [ ] Si le taux ne monte pas, les crédits ne diminuent pas
- [ ] Si les crédits diminuent, le taux monte
- [ ] Si le taux monte, les crédits augmentent
- [x] Le taux monte et les crédits ne diminuent pas
> La négation de $P \Longrightarrow Q$ est « $P$ et non $Q$ ». Les autres réponses sont l'inverse, la réciproque, et une implication différente qui ne couvre pas le cas « crédits stables ».

### Dans une preuve par l'absurde de $P \Longrightarrow Q$, que suppose-t-on ?
- [ ] $Q$ et on en déduit $P$
- [x] $P$ et non $Q$, puis on cherche une contradiction
- [ ] non $P$ et on en déduit non $Q$
- [ ] $P$ et $Q$, puis on vérifie un exemple
> On suppose que le théorème échoue et on montre que c'est impossible. « $Q$ donc $P$ » prouverait la réciproque, « non $P$ donc non $Q$ » aussi. Un exemple ne prouve rien.

### Dans une preuve par induction, que suppose-t-on dans l'hérédité ?
- [ ] $A(n)$ vraie pour tout $n$
- [ ] $A(k+1)$ vraie
- [x] $A(k)$ vraie pour un $k$ quelconque
- [ ] $A(1)$ fausse
> On suppose un seul rang $k$ quelconque pour atteindre le suivant. Supposer tout $n$ ou $A(k+1)$, c'est supposer ce qu'on veut démontrer.

### Que vaut $1 + 2 + 3 + \ldots + 40$ ?
- [x] $820$
- [ ] $800$
- [ ] $1640$
- [ ] $780$
> $\frac{40 \times 41}{2} = 820$. $800$ calcule $40^2/2$. $1640$ oublie de diviser par $2$. $780$ est la somme jusqu'à $39$.

### Au rang $k+1$, quel terme ajoute-t-on à la somme $2 + 4 + \ldots + 2k$ ?
- [ ] $2k + 1$
- [ ] $k + 1$
- [ ] $2k + 4$
- [x] $2k + 2$
> Le terme général est $2k$ ; on remplace $k$ par $k+1$ : $2(k+1) = 2k + 2$. $2k + 1$ ajoute simplement $1$ au terme précédent.

### Le prix des deux biens et le revenu augmentent tous de $10$ %. L'ensemble de budget...
- [ ] rétrécit, car les prix montent
- [ ] s'agrandit, car le revenu monte
- [x] reste identique
- [ ] change de pente
> $1{,}1px + 1{,}1qy \leq 1{,}1m$ équivaut à $px + qy \leq m$, car on divise par un nombre positif. La pente $-p/q$ ne change pas non plus.
