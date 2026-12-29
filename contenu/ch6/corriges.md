### 6.1
@reponses: a) f'(1) = 13 ; b) g'(4) = 13/16

**a)** On dérive terme par terme (règle de la somme), avec la règle de la puissance. La constante $-7$ disparaît.
$$f'(x) = 12x^3 - 4x + 5$$
Donc $f'(1) = 12 - 4 + 5$, soit **$f'(1) = 13$**.

**b)** On réécrit : $g(x) = 4x^{1/2} + 6x^{-2}$. On applique la règle de la puissance à chaque terme :
$$g'(x) = 2x^{-1/2} - 12x^{-3} = \frac{2}{\sqrt x} - \frac{12}{x^3}$$
En 4 : $g'(4) = 1 - \dfrac{12}{64}$, soit **$g'(4) = 13/16$**.

### 6.2
@reponses: a) f'(2) = 1 ; b) ordonnée à l'origine = -4

**a)** $f(2) = 4 - 6 = -2$. Ensuite $f(2+h) = (2+h)^2 - 3(2+h) = 4 + 4h + h^2 - 6 - 3h = h^2 + h - 2$.

On forme le quotient différentiel :
$$\frac{f(2+h) - f(2)}{h} = \frac{h^2 + h}{h} = h + 1$$
La simplification est permise car $h \neq 0$. Quand $h$ tend vers 0, **$f'(2) = 1$**.

**b)** Tangente : $y - f(2) = f'(2)(x - 2)$, donc $y + 2 = x - 2$, soit **$y = x - 4$**.

### 6.3
@reponses: a) f'(2) = -0.5 ; b) p = 6 ; c) f'(5) = 0

**a)** La dérivée est la pente de la tangente, calculée avec deux de ses points : $\dfrac{3-5}{6-2} = \dfrac{-2}{4}$. Donc **$f'(2) = -1/2$**.

**b)** $y - 5 = -\frac12 (x - 2)$, donc $y = -\frac12 x + 1 + 5$, soit **$y = -\frac12 x + 6$**.

**c)** Une droite horizontale a une pente nulle : **$f'(5) = 0$**.

### 6.4
@reponses: a) = 13/4 ; b) = 10 ; c) = 3/2 ; d) = 3

**a)** Le dénominateur tend vers 4, non nul : on substitue. $\dfrac{18 - 5}{4}$, la limite vaut **$13/4$**.

**b)** La substitution donne $0/0$. On factorise : $\dfrac{(x-5)(x+5)}{x-5} = x+5$ pour $x \neq 5$. La limite vaut **10**.

**c)** Forme $0/0$. On factorise les deux : $\dfrac{(x-1)(x+2)}{(x-1)(x+1)} = \dfrac{x+2}{x+1}$. La limite en 1 vaut **$3/2$**.

**d)** C'est le quotient différentiel de $k(x) = e^{3x}$ en 0, car $k(0) = 1$. La limite est donc $k'(0)$. Par la règle de l'exponentielle composée, $k'(x) = 3e^{3x}$, donc la limite vaut **3**.

### 6.5
@reponses: a) f'(1) = 12 ; b) g'(1) = -1 ; c) k'(1) = 2/3

**a)** Règle du produit, avec les facteurs $2x-1$ (dérivée 2) et $x^2+4$ (dérivée $2x$) :
$$f'(x) = 2(x^2+4) + (2x-1)\cdot 2x = 6x^2 - 2x + 8$$
**$f'(1) = 12$**.

**b)** Règle du quotient :
$$g'(x) = \frac{3(x^2+1) - (3x+2)\cdot 2x}{(x^2+1)^2} = \frac{-3x^2 - 4x + 3}{(x^2+1)^2}$$
En 1 : $\dfrac{-4}{4}$, donc **$g'(1) = -1$**.

**c)** Règle du quotient :
$$k'(x) = \frac{2x(x+2) - (x^2-1)\cdot 1}{(x+2)^2} = \frac{x^2 + 4x + 1}{(x+2)^2}$$
En 1 : $\dfrac{6}{9}$, donc **$k'(1) = 2/3$**.

### 6.6
@reponses: a) f'(1) = 24 ; b) g'(4) = 0.8 ; c) k'(1) = -2 ; d) m'(1) = 1.5

Dans les quatre cas, on dérive l'extérieur puis on multiplie par la dérivée de l'intérieur.

**a)** $f'(x) = 4(2x^3-1)^3 \cdot 6x^2 = 24x^2(2x^3-1)^3$. **$f'(1) = 24$**.

**b)** $g'(x) = \dfrac{1}{2\sqrt{x^2+9}} \cdot 2x = \dfrac{x}{\sqrt{x^2+9}}$. **$g'(4) = 4/5$**.

**c)** $k'(x) = e^{1-x^2} \cdot (-2x)$. En 1, $e^0 = 1$, donc **$k'(1) = -2$**.

**d)** $m'(x) = \dfrac{6x}{3x^2+1}$. **$m'(1) = 3/2$**.

### 6.7
@reponses: b) p = -1 ; b) q = 5 ; c) f(p) = -12 ; c) f(q) = 96

**a)** Règles de la somme et de la puissance : $f'(x) = -3x^2 + 12x + 15$. On met $-3$ en évidence : $-3(x^2 - 4x - 5)$, soit
$$f'(x) = -3(x+1)(x-5)$$

**b)** Les racines sont $-1$ et $5$.

| $x$ | $x < -1$ | $-1$ | $-1 < x < 5$ | $5$ | $x > 5$ |
|---|---|---|---|---|---|
| $f'(x)$ | $-$ | 0 | $+$ | 0 | $-$ |
| $f$ | décroît | $-12$ | croît | 96 | décroît |

$f' \geq 0$ entre les racines, donc **$f$ est croissante sur $[-1, 5]$**.

**c)** $f(-1) = 1 + 6 - 15 - 4$, donc **$f(-1) = -12$**. $f(5) = -125 + 150 + 75 - 4$, donc **$f(5) = 96$**.

### 6.8
@reponses: a) = 20 ; b) = 21.1 ; c) = 40 ; d) en pourcentage, à 0,01 près = 2.86

**a)** $C'(q) = 0{,}3q^2 - 4q + 30$, donc $C'(10) = 30 - 40 + 30$ : **20 euros par unité**.

**b)** $C(10) = 100 - 200 + 300 + 500 = 700$. $C(11) = 133{,}1 - 242 + 330 + 500 = 721{,}1$. La différence vaut **21,1 euros**. Le coût marginal (20) en est une bonne approximation : il mesure la pente au point 10, alors que la différence mesure la hausse moyenne entre 10 et 11.

**c)** $C(20) = 800 - 800 + 600 + 500 = 1100$. Taux moyen : $\dfrac{1100 - 700}{20 - 10}$, soit **40 euros par unité**.

**d)** Taux relatif : $\dfrac{C'(10)}{C(10)} = \dfrac{20}{700} \approx 0{,}02857$, soit **environ $2{,}86\ \%$ par unité**.

### 6.9
@reponses: a) habitants par an = 202.48 ; b) = 0.03 ; c) = -1300.15 ; d) = -0.1625

**a)** Exponentielle composée : $P'(t) = 5000 \cdot 0{,}03\, e^{0{,}03t} = 150\,e^{0{,}03t}$. Donc $P'(10) = 150\,e^{0{,}3}$, **environ 202,48 habitants par an**.

**b)** $\dfrac{P'(t)}{P(t)} = \dfrac{150}{5000}$ : **0,03, soit $3\ \%$ par an**, à tout instant.

**c)** Dérivée de $a^x$ : $V'(t) = 8000 \times 0{,}85^t \ln 0{,}85$. En 0 : $V'(0) = 8000 \ln 0{,}85$, **environ $-1300{,}15$ euros par an**. Le signe négatif indique une perte de valeur.

**d)** $\dfrac{V'(t)}{V(t)} = \ln 0{,}85$ : **environ $-0{,}1625$**. Ce taux continu diffère de $-0{,}15$, qui est la baisse sur une année entière.

### 6.10
@reponses: a) valeur de x = 1 ; c) à partir de x = 2

**a)** Règle du produit, avec $(e^{-x})' = -e^{-x}$ :
$$f'(x) = e^{-x} - x e^{-x} = (1-x)e^{-x}$$
Comme $e^{-x} > 0$, la dérivée s'annule seulement en **$x = 1$**.

**b)** On dérive encore avec la règle du produit :
$$f''(x) = -e^{-x} - (1-x)e^{-x} = (x-2)e^{-x}$$
Donc **$f''(x) = (x-2)e^{-x}$**.

**c)** $f''(x) \geq 0$ exactement quand $x - 2 \geq 0$. La fonction est **convexe à partir de $x = 2$** et concave avant.

### 6.11
@reponses: b) q = 10 ; c) coût moyen = 50 ; c) coût marginal = 50

**a)** $CM(q) = C(q)/q$. La règle du quotient donne
$$CM'(q) = \frac{C'(q)\cdot q - C(q)\cdot 1}{q^2}$$
On divise le numérateur et le dénominateur par $q$ :
$$CM'(q) = \frac{C'(q) - \frac{C(q)}{q}}{q} = \frac{C'(q) - CM(q)}{q}$$

**b)** $CM(q) = 2q + 10 + \dfrac{200}{q}$, donc $CM'(q) = 2 - \dfrac{200}{q^2} = \dfrac{2(q^2 - 100)}{q^2}$. Avec $q > 0$, cette expression est négative si $q < 10$ et positive si $q > 10$. Le coût moyen baisse puis monte : le changement a lieu en **$q = 10$**.

**c)** $CM(10) = 20 + 10 + 20 = 50$ et $C'(q) = 4q + 10$, donc $C'(10) = 50$. **Les deux valent 50 euros.** Tant que l'unité suivante coûte moins que la moyenne, elle fait baisser la moyenne ; quand elle coûte plus, elle la fait monter. Au minimum du coût moyen, coût marginal et coût moyen sont égaux.

### 6.12
@reponses: a) y'(1) = 21 ; b) z'(4), à 0,001 près = 13.545

**a)** On prend le logarithme et on développe :
$$\ln y = 3\ln(x+1) + 2\ln(2x-1) - \tfrac12\ln(x^2+3)$$
On dérive chaque terme avec $(\ln h)' = h'/h$. Le deuxième donne $2 \cdot \frac{2}{2x-1}$, le troisième $\frac12 \cdot \frac{2x}{x^2+3}$ :
$$\frac{y'}{y} = \frac{3}{x+1} + \frac{4}{2x-1} - \frac{x}{x^2+3}$$
En 1 : $\dfrac32 + 4 - \dfrac14 = 5{,}25$. Par ailleurs $y(1) = \dfrac{8 \times 1}{2} = 4$. Donc $y'(1) = 4 \times 5{,}25$, soit **$y'(1) = 21$**.

**b)** $\ln z = \sqrt x \ln x$. On dérive à droite avec la règle du produit :
$$\frac{z'}{z} = \frac{\ln x}{2\sqrt x} + \sqrt x \cdot \frac1x = \frac{\ln x + 2}{2\sqrt x}$$
Donc **$z'(x) = x^{\sqrt x}\,\dfrac{\ln x + 2}{2\sqrt x}$**. En 4 : $z = 4^2 = 16$, et $z'(4) = 16 \cdot \dfrac{\ln 4 + 2}{4} = 4(\ln 4 + 2)$, **environ 13,545**.

### 6.13
@reponses: a) pente = 1 ; b) abscisse, à 0,001 près = 2.718 ; b) valeur maximale, à 0,001 près = 0.368 ; c) abscisse, à 0,001 près = 4.482

**a)** Règle du quotient :
$$f'(x) = \frac{\frac1x \cdot x - \ln x}{x^2} = \frac{1 - \ln x}{x^2}$$
$f(1) = 0$ et $f'(1) = 1$. La tangente est **$y = x - 1$**.

**b)** $x^2 > 0$, donc $f'$ a le signe de $1 - \ln x$. Ce numérateur est positif si $\ln x < 1$, c'est-à-dire $x < e$, et négatif si $x > e$. $f$ monte puis descend : elle est la plus grande en **$x = e \approx 2{,}718$**, où elle vaut **$1/e \approx 0{,}368$**.

**c)** Règle du quotient sur $f'$ :
$$f''(x) = \frac{-\frac1x \cdot x^2 - (1 - \ln x)\cdot 2x}{x^4} = \frac{-3x + 2x\ln x}{x^4} = \frac{2\ln x - 3}{x^3}$$
Avec $x > 0$, le signe est celui de $2\ln x - 3$. Il change quand $\ln x = 1{,}5$. La courbe est concave avant et convexe après **$x = e^{3/2} \approx 4{,}482$**.

### 6.14
@reponses: a) prix = 20 ; b) recette, à 0,01 près = 735.76 ; c) pente, à 0,01 près = 30.33 ; d) euros par mois, à 0,01 près = 60.65

**a)** $R(p) = 100\,p\,e^{-0{,}05p}$. Règle du produit et exponentielle composée :
$$R'(p) = 100e^{-0{,}05p} - 5p\,e^{-0{,}05p} = 100\,e^{-0{,}05p}(1 - 0{,}05p)$$
L'exponentielle est positive. $R'$ est positive avant $p = 20$ et négative après : **la recette cesse d'augmenter à 20 euros**.

**b)** $R(20) = 2000\,e^{-1}$, **environ 735,76 euros**.

**c)** $R(10) = 1000\,e^{-0{,}5} \approx 606{,}53$ et $R'(10) = 50\,e^{-0{,}5} \approx 30{,}33$. La tangente est **$y \approx 606{,}53 + 30{,}33\,(p - 10)$**.

**d)** Fonction composée : $\dfrac{dR}{dt} = R'(p) \cdot p'(t)$. À $t = 0$, $p = 10$ et $p'(t) = 2$. Donc $\dfrac{dR}{dt} = 50e^{-0{,}5} \times 2 = 100\,e^{-0{,}5}$, **environ 60,65 euros par mois**.
