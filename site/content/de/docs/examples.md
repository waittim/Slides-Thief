## Folien im Format 16:9 {#standard-16-9-deck}

Passen Sie den Eingabepfad an. Die Ausgabe enthält `event-deck.pdf` und Kontaktbögen zur Kontrolle.

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name event-deck.pdf
```

## Lauf mit geprüften Eckpunkten {#manual-correction-pass}

Passen Sie die Punkte in `outputs/event-deck/manual_review.html` an und speichern Sie `manual_quads.json` im selben Ordner. Wählen Sie für den Vergleich einen neuen Ausgabeordner. Siehe [CLI-Optionen](/docs/cli/).

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck-refined \
  --manual outputs/event-deck/manual_quads.json \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400
```
