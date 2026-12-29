## 5.1 Transformations des graphiques
{{slides 2-12}}

Tu connais le graphique d'une fonction $f$ : l'ensemble des points $(x, f(x))$. Ici, on part d'un graphique connu et on en fabrique d'autres sans refaire de tableau de valeurs. On déplace, on étire ou on retourne la courbe. Le nombre $c$ désigne une constante, c'est-à-dire un nombre fixé.

### Ajouter une constante après : déplacement vertical

La figure de gauche de la slide 2 compare $y=\sqrt{x}$, $y=\sqrt{x}+2$ et $y=\sqrt{x}-2$.

Pourquoi ça monte ? Pour un même $x$, la nouvelle hauteur vaut l'ancienne plus 2. Chaque point monte donc de 2. Exemple : en $x=4$, $\sqrt{4}=2$, mais $\sqrt{4}+2=4$ et $\sqrt{4}-2=0$.

Le domaine ne change pas ($x\ge 0$). L'ensemble image, lui, se déplace : de $[0, \infty[$ à $[2, \infty[$ pour $\sqrt{x}+2$.

```graph
{
  "x": [0, 6], "y": [-3, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "sqrt(x)", "label": "√x", "couleur": "violet"},
    {"f": "sqrt(x)+2", "label": "√x + 2", "couleur": "bleu"},
    {"f": "sqrt(x)-2", "label": "√x − 2", "couleur": "orange"}
  ],
  "legende": "La même courbe, montée de 2 ou descendue de 2."
}
```

### Ajouter une constante à x : déplacement horizontal

La figure de droite de la slide 2 montre $y=\sqrt{x+2}$ et $y=\sqrt{x-2}$. Contre toute attente, $\sqrt{x+2}$ est à **gauche** et $\sqrt{x-2}$ à **droite**.

```graph
{
  "x": [-3, 6], "y": [-1, 3], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "sqrt(x)", "label": "√x", "couleur": "violet"},
    {"f": "sqrt(x+2)", "label": "√(x+2)", "couleur": "bleu", "de": -2},
    {"f": "sqrt(x-2)", "label": "√(x−2)", "couleur": "orange", "de": 2}
  ],
  "points": [{"x": -2, "y": 0}, {"x": 0, "y": 0}, {"x": 2, "y": 0}],
  "legende": "x + 2 décale vers la gauche, x − 2 vers la droite."
}
```

:::intuition Pourquoi f(x+c) va à gauche
La courbe $\sqrt{x}$ démarre quand « ce qui est sous la racine » vaut 0. Pour $\sqrt{x+2}$, il faut $x+2=0$, donc $x=-2$ : le départ est à gauche.

En général, la nouvelle fonction en $x$ donne ce que l'ancienne donnait en $x+c$. Elle a donc $c$ unités d'avance : chaque hauteur apparaît $c$ unités plus tôt, c'est-à-dire plus à gauche.
:::

Le domaine se déplace aussi. Pour $\sqrt{x+2}$, c'est $[-2, \infty[$, comme tu l'as noté sur la slide.

Dans tes notes (slides 6 et 7), la même chose est faite avec la valeur absolue $|x|$, dont le graphique est un « V » de sommet $(0, 0)$ :

| Fonction | Sommet du V | Effet |
|---|---|---|
| $\lvert x\rvert+2$ | $(0, 2)$ | 2 vers le haut |
| $\lvert x\rvert-2$ | $(0, -2)$ | 2 vers le bas |
| $\lvert x+2\rvert$ | $(-2, 0)$ | 2 vers la gauche |
| $\lvert x-2\rvert$ | $(2, 0)$ | 2 vers la droite |

```graph
{
  "x": [-7, 7], "y": [-3, 7], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "abs(x)", "label": "|x|", "couleur": "gris"},
    {"f": "abs(x+2)", "label": "|x+2|", "couleur": "rose"},
    {"f": "abs(x-2)", "label": "|x−2|", "couleur": "bleu"},
    {"f": "abs(x)-2", "label": "|x|−2", "couleur": "vert"}
  ],
  "legende": "Suis le sommet du V : il dit de combien la courbe a bougé."
}
```

### Multiplier par une constante : étirement, compression, réflexion

La slide 3 montre $2\sqrt{x}$ : chaque hauteur est doublée. En $x=4$, on passe de 2 à 4. C'est un **étirement vertical**. Les points de hauteur 0 ne bougent pas, car $2\cdot 0=0$.

Si $0<c<1$, les hauteurs diminuent : c'est une **compression**. Dans tes notes (slide 8), $\frac{1}{2}|x|$ est un V plus ouvert, et $2|x|$ un V plus fermé. En $x=4$ : $|x|=4$, $2|x|=8$, $\frac12|x|=2$.

```graph
{
  "x": [-6, 6], "y": [-1, 9], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "abs(x)", "label": "|x|", "couleur": "gris"},
    {"f": "2*abs(x)", "label": "2|x|", "couleur": "rose"},
    {"f": "abs(x)/2", "label": "|x|/2", "couleur": "bleu"}
  ],
  "legende": "c = 2 étire la courbe vers le haut ; c = 1/2 l'écrase."
}
```

Avec un signe moins devant, $y=-\sqrt{x}$ (slide 3, à droite), chaque hauteur change de signe : la courbe se retourne par rapport à l'axe des $x$. Tes notes donnent $y=-|x|$ (slide 9) : le V devient un V à l'envers.

:::erratum « Étiré verticalement si c > 0 »
La slide 5 écrit que $y=cf(x)$ est étiré verticalement si $c>0$. Ce n'est vrai que pour $c>1$. Si $0<c<1$, avec $c=\frac12$, les hauteurs sont divisées par 2, la courbe est comprimée. Juste : étirement si $c>1$, compression si $0<c<1$, rien si $c=1$. Si $c<0$, il y a en plus une réflexion par rapport à l'axe des $x$. Tes notes de la slide 8 (« étirement » et « compression ») sont correctes.
:::

### Changer le signe de x : réflexion par rapport à l'axe des y

La slide 4 montre $y=\sqrt{-x}$. La hauteur en $-4$ est celle que $\sqrt{x}$ avait en $4$, soit 2. La courbe est le miroir de $\sqrt{x}$ par rapport à l'axe $Oy$ (l'axe vertical). Le domaine devient $x\le 0$.

```graph
{
  "x": [-6, 6], "y": [-3, 3], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "sqrt(x)", "label": "√x", "couleur": "violet", "de": 0},
    {"f": "sqrt(-x)", "label": "√(−x)", "couleur": "bleu", "a": 0},
    {"f": "-sqrt(x)", "label": "−√x", "couleur": "orange", "de": 0}
  ],
  "legende": "√(−x) est le miroir gauche-droite ; −√x est le miroir haut-bas."
}
```

:::piege Le miroir de |x| est |x| (notes, slide 10)
Dans tes notes, l'étiquette $y=|-x|$ est posée sur la branche de gauche, en mauve. Le graphique de $|-x|$ n'est pas seulement cette branche : comme $|-x|=|x|$ pour tout $x$, c'est le V **entier**. Le miroir échange les deux branches et le V retombe sur lui-même.
:::

### Le tableau à connaître (slide 5)

:::formule Transformations d'un graphique y = f(x), avec c > 0
| Nouvelle fonction | Effet sur le graphique |
|---|---|
| $f(x)+c$ | $c$ unités vers le haut |
| $f(x)-c$ | $c$ unités vers le bas |
| $f(x+c)$ | $c$ unités vers la **gauche** |
| $f(x-c)$ | $c$ unités vers la **droite** |
| $c\,f(x)$ | hauteurs multipliées par $c$ (étiré si $c>1$, comprimé si $c<1$) |
| $-f(x)$ | réflexion par rapport à l'axe des $x$ |
| $f(-x)$ | réflexion par rapport à l'axe des $y$ |
:::

### Enchaîner plusieurs transformations (slide 11)

:::methode Dans quel ordre ?
1. Repère la fonction de base ($x^2$, $\sqrt{x}$, $1/x$, $|x|$).
2. Applique d'abord ce qui touche à $x$ (déplacement horizontal).
3. Multiplie ensuite (étirement, réflexion).
4. Termine par la constante ajoutée (déplacement vertical).
:::

L'ordre compte. Si tu montes $x^2$ de 2 puis que tu retournes, tu obtiens $-(x^2+2)=-x^2-2$. Si tu retournes puis montes, tu obtiens $2-x^2$. En revanche, un déplacement horizontal et une transformation verticale peuvent s'échanger : la slide retourne d'abord ($-x^2$), puis va à gauche, et arrive à la même courbe que ci-dessous.

:::piege Quand x a un signe moins : √(3 − x)
Écris d'abord $3-x=-(x-3)$. On obtient $\sqrt{3-x}$ par un miroir par rapport à l'axe des $y$ ($\sqrt{-x}$), puis 3 unités vers la **droite**. Contrôle : il faut $3-x\ge 0$, donc $x\le 3$. La courbe part bien de $(3, 0)$ et va vers la gauche.
:::

:::exemple Construire y = 2 − (x+2)²
1. Base : $y=x^2$, parabole de sommet $(0, 0)$.
2. $y=(x+2)^2$ : 2 unités vers la gauche, sommet $(-2, 0)$.
3. $y=-(x+2)^2$ : réflexion par rapport à l'axe des $x$, la parabole est tournée vers le bas.
4. $y=2-(x+2)^2$ : 2 unités vers le haut, sommet $(-2, 2)$.

Contrôle : en $x=0$, $y=2-4=-2$. Les zéros vérifient $(x+2)^2=2$, donc $x=-2\pm\sqrt{2}$, soit environ $-3{,}41$ et $-0{,}59$.
:::

```graph
{
  "x": [-6, 3], "y": [-5, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^2", "label": "x²", "couleur": "violet", "pointille": true},
    {"f": "-(x+2)^2", "label": "−(x+2)²", "couleur": "orange", "pointille": true},
    {"f": "2-(x+2)^2", "label": "2 − (x+2)²", "couleur": "rose"}
  ],
  "points": [{"x": -2, "y": 2, "label": "sommet"}, {"x": 0, "y": -2}],
  "legende": "Gauche, puis retournement, puis montée."
}
```

:::exemple Construire y = 1/(x−2) + 3
1. Base : $y=1/x$, une hyperbole. Elle s'approche des droites $x=0$ et $y=0$ sans les toucher : ce sont ses **asymptotes**.
2. $y=\frac{1}{x-2}$ : 2 unités vers la droite. L'asymptote verticale devient $x=2$.
3. $y=\frac{1}{x-2}+3$ : 3 unités vers le haut. L'asymptote horizontale devient $y=3$.

Il n'y a aucune réflexion. Domaine : $x\ne 2$. Image : $y\ne 3$. Le graphique coupe l'axe des $y$ en $\frac{1}{-2}+3=2{,}5$ et l'axe des $x$ quand $\frac{1}{x-2}=-3$, donc $x=\frac53$.
:::

```graph
{
  "x": [-3, 7], "y": [-3, 8], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "1/x", "label": "1/x", "couleur": "violet", "pointille": true},
    {"f": "1/(x-2)+3", "label": "1/(x−2) + 3", "couleur": "rose"}
  ],
  "segments": [
    {"de": [2, -3], "a": [2, 8], "pointille": true, "couleur": "gris"},
    {"de": [-3, 3], "a": [7, 3], "pointille": true, "couleur": "gris"}
  ],
  "legende": "Les asymptotes se déplacent avec la courbe : x = 2 et y = 3."
}
```

### L'impôt sur le revenu : déduction ou remboursement ? (slide 12)

Soit $y$ le revenu imposable et $T=f(y)$ l'impôt à payer, avec $f$ croissante. L'État veut baisser les impôts. Il a deux manières.

- **Déduction** de $d$ euros avant le calcul : $T_1=f(y-d)$. C'est le graphique de $f$ déplacé de $d$ vers la **droite**.
- **Remboursement** (ou crédit d'impôt) de $c$ euros après le calcul : $T_2=f(y)-c$. C'est le graphique de $f$ déplacé de $c$ vers le **bas**.

Le contribuable préfère l'impôt le plus petit. Sur la figure, les deux nouvelles courbes se croisent en un revenu $y^*$ (lis « y étoile »).

| Revenu | Impôts | Ce que tu préfères |
|---|---|---|
| $y<y^*$ | $T_2<T_1$ | le remboursement |
| $y=y^*$ | $T_1=T_2$ | indifférent |
| $y>y^*$ | $T_1<T_2$ | la déduction |

Pourquoi ? L'impôt de la figure est **progressif** : sa pente augmente avec le revenu. Retirer $d$ du revenu fait donc économiser beaucoup à un revenu élevé et peu à un revenu faible. Le remboursement $c$, lui, est le même pour tous.

:::exemple Avec des chiffres
Les montants sont en milliers d'euros. $f(y)=\frac{y^2}{200}$, $d=4$, $c=1$.

- Croisement : $\frac{(y-4)^2}{200}=\frac{y^2}{200}-1$. On multiplie par 200 : $y^2-8y+16=y^2-200$, donc $8y=216$ et $y^*=27$.
- Pour $y=20$ : $T_1=\frac{16^2}{200}=1{,}28$ et $T_2=2-1=1$. Le remboursement est meilleur.
- Pour $y=40$ : $T_1=\frac{36^2}{200}=6{,}48$ et $T_2=8-1=7$. La déduction est meilleure.
:::

```graph
{
  "x": [15, 45], "y": [0, 11], "xlabel": "revenu y", "ylabel": "impôt T",
  "courbes": [
    {"f": "x^2/200", "label": "f(y)", "couleur": "violet"},
    {"f": "(x-4)^2/200", "label": "T₁ = f(y−d)", "couleur": "bleu"},
    {"f": "x^2/200-1", "label": "T₂ = f(y)−c", "couleur": "vert"}
  ],
  "points": [{"x": 27, "y": 2.645, "label": "y* = 27"}],
  "segments": [{"de": [27, 0], "a": [27, 2.645], "pointille": true, "couleur": "gris"}],
  "legende": "À gauche de y*, la courbe la plus basse est T₂ ; à droite, c'est T₁."
}
```


:::eco Qui gagne avec quelle politique
Avec un impôt progressif, la déduction avantage les hauts revenus et le remboursement forfaitaire les bas revenus. Avec un impôt proportionnel $f(y)=ty$ (taux $t$ constant), la déduction fait gagner $td$ à tous ceux dont le revenu dépasse $d$. Pour eux, les deux droites sont parallèles : tous préfèrent la déduction si $td>c$, le remboursement si $td<c$.
:::

## 5.2 De nouvelles fonctions à partir d'anciennes
{{slides 13-17}}

### Additionner et soustraire (slides 13 et 14)

Si $f$ et $g$ sont définies sur le même ensemble, on peut les combiner point par point : $(f+g)(x)=f(x)+g(x)$ et $(f-g)(x)=f(x)-g(x)$.

La slide 13 compte des étudiants. $f(t)$ est le nombre de femmes l'année $t$, $m(t)$ le nombre d'hommes. Le total est $m(t)+f(t)$ : sur le graphique, on empile les deux hauteurs. Exemple : avec $m(t)=40\,000$ et $f(t)=44\,000$, le total vaut $84\,000$.

La slide 14 soustrait. Une entreprise produit $Q$ unités. La **recette** $R(Q)$ est ce qu'elle encaisse : $R(Q)=P\cdot Q$ si chaque unité se vend au prix $P$. Le **coût** $C(Q)$ est ce qu'elle dépense. Le **profit** est noté $\pi(Q)$ (la lettre pi sert ici de nom de fonction, pas du nombre 3,14).

:::formule Le profit
$$\pi(Q)=R(Q)-C(Q)$$
$R$ est la recette, $C$ le coût, $Q$ la quantité. Le profit est nul là où les courbes de $R$ et de $C$ se croisent, positif là où $R$ est au-dessus de $C$.
:::

:::exemple Lire la figure avec des chiffres
Prix $P=10$, donc $R(Q)=10Q$. Coût : $C(Q)=0{,}5Q^2+2Q+14$.

$\pi(Q)=10Q-(0{,}5Q^2+2Q+14)=-0{,}5Q^2+8Q-14=-0{,}5(Q-2)(Q-14)$.

Les zéros viennent de $Q^2-16Q+28=0$ (on a multiplié par $-2$) : discriminant $256-112=144$, donc $Q=\frac{16\pm 12}{2}$, soit 2 ou 14. La parabole est tournée vers le bas : le profit est positif entre les deux.

Une parabole est symétrique, donc son sommet est à mi-chemin des zéros : $Q^*=\frac{2+14}{2}=8$ et $\pi(8)=-32+64-14=18$. C'est là que l'écart vertical entre $R$ et $C$ est le plus grand.
:::

```graph
{
  "x": [0, 16], "y": [-25, 180], "xlabel": "Q", "ylabel": "euros",
  "courbes": [
    {"f": "10*x", "label": "R(Q)", "couleur": "violet"},
    {"f": "0.5*x^2+2*x+14", "label": "C(Q)", "couleur": "bleu"},
    {"f": "-0.5*x^2+8*x-14", "label": "π(Q)", "couleur": "rose"}
  ],
  "points": [{"x": 2, "y": 0}, {"x": 14, "y": 0}, {"x": 8, "y": 18, "label": "Q* = 8"}],
  "segments": [{"de": [8, 18], "a": [8, 80], "pointille": true, "couleur": "gris"}],
  "legende": "Le profit s'annule exactement sous les croisements de R et C."
}
```

:::piege Les parenthèses du coût
$\pi=R-C$ retire **tout** le coût. Écris $10Q-(0{,}5Q^2+2Q+14)$ avec les parenthèses, sinon tu te trompes sur le signe de $2Q$ et de $14$.
:::

### Produit et quotient (slide 15)

Le **produit** est $F(x)=f(x)\,g(x)$. Le **quotient** est $F(x)=f(x)/g(x)$, défini seulement là où $g(x)\ne 0$ (on ne divise pas par zéro).

Exemple : $f(x)=x+1$ et $g(x)=x-3$. Le produit vaut $(x+1)(x-3)$, défini partout. Le quotient $\frac{x+1}{x-3}$ n'est pas défini en $x=3$. En $x=5$, le produit vaut 12 et le quotient 3.

:::eco Produit et quotient en économie
La recette est un produit : prix fois quantité. Le **coût moyen** (coût par unité) est un quotient : $CM(Q)=C(Q)/Q$, pour $Q>0$. Avec $C(Q)=0{,}5Q^2+2Q+14$, on a $CM(2)=\frac{20}{2}=10$, égal au prix : on retrouve un seuil de rentabilité.
:::

### Les fonctions composées (slide 15 et notes de la slide 16)

Parfois une quantité dépend d'une autre, qui dépend d'une troisième. Si $y=f(u)$ et $u=g(x)$, alors $y=f(g(x))$. On enchaîne deux machines : $x$ entre dans $g$, le résultat entre dans $f$.

:::def Fonction composée
$(f\circ g)(x)=f(g(x))$. Le symbole $\circ$ se lit « rond ». On applique **d'abord $g$** (la fonction intérieure), **ensuite $f$** (la fonction extérieure).
:::

:::exemple L'exemple de tes notes
$g(x)=2-x^2$ et $f(u)=u^3$.

- $f(g(x))=(2-x^2)^3$.
- $g(f(x))=2-(x^3)^2=2-x^6$.

En $x=1$ : $f(g(1))=1^3=1$ et $g(f(1))=2-1=1$. En $x=2$ : $f(g(2))=(-2)^3=-8$ mais $g(f(2))=2-64=-62$.
:::

Tes notes écrivent « $f(x)=u^3$ » : écris plutôt $f(u)=u^3$, la variable doit être la même des deux côtés.

:::piege f∘g n'est pas g∘f
En général, $f(g(x))\ne g(f(x))$. Une égalité en un point (ici $x=1$) ne prouve rien : les fonctions sont différentes dès qu'elles diffèrent en un seul point. Et $f\circ g$ n'est pas non plus le produit $f\cdot g$.
:::

:::methode Domaine d'une composée
1. $x$ doit être dans le domaine de $g$.
2. Le résultat $g(x)$ doit être dans le domaine de $f$.

Exemple : $f(u)=\sqrt{u}$, $g(x)=x-3$. Pour $f(g(x))=\sqrt{x-3}$, il faut $x\ge 3$. Pour $g(f(x))=\sqrt{x}-3$, il faut $x\ge 0$.
:::

### La symétrie (slides 16 et 17)

Dans toutes les définitions qui suivent, l'égalité doit être vraie pour **tout** $x$ permis, et le domaine doit être lui-même symétrique.

:::def Fonction paire, fonction impaire
$f$ est **paire** si $f(-x)=f(x)$ : son graphique est symétrique par rapport à l'axe des $y$. $f$ est **impaire** si $f(-x)=-f(x)$ : son graphique est symétrique par rapport à l'origine $(0, 0)$.
:::

Pourquoi ? Paire : en $-x$ et en $x$, on a la même hauteur, comme dans un miroir vertical. Impaire : le point $(x, y)$ a pour partenaire $(-x, -y)$, c'est un demi-tour autour de l'origine.

Exemples : $x^2$ et $|x|$ sont paires. $x^3$ et $1/x$ sont impaires. $x^2+x$ n'est ni l'un ni l'autre : en $1$ elle vaut 2, en $-1$ elle vaut 0.

```graph
{
  "x": [-3, 3], "y": [-4, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "3-x^2", "label": "paire : 3 − x²", "couleur": "bleu"},
    {"f": "x^3/4", "label": "impaire : x³/4", "couleur": "rose"}
  ],
  "points": [{"x": 2, "y": -1}, {"x": -2, "y": -1}, {"x": 2, "y": 2}, {"x": -2, "y": -2}],
  "legende": "Paire : miroir gauche-droite. Impaire : demi-tour autour de l'origine."
}
```

:::formule Symétrie par rapport à la droite x = a
Le graphique de $f$ est symétrique par rapport à la droite verticale $x=a$ si, pour tout $x$ :
$$f(a+x)=f(a-x)$$
À la même distance $x$ à droite et à gauche de $a$, on a la même hauteur. Pour $a=0$, on retrouve les fonctions paires.
:::

Exemple : $f(x)=x^2-6x+11=(x-3)^2+2$. On a $f(3+x)=x^2+2=f(3-x)$. La parabole est symétrique par rapport à $x=3$. Contrôle : $f(2)=3$ et $f(4)=3$.

En général, la parabole $ax^2+bx+c$ a pour axe $x=-\frac{b}{2a}$.

## 5.3 Les fonctions réciproques
{{slides 18-24}}

### L'idée : lire la relation dans l'autre sens (slide 18)

La demande $D$ dépend du prix $P$ : $D=f(P)=\frac{30}{P^{1/3}}$. L'exposant $1/3$ désigne la racine cubique. Le producteur se pose la question inverse : quel prix fixer pour vendre la quantité $D$ ?

:::exemple De D = 30/P^(1/3) à P = 27000/D³
1. Équation de départ : $D=\dfrac{30}{P^{1/3}}$, avec $P>0$.
2. On multiplie par $P^{1/3}$ : $D\cdot P^{1/3}=30$.
3. On divise par $D$ (qui est positif) : $P^{1/3}=\dfrac{30}{D}$.
4. On élève au cube : $P=\dfrac{30^3}{D^3}=\dfrac{27000}{D^3}$.

Contrôle : pour $P=8$, $D=30/2=15$. Et $27000/15^3=27000/3375=8$.
:::

$f(P)=30P^{-1/3}$ et $g(D)=27000D^{-3}$ décrivent la même relation, dans les deux sens. On dit que $g$ est la **réciproque** de $f$, et $f$ la réciproque de $g$.

Tes notes tapées résument bien : réciproque, on échange le rôle des $x$ et des $y$. Autre exemple noté : une fonction de production donne la production $Y$ à partir du nombre $x$ de travailleurs ; la réciproque dit combien de travailleurs il faut pour produire $Y$.

:::eco Fonction de demande inverse
En économie, on trace souvent le prix en ordonnée et la quantité en abscisse. La courbe de demande que tu vois en microéconomie est donc le graphique de la **demande inverse** $P=g(D)$.
:::

### Fonction injective (slides 19 et 20)

On ne peut revenir en arrière que si chaque résultat vient d'un seul point de départ. $D_f$ désigne le domaine de $f$, $Im_f$ son ensemble image (les valeurs atteintes).

:::def Fonction injective
$f$ est **injective** si chaque $y$ de $Im_f$ est atteint par un seul $x$ de $D_f$. De manière équivalente : si $x_1\ne x_2$, alors $f(x_1)\ne f(x_2)$.
:::

:::intuition Le test de la droite horizontale
Trace des droites horizontales. Si **aucune** ne coupe le graphique plus d'une fois, la fonction est injective. Si une seule le coupe deux fois, elle ne l'est pas.
:::

Sur la figure de gauche (slide 20), $f$ monte toujours : elle est injective. Une fonction strictement croissante ou strictement décroissante est toujours injective. À droite, $g$ monte puis descend : la hauteur $y_1$ est atteinte en $x_1$ et en $x_2$. Si on te donne $y_1$, tu ne sais pas d'où tu viens : pas de réciproque.

```graph
{
  "x": [-3, 3], "y": [-1, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "x^2", "label": "x²", "couleur": "bleu"}],
  "segments": [{"de": [-3, 4], "a": [3, 4], "pointille": true, "couleur": "rose"}],
  "points": [{"x": -2, "y": 4, "label": "x₁ = −2"}, {"x": 2, "y": 4, "label": "x₂ = 2"}],
  "legende": "La droite y = 4 coupe deux fois : x² n'est pas injective sur tous les réels."
}
```

:::methode Prouver qu'une fonction est injective, ou non
- **Non injective** : un contre-exemple suffit, deux $x$ différents qui ont la même image.
- **Injective** : suppose $f(x_1)=f(x_2)$ et montre que $x_1=x_2$. Pour $f(x)=4x-3$ : $4x_1-3=4x_2-3$ donne $x_1=x_2$. Ou montre que $f$ est strictement croissante (ou décroissante) sur tout son domaine.
:::

Restreindre le domaine peut régler le problème : $x^2$ sur $[0, \infty[$ est injective, et sa réciproque est $\sqrt{x}$.

:::erratum « Deux y pour un x = pas injective » (note tapée)
C'est l'inverse. Une fonction n'est pas injective quand **deux $x$ différents donnent le même $y$**. Deux $y$ pour un même $x$, ce n'est même pas une fonction : à chaque $x$, une fonction associe une seule valeur. Retiens : droite verticale pour tester « est-ce une fonction ? », droite horizontale pour tester « est-elle injective ? ».
:::

### La définition de la réciproque (slide 21)

:::def Fonction réciproque
Si $f$ est injective (et seulement dans ce cas), elle admet une réciproque $g$, de domaine $Im_f$ et d'ensemble image $D_f$, définie par :
$$g(y)=x \iff y=f(x)\qquad (x\in D_f,\ y\in Im_f)$$
Le symbole $\iff$ veut dire « si et seulement si ».
:::

:::erratum « L'unique nombre x dans Im_f »
La slide 21 dit que $g(y)$ est l'unique nombre $x$ dans $Im_f$ tel que $f(x)=y$. Il faut lire **dans $D_f$**. On cherche un point de départ $x$, donc dans le domaine de $f$ ; c'est $y$ qui est dans $Im_f$. La formule en dessous, sur la même slide, est correcte.
:::

Retiens l'échange : **domaine de la réciproque = image de $f$**, et **image de la réciproque = domaine de $f$**.

### Les remarques (slide 22)

On note souvent $f^{-1}$ la réciproque. Elle défait ce que $f$ a fait.

:::formule Les deux identités de la réciproque
$$f^{-1}(f(x))=x \ \text{ pour tout } x\in D_f \qquad f(f^{-1}(y))=y \ \text{ pour tout } y\in Im_f$$
Domaine de $f^{-1}$ = image de $f$ ; image de $f^{-1}$ = domaine de $f$.
:::

:::piege f⁻¹ n'est pas 1/f
Ici, $-1$ n'est pas un exposant. Pour $f(x)=4x-3$, on a $f^{-1}(x)=\frac{x+3}{4}$, alors que $\frac{1}{f(x)}=\frac{1}{4x-3}$. En $x=5$ : la première vaut 2, la seconde $\frac{1}{17}$.
:::

:::methode Trouver la réciproque en 3 étapes
1. Écris $y=f(x)$ et vérifie que $f$ est injective.
2. Isole $x$ en fonction de $y$ : tu obtiens $x=g(y)$.
3. Renomme la variable $x$ si tu veux écrire $g(x)$, et donne le domaine (l'image de $f$).
:::

:::exemple f(x) = 4x − 3
$y=4x-3$, donc $y+3=4x$ et $x=\frac{y+3}{4}$. Ainsi $g(x)=\frac{x+3}{4}$.

Vérification : $g(f(x))=\frac{(4x-3)+3}{4}=x$ et $f(g(x))=4\cdot\frac{x+3}{4}-3=x$. On défait dans l'ordre inverse : $f$ multiplie par 4 puis retire 3 ; $g$ ajoute 3 puis divise par 4.
:::

:::exemple Quand le domaine compte : f(x) = √(x−2) + 1
1. Domaine : $x\ge 2$. Image : $[1, \infty[$, car la racine prend toutes les valeurs de $[0, \infty[$. $f$ est strictement croissante, donc injective.
2. $\sqrt{x-2}=y-1$, puis $x-2=(y-1)^2$, donc $x=(y-1)^2+2$.
3. $f^{-1}(x)=(x-1)^2+2$, **pour $x\ge 1$ seulement**.

Contrôle : $f(6)=3$ et $f^{-1}(3)=6$. Hors du domaine, la formule ment : en $x=0$ elle donne 3, alors que $f(3)=2$.
:::

### La symétrie par rapport à y = x (slide 23)

:::formule Graphiques de deux réciproques
Les graphiques de $y=f(x)$ et $y=f^{-1}(x)$ sont symétriques par rapport à la droite $y=x$. Si $(a, b)$ est sur le graphique de $f$, alors $(b, a)$ est sur celui de $f^{-1}$.
:::

Pourquoi ? $f(a)=b$ veut dire $f^{-1}(b)=a$. Et échanger les deux coordonnées d'un point, c'est le refléter par rapport à la diagonale $y=x$.

```graph
{
  "x": [-4, 8], "y": [-4, 8], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "4*x-3", "label": "f(x) = 4x − 3", "couleur": "bleu"},
    {"f": "(x+3)/4", "label": "g(x) = (x+3)/4", "couleur": "rose"},
    {"f": "x", "label": "y = x", "couleur": "gris", "pointille": true}
  ],
  "points": [{"x": 2, "y": 5, "label": "(2, 5)"}, {"x": 5, "y": 2, "label": "(5, 2)"}, {"x": 1, "y": 1}],
  "legende": "Chaque point de f a son miroir sur g, de l'autre côté de y = x."
}
```

La deuxième figure prend $g(x)=x^5-1$. Sa réciproque : $y=x^5-1$ donne $x^5=y+1$, donc $f(x)=(x+1)^{1/5}$, la racine cinquième. Elle existe aussi pour les nombres négatifs, car 5 est impair.

```graph
{
  "x": [-3, 4], "y": [-3, 4], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "x^5-1", "label": "g(x) = x⁵ − 1", "couleur": "bleu"},
    {"f": "abs(x+1)^0.2", "label": "f(x) = (x+1)^(1/5)", "couleur": "rose", "de": -1},
    {"f": "-(abs(x+1)^0.2)", "couleur": "rose", "a": -1},
    {"f": "x", "label": "y = x", "couleur": "gris", "pointille": true}
  ],
  "points": [{"x": 1, "y": 0}, {"x": 0, "y": 1}],
  "legende": "Le point (1, 0) de g correspond au point (0, 1) de f."
}
```

### Même graphique, exponentielle et logarithme (slide 24)

$y=f(x)$ et $x=g(y)$ ont **le même** graphique : c'est la même relation entre les mêmes nombres. La symétrie par rapport à $y=x$ apparaît seulement quand on renomme les variables pour tracer $y=g(x)$.

L'exemple le plus utile : $e^x$ (l'exponentielle, avec $e\approx 2{,}718$) et $\ln x$ (le logarithme népérien). $\ln y$ est l'exposant qu'il faut mettre sur $e$ pour obtenir $y$.

:::formule Exponentielle et logarithme népérien
$$\ln(e^x)=x \ \text{ pour tout réel } x \qquad e^{\ln x}=x \ \text{ pour } x>0$$
$e^x$ a pour domaine tous les réels et pour image $]0, \infty[$. Pour $\ln x$, c'est l'inverse : domaine $]0, \infty[$, image tous les réels.
:::

La slide écrit les deux égalités d'un coup : garde en tête que $e^{\ln x}$ n'a de sens que pour $x>0$.

Exemple : résoudre $e^{2x}=7$. On applique $\ln$ aux deux membres : $2x=\ln 7$, donc $x=\frac{\ln 7}{2}\approx 0{,}973$.

```graph
{
  "x": [-4, 6], "y": [-4, 6], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "exp(x)", "label": "eˣ", "couleur": "bleu"},
    {"f": "ln(x)", "label": "ln x", "couleur": "rose"},
    {"f": "x", "label": "y = x", "couleur": "gris", "pointille": true}
  ],
  "points": [{"x": 0, "y": 1}, {"x": 1, "y": 0}],
  "legende": "eˣ passe par (0, 1), ln x par (1, 0) : points échangés."
}
```

## 5.4 Les représentations graphiques d'équations
{{slides 25-26}}

### Le graphique d'une équation (slide 25)

:::def Graphique d'une équation
C'est l'ensemble de tous les points $(a, b)$ du plan qui vérifient l'équation quand on remplace $x$ par $a$ et $y$ par $b$.
:::

Ce n'est pas forcément le graphique d'une fonction : le cercle a deux $y$ pour un même $x$. Pour le tracer, on cherche des points.

:::methode Trouver des points d'une équation
1. Choisis une valeur simple pour $x$ (ou pour $y$, si c'est plus facile).
2. Résous l'équation pour l'autre lettre.
3. Note le couple, recommence, puis relie les points.
4. Regarde les symétries : elles divisent le travail.
:::

:::exemple x√y = 2
Il faut $y\ge 0$. Comme $x\sqrt{y}=2>0$, on a aussi $x>0$. En isolant : $\sqrt{y}=2/x$, donc $y=4/x^2$. Points : $(1, 4)$, $(2, 1)$, $(4, \frac14)$.
:::

```graph
{
  "x": [0, 7], "y": [0, 7], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "4/x^2", "label": "x√y = 2", "couleur": "bleu", "de": 0.75}],
  "points": [{"x": 1, "y": 4}, {"x": 2, "y": 1}, {"x": 4, "y": 0.25}],
  "legende": "Seulement des x positifs ; la courbe descend vers l'axe sans le toucher."
}
```

:::exemple x² + y² = 16
$x=0$ donne $y=\pm 4$. $y=0$ donne $x=\pm 4$. $x=2$ donne $y^2=12$, donc $y=\pm\sqrt{12}\approx\pm 3{,}46$. C'est le cercle de centre $(0, 0)$ et de rayon 4. Les deux moitiés sont $y=\sqrt{16-x^2}$ et $y=-\sqrt{16-x^2}$.
:::

```graph
{
  "orthonorme": true,
  "x": [-5, 5], "y": [-5, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "sqrt(16-x^2)", "label": "moitié haute", "couleur": "bleu", "de": -4, "a": 4},
    {"f": "-sqrt(16-x^2)", "label": "moitié basse", "couleur": "rose", "de": -4, "a": 4}
  ],
  "points": [{"x": 4, "y": 0}, {"x": -4, "y": 0}, {"x": 0, "y": 4}, {"x": 0, "y": -4}],
  "legende": "Un cercle, formé de deux fonctions."
}
```

:::exemple y³ + 3x²y = 13
Isoler $y$ est difficile. Il vaut mieux choisir $y$ puis chercher $x$.

- $y=1$ : $1+3x^2=13$, $x^2=4$, donc $x=\pm 2$. Points $(2, 1)$ et $(-2, 1)$.
- $x=0$ : $y^3=13$, $y=\sqrt[3]{13}\approx 2{,}35$.
- $x=\pm 1$ : $y^3+3y=13$, on trouve par essais $y\approx 1{,}93$.
- $x=\pm 4$ : $y^3+48y=13$, $y\approx 0{,}27$.

La courbe est symétrique par rapport à l'axe des $y$, car $x$ n'apparaît qu'au carré. Et $y>0$ toujours : $y(y^2+3x^2)=13>0$ et la parenthèse est positive.
:::

```graph
{
  "x": [-4.5, 4.5], "y": [0, 3.5], "xlabel": "x", "ylabel": "y",
  "courbes": [{"f": "cbrt(6.5+sqrt(42.25+x^6))-x^2/cbrt(6.5+sqrt(42.25+x^6))", "label": "y³ + 3x²y = 13", "couleur": "violet"}],
  "points": [{"x": -2, "y": 1}, {"x": 2, "y": 1}, {"x": 0, "y": 2.351}],
  "legende": "Une cloche symétrique, toujours au-dessus de l'axe des x."
}
```

### Les fonctions définies par morceaux (slide 26)

La formule dépend de l'intervalle où se trouve $x$ :

$$f(x)=\begin{cases}-x & \text{si } x\le 0\\ x^2 & \text{si } 0<x\le 1\\ 1{,}5 & \text{si } x>1\end{cases}$$

C'est **une seule** fonction : pour chaque $x$, une seule ligne s'applique. Exemples : $f(-2)=2$, $f(0)=0$, $f(0{,}5)=0{,}25$, $f(1)=1$, $f(3)=1{,}5$.

```graph
{
  "x": [-2, 3], "y": [-0.5, 2.5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "-x", "label": "−x", "couleur": "bleu", "a": 0},
    {"f": "x^2", "label": "x²", "couleur": "rose", "de": 0, "a": 1},
    {"f": "1.5", "label": "1,5", "couleur": "vert", "de": 1}
  ],
  "points": [{"x": 1, "y": 1}, {"x": 1, "y": 1.5, "ouvert": true}],
  "legende": "En x = 1, la courbe saute : point plein en bas, point creux en haut."
}
```

Un point **plein** appartient au graphique, un point **creux** non. La slide dessine une pointe de flèche en $(1\,;\,1{,}5)$ au lieu du point creux : même sens. En $x=1$, la condition $x\le 1$ donne la valeur 1. En $x=0$, les deux premiers morceaux se rejoignent : pas de saut. Cette fonction n'est pas injective : $f(-1)=1=f(1)$.

:::eco Les barèmes
L'impôt par tranches, un tarif d'électricité ou des frais de port sont des fonctions par morceaux. Exemple : livraison à 5 euros sous 50 euros d'achat, gratuite à partir de 50.
:::

## 5.5 La distance dans le plan
{{slides 27-29}}

### La distance entre deux points (slide 27)

Entre $(x_1, y_1)$ et $(x_2, y_2)$, trace un triangle rectangle : un côté horizontal de longueur $|x_2-x_1|$, un côté vertical de longueur $|y_2-y_1|$. La distance $d$ est l'hypoténuse. Pythagore : $d^2$ est la somme des carrés des deux côtés.

:::formule Distance entre deux points
$$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$$
$(x_1, y_1)$ et $(x_2, y_2)$ sont les coordonnées des deux points.
:::

:::exemple La figure de la slide
$P_1=(-4, 3)$ et $P_2=(5, -1)$. Écart horizontal : $5-(-4)=9$. Écart vertical : $-1-3=-4$.

$d=\sqrt{9^2+(-4)^2}=\sqrt{97}\approx 9{,}85$.
:::

```graph
{
  "x": [-5, 6], "y": [-3, 4], "xlabel": "x", "ylabel": "y",
  "segments": [
    {"de": [-4, 3], "a": [5, -1], "couleur": "bleu"},
    {"de": [-4, 3], "a": [-4, -1], "pointille": true, "couleur": "gris"},
    {"de": [-4, -1], "a": [5, -1], "pointille": true, "couleur": "gris"}
  ],
  "points": [{"x": -4, "y": 3, "label": "P₁"}, {"x": 5, "y": -1, "label": "P₂"}],
  "textes": [{"x": 0.5, "y": -1.6, "t": "9"}, {"x": -4.5, "y": 1, "t": "4"}],
  "legende": "La distance est l'hypoténuse du triangle de côtés 9 et 4."
}
```

:::piege La racine d'une somme
$\sqrt{9^2+4^2}$ ne vaut pas $9+4=13$. Additionne d'abord les carrés, puis prends la racine. Attention aussi aux signes : $5-(-4)$ vaut 9, pas 1.
:::

### Le cercle (slides 28 et 29)

Le cercle de centre $(a, b)$ et de rayon $r$ contient tous les points situés à la distance $r$ du centre. La formule de la distance donne $r=\sqrt{(x-a)^2+(y-b)^2}$. On élève au carré pour supprimer la racine.

:::formule Équation du cercle
$$(x-a)^2+(y-b)^2=r^2$$
Centre $(a, b)$, rayon $r>0$.
:::

Sur la figure de droite : centre $(-4, 1)$, rayon 3, donc $(x+4)^2+(y-1)^2=9$. Contrôle : le point $(-1, 1)$ donne $9+0=9$.

```graph
{
  "orthonorme": true,
  "x": [-8, 2], "y": [-3, 5], "xlabel": "x", "ylabel": "y",
  "courbes": [
    {"f": "1+sqrt(9-(x+4)^2)", "couleur": "bleu", "de": -7, "a": -1},
    {"f": "1-sqrt(9-(x+4)^2)", "couleur": "rose", "de": -7, "a": -1}
  ],
  "points": [{"x": -4, "y": 1, "label": "(−4, 1)"}, {"x": -1, "y": 1}],
  "segments": [{"de": [-4, 1], "a": [-1, 1], "couleur": "gris"}],
  "textes": [{"x": -2.5, "y": 1.4, "t": "r = 3"}],
  "legende": "Cercle (x+4)² + (y−1)² = 9."
}
```

:::piege Les signes et le carré du rayon
Dans $(x+4)^2+(y-1)^2=9$, le centre est $(-4, 1)$ et non $(4, -1)$. Le rayon est $\sqrt{9}=3$, pas 9.
:::

Souvent l'équation est donnée développée. Pour retrouver le centre et le rayon, on **complète le carré** : on utilise $x^2+px=\left(x+\frac p2\right)^2-\left(\frac p2\right)^2$, où $p$ est le coefficient de $x$.

:::methode Compléter le carré
1. Regroupe les termes en $x$, puis les termes en $y$.
2. Pour chaque groupe, prends la moitié du coefficient, forme le carré et retire ce que tu as ajouté.
3. Passe les constantes à droite.
4. Lis le centre et $r^2$. Si le membre de droite est négatif, il n'y a aucun point ; s'il est nul, il y a un seul point.
:::

:::exemple x² + y² + 8x − 2y + 8 = 0
- $x^2+8x=(x+4)^2-16$.
- $y^2-2y=(y-1)^2-1$.

L'équation devient $(x+4)^2-16+(y-1)^2-1+8=0$, soit $(x+4)^2+(y-1)^2=9$. Centre $(-4, 1)$, rayon 3 : c'est le cercle de la figure.
:::

## À retenir

- $f(x)+c$ déplace verticalement ; $f(x+c)$ déplace horizontalement, vers la **gauche** si $c>0$.
- $cf(x)$ étire si $c>1$, comprime si $0<c<1$ ; $-f(x)$ et $f(-x)$ sont des miroirs.
- Profit $=$ recette $-$ coût ; un quotient n'est défini que si le dénominateur est non nul.
- $f(g(x))$ : d'abord $g$, puis $f$. En général $f\circ g\ne g\circ f$.
- Paire : $f(-x)=f(x)$. Impaire : $f(-x)=-f(x)$. Axe $x=a$ : $f(a+x)=f(a-x)$.
- Une réciproque existe seulement si $f$ est injective (test de la droite horizontale).
- Domaine et image s'échangent ; les graphiques sont symétriques par rapport à $y=x$.
- $\ln$ et l'exponentielle sont réciproques.
- Cercle : $(x-a)^2+(y-b)^2=r^2$.

**Tu dois savoir faire** :

- tracer une courbe transformée à partir d'une courbe de base ;
- comparer une déduction et un remboursement d'impôt ;
- calculer une composée et son domaine ;
- tester la parité et l'injectivité ;
- trouver une réciproque en 3 étapes ;
- chercher des points d'une équation et tracer une fonction par morceaux ;
- calculer une distance et retrouver centre et rayon d'un cercle.
