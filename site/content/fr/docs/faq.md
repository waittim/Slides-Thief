## Les photos sont-elles envoyées en ligne ? {#are-photos-uploaded}

Non. Le navigateur traite les originaux sur votre appareil. La mesure d’audience dépend de votre région et de votre choix. L’[avis de confidentialité en anglais](/privacy.html) détaille les événements mesurés et la marche à suivre pour désactiver la mesure.

## Quels formats sont acceptés ? {#which-formats-are-supported}

| Format | Navigateur | CLI |
| --- | --- | --- |
| JPEG / JPG | Oui | Oui |
| PNG | Oui | Oui |
| WebP | Oui | Non |
| TIFF | Non | Oui |
| HEIC / HEIF | Oui | Oui |

Le navigateur convertit les photos HEIC et HEIF localement. La [ligne de commande](/docs/cli/) utilise `sips` sous macOS.

## Quels formats de page puis-je choisir ? {#which-output-ratios-are-available}

Dans le navigateur, conservez les proportions de l’original, y compris 16:10 et les valeurs personnalisées, choisissez les dimensions réelles A4, A3 ou Lettre dans les deux orientations ou indiquez des pixels. Le remplissage automatique reprend une couleur de la diapositive ou utilise le blanc à défaut. La CLI accepte aussi A5 et les valeurs numériques. Les noms de papier y fixent uniquement les proportions.

## Comment rectifier une mauvaise détection ? {#can-i-fix-an-incorrect-detection}

Déplacez les quatre points dans le navigateur. Avec la CLI, ouvrez `manual_review.html`, exportez le JSON et [relancez la commande](/docs/examples/) avec `--manual`.

## Dans quel ordre indiquer les coins ? {#what-is-the-corner-order}

En haut à gauche, en haut à droite, en bas à droite puis en bas à gauche.

## Quelles langues sont disponibles ? {#which-languages-does-the-web-app-support}

Chinois simplifié et traditionnel, anglais, espagnol, français, allemand, japonais, coréen et portugais du Brésil.

## Que fait `--enhancement` après le redressement ? {#what-does-enhancement-do}

- `original` — Conserve l’image redressée sans traitement supplémentaire
- `clean` — Améliore légèrement la netteté et le contraste
- `high-contrast` — Renforce le contraste des photos peu éclairées
- `bw` — Crée une copie en noir et blanc. Équilibre la luminosité locale et atténue les ombres en préservant les traits foncés. L’alias `--grayscale` est obsolète. Les quatre modes sont aussi proposés dans les réglages du navigateur.
