## Gleichen Bildausschnitt erkennen

Vergleichen Sie die erste, eine mittlere und die letzte Aufnahme. Übernehmen Sie Eckpunkte nur, wenn die Projektion im Bild an derselben relativen Position liegt. Nach einem Platzwechsel, einer Drehung, einer Zoomänderung oder einem Wechsel der Leinwand beginnt eine neue Gruppe.

## Eine deutliche Vorlage wählen

1. Klicken Sie auf **Begradigen**. Wählen Sie eine helle Folie mit vier sichtbaren Ecken und richten Sie die Punkte mit der Lupe aus.
2. Markieren Sie die gleich aufgenommenen Fotos und übernehmen Sie die Punkte für die Auswahl. Wenden Sie sie nur bei unveränderter Kameraposition auf alle folgenden Seiten an.
3. Prüfen Sie die erste und letzte Aufnahme jeder Gruppe und alle markierten Seiten. Starten Sie die Erkennung für Ausnahmen erneut oder korrigieren Sie sie vor dem PDF-Export von Hand.

## Den gleichen Stapel erneut verarbeiten

Folgen Sie den [Kommandozeilenbeispielen](/docs/examples/). Prüfen Sie den Kontaktbogen, bearbeiten Sie die Eckpunkte in `manual_review.html` und exportieren Sie die JSON-Datei. Übergeben Sie diese mit `--manual` und wählen Sie einen neuen Ausgabeordner.

Bei gleichnamigen HEIC- und JPG-Dateien gehören beide Endungen in die [Eckpunktdatei](/docs/output-schema/#manual-corner-input).
