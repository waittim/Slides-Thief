## Faut-il payer ou se connecter ? Y a-t-il un filigrane ? {#is-there-a-fee-sign-in-or-watermark}

L’éditeur est gratuit et accessible sans compte. Aucun filigrane n’est ajouté aux PDF ou JPEG.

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

## Pourquoi le texte paraît-il étiré ? {#why-does-the-text-look-stretched}

Si un cercle devient ovale, vérifiez les proportions de la diapositive projetée. Essayez 16:9, 4:3 ou 16:10 sans déplacer les coins. Le format de papier du PDF ne change que la mise en page.

## Peut-on mélanger photos en portrait et en paysage ? {#can-i-mix-portrait-and-landscape-photos}

L’orientation du téléphone peut varier si les originaux ont les mêmes proportions. Les mêmes proportions s’appliquent à tout le lot. Exportez séparément les diapositives larges et les feuilles verticales. Au besoin, réunissez les PDF avec un outil local.

## Comment rectifier une mauvaise détection ? {#can-i-fix-an-incorrect-detection}

Déplacez les quatre points dans le navigateur. Avec la CLI, ouvrez `manual_review.html`, ajustez les coins, exportez le fichier JSON et [relancez la commande](/docs/examples/) avec `--manual`.

Dans l’éditeur web, si un coin manque, placez les trois autres et cliquez sur le bouton ✨ à côté des coordonnées du coin manquant. Vérifiez les deux bords adjacents dans [l’exemple à quatre coins](/perspective-correction/).

## Pourquoi mon téléphone ralentit-il ? {#why-does-my-phone-slow-down}

Les photos décodées occupent plus de mémoire que les fichiers compressés. Fermez les onglets inutiles, essayez quelques photos et utilisez un appareil avec plus de mémoire pour les gros lots. Réduire la largeur de sortie facilite l’export. Voir le [guide HEIC](/heic-to-pdf/).

## Puis-je rechercher ou copier le texte du PDF ? {#can-i-search-or-copy-text-in-the-pdf}

Le PDF contient des images. Pour sélectionner du texte, lancez une reconnaissance de caractères (OCR) séparée, puis vérifiez les formules et les petits caractères.

## Puis-je reprendre après avoir fermé l’onglet ? {#can-i-resume-after-closing-the-tab}

Le rechargement ne restaure ni les photos ni les retouches. Téléchargez d’abord le PDF. Exportez les coordonnées des coins au format JSON, conservez les originaux et leurs noms, puis importez les photos avant le JSON à la reprise. Notez à part l’ordre et les proportions.

## Quels formats de page puis-je choisir ? {#which-output-ratios-are-available}

Dans le navigateur, conservez les proportions de l’original, y compris 16:10 et les valeurs personnalisées, choisissez les dimensions réelles A4, A3 ou Lettre dans les deux orientations ou précisez les dimensions en pixels. Le remplissage automatique reprend une couleur de la diapositive ou utilise le blanc à défaut. La CLI accepte aussi le format A5 et les valeurs numériques. Les formats de papier y définissent uniquement les proportions.

## Dans quel ordre indiquer les coins ? {#what-is-the-corner-order}

En haut à gauche, en haut à droite, en bas à droite puis en bas à gauche.

## Quelles langues sont disponibles ? {#which-languages-does-the-web-app-support}

Chinois simplifié et traditionnel, anglais, espagnol, français, allemand, japonais, coréen et portugais du Brésil.

## Que fait `--enhancement` après le redressement ? {#what-does-enhancement-do}

- `original` — Conserve l’image redressée sans traitement supplémentaire
- `clean` — Améliore légèrement la netteté et le contraste
- `high-contrast` — Renforce le contraste des photos peu éclairées
- `bw` — Crée une copie en noir et blanc. Équilibre la luminosité locale et atténue les ombres en préservant les traits foncés. L’alias `--grayscale` est obsolète. Les quatre modes sont aussi proposés dans les réglages de l’éditeur web.
