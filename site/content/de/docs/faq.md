## Werden meine Fotos hochgeladen? {#are-photos-uploaded}

Nein. Der Browser verarbeitet die Originale auf Ihrem Gerät. Die Nutzungsstatistik hängt von Ihrer Region und Ihrer Wahl ab. Der [englische Datenschutzhinweis](/privacy.html) erklärt, welche Ereignisse erfasst werden und wie Sie die Messung abschalten.

## Welche Formate werden unterstützt? {#which-formats-are-supported}

| Format | Browser | CLI |
| --- | --- | --- |
| JPEG / JPG | Ja | Ja |
| PNG | Ja | Ja |
| WebP | Ja | Nein |
| TIFF | Nein | Ja |
| HEIC / HEIF | Ja | Ja |

HEIC und HEIF werden im Browser lokal umgewandelt. Die [CLI](/docs/cli/) nutzt dafür `sips` unter macOS.

## Welche Seitenformate kann ich wählen? {#which-output-ratios-are-available}

Im Browser können Sie das Quellformat einschließlich 16:10 und eigener Werte übernehmen, die tatsächlichen Maße von A4, A3 oder Letter im Hoch- oder Querformat verwenden oder Pixelmaße angeben. Die automatische Randfarbe stammt aus der Folie, ersatzweise wird Weiß verwendet. Die CLI bietet zusätzlich A5 und eigene Zahlenwerte. Papierbezeichnungen legen dort nur das Seitenverhältnis fest.

## Wie korrigiere ich eine fehlerhafte Erkennung? {#can-i-fix-an-incorrect-detection}

Verschieben Sie die vier Punkte im Editor. Bei der CLI öffnen Sie `manual_review.html`, exportieren die JSON-Datei und [wiederholen den Lauf](/docs/examples/) mit `--manual`.

## In welcher Reihenfolge stehen die Eckpunkte? {#what-is-the-corner-order}

Oben links, oben rechts, unten rechts, unten links.

## Welche Sprachen stehen zur Verfügung? {#which-languages-does-the-web-app-support}

Vereinfachtes und traditionelles Chinesisch, Englisch, Spanisch, Französisch, Deutsch, Japanisch, Koreanisch und brasilianisches Portugiesisch.

## Was bewirkt `--enhancement` nach der Entzerrung? {#what-does-enhancement-do}

- `original` — Belässt das entzerrte Bild unverändert
- `clean` — Schärft leicht nach und verbessert den Kontrast
- `high-contrast` — Erhöht den Kontrast bei schwachem Licht
- `bw` — Erzeugt einen Schwarzweißscan, gleicht die lokale Helligkeit aus und mindert Schatten bei klaren dunklen Strichen. Der Alias `--grayscale` ist veraltet. Alle vier Modi stehen auch im Browser zur Verfügung.
