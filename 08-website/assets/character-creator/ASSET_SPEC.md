# Créateur de personnage 2D — spécification des assets

## Objectif
Créer un personnage statique de visual novel sous forme de paper doll : des illustrations PNG transparentes superposées sur un canevas commun. Aucun SVG ne doit alimenter le modèle du personnage.

## Format commun
- PNG avec transparence réelle (pas de damier dessiné dans l'image).
- Toutes les couches ont exactement les mêmes dimensions et le même point d'ancrage.
- Le personnage est cadré en buste jusqu'à la taille.
- Vue de face, épaules détendues, expression neutre.
- Direction artistique : illustration de visual novel / manhwa historique, contours propres, ombrage en aplats et dégradés subtils.
- Ne pas modifier arbitrairement la carnation de référence.

## Ordre des couches — arrière vers avant
1. `hair_back` : masse arrière des cheveux, séparée du corps.
2. `body_base` : peau, cou, épaules, buste et bras visibles.
3. `clothing_back` : éléments de vêtement qui passent derrière le cou ou les épaules, si nécessaire.
4. `face_base` : visage et oreilles, sans iris colorés ni cheveux.
5. `eyes_white` : blancs des yeux et contours.
6. `iris` : iris et pupilles, mêmes dimensions et position pour chaque variante.
7. `eyebrows` : sourcils.
8. `nose_mouth` : nez et bouche si ces éléments doivent varier indépendamment.
9. `clothing_front` : partie avant du haut.
10. `hair_front` : mèches et frange au premier plan.
11. `accessories` : accessoires facultatifs, désactivés par défaut.

## Variantes prévues
- Peau : 12 teintes. La recoloration doit préserver les ombres, les lumières et les contours.
- Yeux : 15 variantes, avec possibilité d'hétérochromie.
- Cheveux : 16 couleurs.
- Texture : lisse, ondulée, bouclée.
- Longueur : courte, mi-longue, longue.
- Coiffures : variantes dessinées séparément, et non obtenues par simple étirement d'une même image.

## Règles de validation
- Aucun détourage automatique considéré comme final sans inspection visuelle.
- Pas de recoloration globale qui aplatit les volumes.
- Pas de couches décalées, de halos opaques ou de fonds artificiels.
- Vérifier chaque combinaison sur fond clair et fond sombre.
- Les couches de cheveux avant et arrière doivent être cohérentes avec chaque coiffure.
- Ne pas intégrer les assets au jeu tant que le montage de référence n'est pas validé.

## Première livraison attendue
Un seul personnage de référence, une seule tenue, une seule coiffure, une seule couleur d'yeux et une seule carnation. Le montage doit être propre avant de produire les variantes.
