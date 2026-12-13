## Lot de diapositives 16:9 {#standard-16-9-deck}

Remplacez le chemin par celui de vos photos. Vous obtiendrez `event-deck.pdf` et les planches de vérification.

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name event-deck.pdf
```

## Relance avec les coins vérifiés {#manual-correction-pass}

Ouvrez `outputs/event-deck/manual_review.html` et ajustez les points. Enregistrez `manual_quads.json` dans ce dossier et choisissez un nouveau dossier de sortie pour comparer les résultats. Voir les [options de la commande](/docs/cli/).

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck-refined \
  --manual outputs/event-deck/manual_quads.json \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400
```
