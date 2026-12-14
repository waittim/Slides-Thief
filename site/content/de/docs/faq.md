## Brauche ich ein Konto? Gibt es Kosten oder Wasserzeichen? {#is-there-a-fee-sign-in-or-watermark}

Der Editor ist kostenlos und ohne Anmeldung nutzbar. Er fügt PDF- und JPEG-Dateien keine Wasserzeichen hinzu.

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

## Warum wirkt der Text verzerrt? {#why-does-the-text-look-stretched}

Wird ein Kreis zum Oval, prüfen Sie das Seitenverhältnis der projizierten Folie. Testen Sie 16:9, 4:3 und 16:10 mit denselben Eckpunkten. Das PDF-Papierformat ändert nur das Layout.

## Kann ich Hoch- und Querformataufnahmen mischen? {#can-i-mix-portrait-and-landscape-photos}

Die Kamera darf unterschiedlich ausgerichtet sein, solange alle Vorlagen dasselbe Seitenverhältnis haben. Exportieren Sie breite Folien und Blätter im Hochformat getrennt und verbinden Sie die PDFs bei Bedarf mit einem lokalen Programm.

## Wie korrigiere ich eine fehlerhafte Erkennung? {#can-i-fix-an-incorrect-detection}

Verschieben Sie die vier Punkte im Editor. Bei der CLI öffnen Sie `manual_review.html`, passen die Eckpunkte an, exportieren die JSON-Datei und [wiederholen den Lauf](/docs/examples/) mit `--manual`.

Fehlt im Webeditor eine Ecke, setzen Sie zuerst die anderen drei. Klicken Sie auf ✨ neben den Koordinaten der fehlenden Ecke und prüfen Sie beide angrenzenden Kanten. Siehe [Beispiel mit vier Ecken](/perspective-correction/).

## Warum wird mein Smartphone langsam? {#why-does-my-phone-slow-down}

Dekodierte Bilder brauchen mehr Speicher als komprimierte Dateien. Schließen Sie ungenutzte Tabs, testen Sie wenige Fotos und wechseln Sie bei langen Vorträgen zu einem Gerät mit mehr Speicher. Eine geringere Ausgabebreite entlastet den Export. Siehe [HEIC-Import](/heic-to-pdf/).

## Kann ich Text im PDF suchen oder kopieren? {#can-i-search-or-copy-text-in-the-pdf}

Das PDF enthält Bilder. Für auswählbaren Text lassen Sie anschließend eine Texterkennung (OCR) laufen. Prüfen Sie Formeln und Kleingedrucktes.

## Kann ich nach dem Schließen des Tabs weiterarbeiten? {#can-i-resume-after-closing-the-tab}

Beim Neuladen gehen Fotos und Änderungen verloren. Laden Sie zuerst das PDF herunter. Exportieren Sie die Eckpunkte als JSON und behalten Sie Originale und Dateinamen. Importieren Sie später erst die Fotos und dann die JSON-Datei. Notieren Sie Reihenfolge und Seitenverhältnis separat.

## Welche Seitenformate kann ich wählen? {#which-output-ratios-are-available}

Im Browser können Sie das Seitenverhältnis der Vorlage einschließlich 16:10 und eigener Werte übernehmen, die tatsächlichen Maße von A4, A3 oder Letter im Hoch- oder Querformat verwenden oder Pixelmaße angeben. Die automatische Randfarbe stammt aus der Folie, ersatzweise wird Weiß verwendet. Die CLI bietet zusätzlich A5 und eigene Zahlenwerte. Papierbezeichnungen legen dort nur das Seitenverhältnis fest.

## In welcher Reihenfolge stehen die Eckpunkte? {#what-is-the-corner-order}

Oben links, oben rechts, unten rechts, unten links.

## Welche Sprachen stehen zur Verfügung? {#which-languages-does-the-web-app-support}

Vereinfachtes und traditionelles Chinesisch, Englisch, Spanisch, Französisch, Deutsch, Japanisch, Koreanisch und brasilianisches Portugiesisch.

## Was bewirkt `--enhancement` nach der Entzerrung? {#what-does-enhancement-do}

- `original` — Belässt das entzerrte Bild unverändert
- `clean` — Schärft leicht nach und verbessert den Kontrast
- `high-contrast` — Erhöht den Kontrast bei schwachem Licht
- `bw` — Erzeugt einen Schwarzweißscan, gleicht die lokale Helligkeit aus und mindert Schatten bei klaren dunklen Strichen. Der Alias `--grayscale` ist veraltet. Alle vier Modi stehen auch im Browser zur Verfügung.
