---
name: writing-miniature-basing-tutorials
description: Use when the user asks to create or update the shared basing or miniature-base tutorial for a figurine project in this wiki.
---

# Writing Miniature Basing Tutorials

Créer le tutoriel de soclage commun à toutes les figurines d'un projet. Traiter `src/content/docs/figurines/painting-set.md` comme l'unique source d'inventaire.

## Un seul socle par projet

Le tutoriel se trouve toujours dans `src/content/docs/figurines/<projet>/socle-<projet>.md`.

- Si ce fichier existe, le mettre à jour.
- S'il n'existe pas, le créer.
- Ne jamais créer une variante par figurine ni un second fichier de socle dans le projet.
- Décrire un seul schéma de soclage commun, pas plusieurs alternatives.

## Workflow

1. Se placer à la racine qui contient `src/content/docs/figurines/painting-set.md`. Arrêter si ce fichier manque.
2. Obtenir le nom du projet et employer des minuscules ASCII avec des tirets pour son dossier.
3. Lire `socle-<projet>.md` s'il existe ainsi que les tutoriels de figurines du projet. Conserver le schéma existant sauf demande explicite de refonte.
4. Lire le painting set au moment de la demande et relever les références et noms exacts des produits disponibles.
5. Définir un socle cohérent avec l'ambiance et les couleurs du projet. Demander les informations manquantes si le terrain ou les matériaux souhaités ne peuvent pas être déduits.
6. Pour la partie soclage, créer ou mettre à jour uniquement `src/content/docs/figurines/<projet>/socle-<projet>.md`.
7. Relire la page, corriger les erreurs, puis lancer le build.

## Produits et mélanges

- Utiliser exclusivement les peintures, encres, washes, pigments, médiums, vernis et produits de soclage présents dans le painting set.
- Autoriser l'eau et les outils usuels; ne pas les traiter comme des produits de l'inventaire.
- Écrire chaque produit, à chaque occurrence, sous la forme `**72.031 Camouflage Green**`.
- Pour chaque mélange, donner les proportions en parts dans la liste des produits placée sous le titre de niveau 3.
- Dire clairement lorsqu'un effet demandé n'est pas réalisable avec l'inventaire disponible.

## Format de la page

Commencer par un frontmatter avec des valeurs non vides :

```markdown
---
title: "Socle du projet"
description: "Résumé du terrain et du résultat recherché."
tags: [leasure, painting, figurines, tuto]
---
```

Ne pas ajouter de titre Markdown de niveau 1. Placer ensuite ce résumé :

```markdown
- **Style recherché :** ...
- **Terrain :** ...
- **Couleurs dominantes :** ...
- **Niveau de difficulté :** ...
- **Temps estimé :** ...
```

Employer des titres de niveau 2 numérotés selon les étapes suivantes et dans cet ordre. Omettre celles qui ne s'appliquent pas, sans renuméroter les suivantes ni ajouter de chapitre vide :

1. Concept et cohérence du projet
2. Préparation
3. Texture du terrain
4. Couche de base
5. Ombrage
6. Éclaircissements
7. Détails naturels
8. Pigments et intégration
9. Finitions

Pour chaque geste de peinture ou de finition, utiliser un titre de niveau 3, puis la liste des produits employés et enfin les instructions. Préciser la dilution, le séchage, la charge du pinceau, le placement irrégulier des éléments et la correction des erreurs lorsqu'ils influencent le résultat.

La dernière étape couvre la tranche, les corrections, la fixation et le vernis éventuel. Le tutoriel doit expliquer comment intégrer les pieds des figurines au terrain sans répéter leurs recettes de peinture.

## Compatibilité et vérification

- Créer une page `.md`, pas `.mdx`.
- Employer du Markdown standard, sans import, export, composant Astro ni JSX.
- Utiliser des chemins relatifs valides pour les liens et les images.
- Lancer `npm run build` depuis la racine du dépôt et corriger la page jusqu'à réussite.
- Ne créer ni branche ni commit.
