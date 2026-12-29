# Maths pour l'économie

Site de révision pour le cours de mathématiques de première année (chapitres 1 à 9).

## Lancer le site

Double-clique sur `Lancer.bat`. Il faut [Node.js](https://nodejs.org). Le site s'ouvre sur http://localhost:4173. Laisse la fenêtre noire ouverte pendant que tu étudies.

## Ce qu'il contient

| Partie | Contenu |
|---|---|
| Fiches | 9 chapitres, chaque slide expliquée, 97 graphiques |
| Exercices | 112, de facile à niveau examen, avec indice et vérification du résultat |
| Corrigés | sur une page à part, fermés par défaut |
| QCM | 160 questions, chaque réponse expliquée |
| Flashcards | 238 cartes, revues à 1, 3, 7, 16 puis 35 jours |
| Outils | séance guidée, examen blanc, formulaire imprimable, labo de graphiques, erreurs du cours, recherche |

La progression reste dans le navigateur. La page Réglages permet d'en garder une copie.

## L'IA locale

La page « Poser une question » utilise [Ollama](https://ollama.com), qui tourne sur ton PC. Le premier usage demande de télécharger un modèle : la page affiche sa taille et un bouton. Sans modèle, elle montre les passages du cours qui répondent à la question.

## Les slides

Les images des slides ne sont pas dans ce dépôt, car elles appartiennent à leurs auteurs. Pour les recréer à partir de tes PDF (Python et `pip install pymupdf`) :

    python outils/extraire_slides.py "C:\chemin\vers\les\pdf"

Le site marche aussi sans elles.

## Modifier le contenu

Tout est en Markdown dans `contenu/`. Le format est décrit dans [FORMAT.md](FORMAT.md). Après une modification :

    npm test

Cette commande contrôle le format, les formules, les graphiques et refait les calculs des corrigés.

## Licences

`vendor/` contient KaTeX et marked (MIT), Atkinson Hyperlegible Next et Shantell Sans (OFL). Leurs licences sont dans le même dossier.
