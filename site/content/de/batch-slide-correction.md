## Gleichen Bildausschnitt erkennen

Vergleichen Sie die erste, eine mittlere und die letzte Aufnahme. Übernehmen Sie Eckpunkte nur, wenn die Projektion im Bild an derselben relativen Position liegt. Nach einem Platzwechsel, einer Drehung, einer Zoomänderung oder einem Wechsel der Leinwand beginnt eine neue Gruppe.

## Eine deutliche Vorlage wählen

1. Klicken Sie auf **Begradigen**. Wählen Sie eine helle Folie mit vier sichtbaren Ecken und richten Sie die Punkte mit der Lupe aus.
2. Markieren Sie die Fotos mit demselben Bildausschnitt. Wählen Sie **Eckpunkte übertragen** und dann **Auf Auswahl übertragen**. Wenden Sie sie nur bei unveränderter Kameraposition auf alle folgenden Seiten an.
3. Prüfen Sie jeden übertragenen Umriss, besonders den letzten. Beim Übernehmen der Ecken wird die Seite als manuell bearbeitet markiert und der Prüfhinweis gelöscht. Kontrollieren Sie die Ränder auch ohne Hinweis. Starten Sie bei Abweichungen die Erkennung für die betroffene Folie erneut oder verschieben Sie die Eckpunkte. Erstellen Sie anschließend das PDF neu.

## Den gleichen Stapel erneut verarbeiten

Folgen Sie den [Kommandozeilenbeispielen](/docs/examples/). Prüfen Sie den Kontaktbogen, bearbeiten Sie die Eckpunkte in `manual_review.html` und exportieren Sie die JSON-Datei. Übergeben Sie diese mit `--manual` und wählen Sie einen neuen Ausgabeordner.

Geben Sie bei gleichnamigen HEIC- und JPG-Dateien in der [Eckpunktdatei](/docs/output-schema/#manual-corner-input) beide Dateinamen mit Endung an.
