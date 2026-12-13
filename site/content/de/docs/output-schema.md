## Erkennungsbericht {#detection-report}

`slide_lens_report.json` enthält Eingabeordner, PDF-Pfad, `source_slide_ratio`, `output_page_ratio` und Ausgabeabmessungen. `batch_summary` zählt vorläufige und verlässliche Ergebnisse. Jede geschätzte Kameraposition enthält Ausrichtung, normiertes Viereck, Anzahl zugehöriger Fotos, quadratische Mittelabweichung und Konsistenzwert. Pro Folie werden Quell- und Zielpfad, Methode, Konfidenz, Prüfstatus und vier Eckpunkte im Original erfasst.

## Daten für die manuelle Prüfung {#manual-review-data}

`manual_review_data.json` liefert die Daten für `manual_review.html`. `origWidth`, `origHeight` und `sourceQuad` beziehen sich auf das Original. `assetWidth`, `assetHeight` und `assetQuad` beziehen sich auf das Vorschau-JPEG. Die Seite bearbeitet `assetQuad` und rechnet beim Export von `manual_quads.json` für `--manual` in Originalkoordinaten zurück.

## Manuelle Eingabe der Eckpunkte {#manual-corner-input}

`--manual` erwartet ein JSON-Objekt mit Dateinamen mit oder ohne Endung als Schlüssel. Jeder Wert enthält vier `[x, y]`-Paare in Pixeln des Originals. Oben links, oben rechts, unten rechts, unten links.

Browser und CLI prüfen zuerst den vollständigen Namen, dann einen eindeutigen Namen ohne Endung und zuletzt einen eindeutigen JPEG-Namen aus alten HEIC- oder HEIF-Exporten. Geben Sie bei `IMG_001.HEIC` und `IMG_001.jpg` beide Namen vollständig an. `IMG_001` ist mehrdeutig, `IMG_001.jpg` wählt das JPEG. Zwei Schlüssel dürfen sich nicht auf dasselbe Bild beziehen.

Die Koordinaten müssen endlich sein und ein konvexes Viereck bilden. Der erlaubte Überstand beträgt je Seite 30 % der entsprechenden Breite oder Höhe, auf ganze Pixel gerundet, bei halben Pixeln aufwärts. Bei 1000 × 600 reicht X von −300 bis 1300 und Y von −180 bis 780 einschließlich der Grenzwerte.

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
