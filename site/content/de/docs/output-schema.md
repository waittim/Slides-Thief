## Erkennungsbericht {#detection-report}

`slide_lens_report.json` enthält Eingabeordner, PDF-Pfad, `source_slide_ratio`, `output_page_ratio` und Ausgabeabmessungen. `batch_summary` zählt vorläufige und verlässliche Ergebnisse. Jede geschätzte Kameraposition enthält Ausrichtung, normiertes Viereck, Anzahl zugehöriger Fotos, quadratische Mittelabweichung und Konsistenzwert. Pro Folie werden Quell- und Zielpfad, Methode, Konfidenz, Prüfstatus und vier Eckpunkte im Original erfasst.

## Daten für die manuelle Prüfung {#manual-review-data}

`manual_review.html` enthält die Prüfdaten und lädt JPEGs aus dem benachbarten Ordner `manual_review_images/`. `manual_review_data.json` ist eine separate Kopie für Skripte. Änderungen daran wirken sich nicht auf die Seite aus. `origWidth`, `origHeight` und `sourceQuad` beschreiben das Original. `assetWidth`, `assetHeight` und `assetQuad` beziehen sich auf die Vorschau. Verschieben Sie die Punkte und exportieren Sie `manual_quads.json` für `--manual` in Pixelkoordinaten des Originals.

## Manuelle Eingabe der Eckpunkte {#manual-corner-input}

`--manual` erwartet ein JSON-Objekt mit Dateinamen mit oder ohne Endung als Schlüssel. Jeder Wert enthält vier `[x, y]`-Paare in Pixeln des Originals. Geben Sie die Punkte in dieser Reihenfolge an. Beginnen Sie oben links und fahren Sie im Uhrzeigersinn fort, also oben rechts, unten rechts und unten links.

Speichern Sie für ein 1000 × 600 Pixel großes Original `001.jpg` folgendes Beispiel als `manual_quads.json`. Vom Ursprung links oben wächst X nach rechts und Y nach unten. Messen Sie die Ecken Ihrer eigenen Bilder und [starten Sie den zweiten Durchlauf](/docs/examples/#manual-correction-pass) mit dieser Datei.

```json
{
  "001.jpg": [[80, 60], [920, 90], [880, 520], [100, 540]]
}
```

Browser und CLI prüfen zuerst den vollständigen Namen, dann einen eindeutigen Namen ohne Endung und zuletzt einen eindeutigen JPEG-Namen aus alten HEIC- oder HEIF-Exporten. Geben Sie bei `IMG_001.HEIC` und `IMG_001.jpg` beide Namen vollständig an. `IMG_001` ist mehrdeutig, `IMG_001.jpg` wählt das JPEG. Zwei Schlüssel dürfen sich nicht auf dasselbe Bild beziehen.

Verwenden Sie endliche Koordinaten. Die vier Punkte müssen ein konvexes Viereck bilden. Der erlaubte Überstand beträgt je Seite 30 % der entsprechenden Breite oder Höhe, auf ganze Pixel gerundet, bei halben Pixeln aufwärts. Bei 1000 × 600 reicht X von −300 bis 1300 und Y von −180 bis 780 einschließlich der Grenzwerte.

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
