## Préparer un petit lot {#prepare-a-small-test-batch}

[Installez l’outil en ligne de commande](/docs/cli/#install). Créez dans le répertoire courant un dossier `photos` contenant trois photos de diapositives 16:9 nommées `001.jpg`, `002.jpg` et `003.jpg`. Ces commandes fonctionnent sous macOS, Linux et Windows. Placez les résultats hors du dossier source.

## Lot de diapositives 16:9 {#standard-16-9-deck}

```bash
slides-thief photos --output-dir outputs/event-deck --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

Ouvrez `outputs/event-deck/event-deck.pdf`. Vous devez obtenir trois pages dans l’ordre des noms de fichiers et trois JPEG de 2400 × 1350 pixels dans `corrected_images/`. Comparez `corrected_contact_sheet.jpg` à `detection_contact_sheet.jpg` pour repérer les titres coupés ou les bords décalés.

## Relancer le traitement après vérification des coins {#manual-correction-pass}

Ouvrez `outputs/event-deck/manual_review.html` en laissant le dossier `manual_review_images/` dans le même répertoire que le fichier HTML. Ajustez les coins, exportez le JSON et déplacez le fichier téléchargé `manual_quads.json` dans `outputs/event-deck/`. Conservez les noms d’origine. Après la commande, comparez les deux versions de `event-deck.pdf` et vérifiez que `method` vaut `manual` pour les pages corrigées dans `slide_lens_report.json`. Voir le [format des coordonnées](/docs/output-schema/#manual-corner-input).

```bash
slides-thief photos --output-dir outputs/event-deck-refined --manual outputs/event-deck/manual_quads.json --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

## Numériser une feuille verticale {#scan-a-portrait-handout}

Placez uniquement des photos de feuilles A4 en portrait dans `handouts`. Vous obtiendrez `outputs/handouts/notes.pdf` aux proportions A4. Pour des traits de crayon fins ou des couleurs, testez `--enhancement original` dans un autre dossier de sortie. Choisissez le papier A4 dans l’éditeur web pour les dimensions physiques d’impression.

```bash
slides-thief handouts --output-dir outputs/handouts --source-ratio A4-portrait --output-ratio A4-portrait --enhancement bw --width 1600 --pdf-name notes.pdf
```
