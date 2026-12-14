## Installation {#install}

Installieren Sie Git und mindestens Python 3.9. Wählen Sie den Block für Ihr System. Wenn Sie das Repository bereits haben, öffnen Sie das Terminal im Projektverzeichnis und überspringen Sie die ersten beiden Zeilen.

**macOS / Linux**

```bash
git clone https://github.com/waittim/Slides-Thief.git
cd Slides-Thief
python3 -m venv .venv
. .venv/bin/activate
python -m pip install .
slides-thief --help
```

**Windows PowerShell**

```powershell
git clone https://github.com/waittim/Slides-Thief.git
cd Slides-Thief
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install .
slides-thief --help
```

Fahren Sie im selben Terminal mit den [Beispielen](/docs/examples/) fort. Falls ein neues Terminal den Befehl nicht kennt, aktivieren Sie die Umgebung erneut oder starten Sie `.venv/bin/slides-thief` bzw. `.\.venv\Scripts\slides-thief.exe` direkt.

## Ziel {#goal}

Alle unterstützten Fotos eines Ordners entzerren, einzeln als JPEG speichern und in einem PDF zusammenfassen. Ersetzen Sie die Eingabe- und Ausgabepfade im Beispiel.

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name flattened_slides.pdf
```

Verwenden Sie für jeden Lauf einen neuen Ausgabeordner. Prüfen Sie anschließend das PDF, mindestens ein Bild in `corrected_images/` und eine gültige Datei `slide_lens_report.json`.

Es werden nur Dateien direkt im Eingabeordner gelesen. Die Sortierung nach Text ergibt `1.jpg`, `10.jpg`, `2.jpg`. Verwenden Sie `001.jpg`, `002.jpg`, `010.jpg`. Verarbeiten Sie Vorlagen mit unterschiedlichen Seitenverhältnissen getrennt.

## Eingabeformate {#supported-input-formats}

JPEG / JPG, PNG, TIFF sowie HEIC / HEIF. Die letzten beiden Formate benötigen `sips` unter macOS. Der Konvertierungscache berücksichtigt Pfad und Inhalt des Originals. Mehrere Ordner können sich ein Arbeitsverzeichnis teilen. Alte Einträge, die nur auf dem Dateinamen beruhen, werden ignoriert. Die Webanwendung unterstützt WebP. TIFF-Dateien lassen sich nur mit der CLI verarbeiten. Siehe [Formatübersicht](/docs/faq/).

## Ausgabedateien {#outputs}

- `flattened_slides.pdf` — Gemeinsames PDF, umbenennbar mit `--pdf-name`
- `corrected_images/` — Ein entzerrtes JPEG pro Folie
- `detection_overlays/` — Originalfotos mit erkannten Vierecken
- `corrected_contact_sheet.jpg` — Kontaktbogen der korrigierten Seiten
- `detection_contact_sheet.jpg` — Übersicht der erkannten Eckpunkte
- `manual_review.html` — Seite zum Verschieben der Eckpunkte
- `manual_review_images/` — JPEG-Vorschauen. Verschieben Sie diesen Ordner zusammen mit `manual_review.html`.
- `manual_review_data.json` — Separate Kopie der Prüfdaten für Skripte. Änderungen wirken sich nicht auf die HTML-Seite aus.
- `slide_lens_report.json` — [Erkennungsbericht](/docs/output-schema/) mit Koordinaten und Konfidenzwerten

## Seitenverhältnisse {#ratios}

`--source-ratio` beschreibt das Original für Erkennung und Korrektur. `--output-ratio` verändert nur die PDF-Seite, die erkannten Eckpunkte bleiben gleich. Beide Werte lassen sich als Verhältnis oder Dezimalzahl angeben.

- `--source-ratio` · `16:9`, `4:3`, `16:10`, `1.777`
- `--output-ratio` · `match-slide`, `16:9`, `4:3`, `16:10`, `1.777`
- ISO · `A4` / `A4-landscape`, `A4-portrait`, `A3` / `A3-landscape`, `A3-portrait`, `A5` / `A5-landscape`, `A5-portrait`
- US Letter · `letter-landscape`, `Letter` / `letter-portrait`

Die Folie behält ihre Proportionen. Papiervorlagen verwenden weiße Ränder. Die PDF-Breite in Punkten entspricht dem Wert von `--width`. Die Höhe ergibt sich aus dem Verhältnis oder aus `--height`. So erzeugt `--output-ratio A4-landscape --width 2200` eine 2200 Punkte breite Seite mit den Proportionen von A4 im Querformat.

Im Webeditor stehen als Vorlagenformat 16:9, 4:3, 16:10, A4, US Letter und eigene Seitenverhältnisse zur Wahl. Für die PDF-Seite können Sie das Vorlagenformat übernehmen, Pixelmaße angeben oder A4, A3 und US Letter in Originalgröße im Hoch- oder Querformat wählen. Die A5-Vorlage gibt es nur in der CLI.

## Optionen {#options}

| Option | Standard | Beschreibung |
| --- | --- | --- |
| `input` | — | Ordner mit Originalfotos |
| `--output-dir` | `outputs/slide_lens_example` | Ausgabeordner |
| `--work-dir` | `work/slide_lens_runtime` | Arbeitsordner für Zwischendateien |
| `--source-ratio` | `16:9` | Seitenverhältnis der Vorlage für Erkennung und Entzerrung |
| `--output-ratio` | `match-slide` | Seitenverhältnis der PDF-Seite |
| `--ratio` | — | Veraltete Option für beide Verhältnisse |
| `--width` | `2200` | Ausgabebreite in Pixeln |
| `--height` | — | Optionale Höhe in Pixeln |
| `--pdf-name` | `flattened_slides.pdf` | PDF-Dateiname |
| `--manual` | — | JSON mit vier Punkten im Original pro Datei |
| `--image-cache-pixels` | `32000000` | Höchstzahl dekodierter RGB-Pixel zwischen Durchgängen. `0` schaltet den Cache für vollständige Bilder ab |
| `--jpeg-quality` | `92` | JPEG-Qualität der korrigierten Bilder |
| `--enhancement` | `original` | Bildverbesserung mit `original`, `clean`, `high-contrast` oder `bw` |
| `--grayscale` | — | Veralteter Alias für `--enhancement bw` |
| `--clean-converted` | off | Entfernt nur die für diesen Stapel umgewandelten JPEGs |

## Zweiter Lauf mit manuellen Korrekturen {#manual-correction-pass}

Ändern Sie die Punkte in `manual_review.html`, exportieren Sie `manual_quads.json` und übergeben Sie die Datei mit `--manual`. Behalten Sie bei gleichen Namen die Endungen bei. Die Koordinaten müssen endliche Zahlen sein. Die vier Punkte müssen innerhalb der [zulässigen Grenzen](/docs/output-schema/#manual-corner-input) ein konvexes Viereck bilden. Geben Sie die Punkte in dieser Reihenfolge an. Beginnen Sie oben links und fahren Sie im Uhrzeigersinn fort, also oben rechts, unten rechts und unten links.

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY_REFINED \
  --manual OUTPUT_DIRECTORY/manual_quads.json \
  --source-ratio 16:9 \
  --width 2400
```

Mit `slides-thief --help` erhalten Sie die vollständige Hilfe.
