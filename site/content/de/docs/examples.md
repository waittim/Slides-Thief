## Einen kleinen Testlauf vorbereiten {#prepare-a-small-test-batch}

[Installieren Sie die CLI](/docs/cli/#install). Legen Sie im aktuellen Verzeichnis einen Ordner `photos` mit drei Fotos von 16:9-Folien an. Nennen Sie diese `001.jpg`, `002.jpg` und `003.jpg`. Die Befehle funktionieren unter macOS, Linux und Windows. Speichern Sie Ergebnisse außerhalb des Eingabeordners.

## Folien im Format 16:9 {#standard-16-9-deck}

```bash
slides-thief photos --output-dir outputs/event-deck --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

Öffnen Sie `outputs/event-deck/event-deck.pdf`. Sie sollten drei Seiten in der Reihenfolge der Dateinamen und drei JPEGs mit 2400 × 1350 Pixeln in `corrected_images/` sehen. Vergleichen Sie `corrected_contact_sheet.jpg` mit `detection_contact_sheet.jpg`, um abgeschnittene Titel und falsch gesetzte Kanten zu erkennen.

## Lauf mit geprüften Eckpunkten {#manual-correction-pass}

Öffnen Sie `outputs/event-deck/manual_review.html` mit `manual_review_images/` im selben Verzeichnis. Korrigieren Sie die Ecken, exportieren Sie JSON und verschieben Sie die heruntergeladene Datei `manual_quads.json` nach `outputs/event-deck/`. Behalten Sie die ursprünglichen Dateinamen bei. Vergleichen Sie nach dem Befehl beide Fassungen von `event-deck.pdf`. Für korrigierte Seiten sollte bei `method` in `slide_lens_report.json` der Wert `manual` stehen. Siehe [Koordinatenformat](/docs/output-schema/#manual-corner-input).

```bash
slides-thief photos --output-dir outputs/event-deck-refined --manual outputs/event-deck/manual_quads.json --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

## Ein Blatt im Hochformat scannen {#scan-a-portrait-handout}

Legen Sie nur Fotos von A4-Blättern im Hochformat in `handouts`. So entsteht `outputs/handouts/notes.pdf` im Seitenverhältnis von A4. Testen Sie bei blassen Bleistiftstrichen oder Farben `--enhancement original` mit einem neuen Ausgabeordner. Für die tatsächliche Druckgröße wählen Sie A4 im Webeditor.

```bash
slides-thief handouts --output-dir outputs/handouts --source-ratio A4-portrait --output-ratio A4-portrait --enhancement bw --width 1600 --pdf-name notes.pdf
```
