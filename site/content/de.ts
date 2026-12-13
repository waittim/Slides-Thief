export default {
  open: "Editor öffnen",
  start: "Fotos entzerren",
  navigation: "Seitennavigation",
  privacy: "Datenschutz",
  before: "Vorher",
  after: "Nachher",
  beforeAlt: "Schräg fotografierte Projektionsfläche mit dunklem Rand",
  afterAlt: "Dieselbe Folie im Format 16:9 mit waagerechtem Text und ausgerichteten Diagrammen",
  caption: "Ergebnis der Korrektur über vier Eckpunkte. Zum Üben öffnen Sie das Beispielbild im Editor.",
  notice: "Mit Ihrer Zustimmung darf Google Analytics Cookies nutzen. In den USA, Australien und Neuseeland sind sie standardmäßig aktiv. In anderen Regionen und bei unbekanntem Standort erhält Google bis zu Ihrer Wahl nur Besuchssignale ohne Cookies. Ablehnen beendet die Messung.",
  pages: {
    "guides/": [
      "Anleitungen für die Fotokorrektur und den PDF-Export",
      "Finden Sie den passenden Ablauf für ein einzelnes Blatt Papier, eine ganze Vorlesung oder mehrere Whiteboard-Aufnahmen.",
    ],
    "slide-photos-to-pdf/": [
      "Folienfotos einer Vorlesung zu einem PDF zusammenfügen",
      "Entzerren und sortieren Sie Ihre Folien und wählen Sie ein Seitenformat für die Bildschirmansicht oder den Ausdruck.",
    ],
    "perspective-correction/": [
      "Perspektive mit vier Eckpunkten korrigieren",
      "Begradigen Sie eine trapezförmige Aufnahme, schätzen Sie eine fehlende Ecke und vermeiden Sie verzerrte Schrift.",
    ],
    "heic-to-pdf/": [
      "HEIC-Fotos vom iPhone lokal in PDF umwandeln",
      "Kombinieren Sie HEIC, HEIF und JPG im Browser. Verarbeiten Sie große Bildserien und erhalten Sie die Proportionen von Hochformatseiten.",
    ],
    "document-scanner/": [
      "Papierdokumente im Browser scannen",
      "Richten Sie ein Blatt aus, mindern Sie Schatten und wählen Sie Farbe oder Schwarz-Weiß für ein druckbares PDF in A4 oder Letter.",
    ],
    "whiteboard-to-pdf/": [
      "Whiteboard-Notizen als PDF sichern",
      "Vermeiden Sie Spiegelungen, erhalten Sie farbige Linien und stellen Sie das Seitenverhältnis besonders breiter Tafeln ein.",
    ],
    "batch-slide-correction/": [
      "Folien vom selben Sitzplatz im Stapel entzerren",
      "Übernehmen Sie Eckpunkte bei gleichem Bildausschnitt und prüfen Sie Aufnahmen mit verändertem Blickwinkel im Editor oder mit der Python-CLI.",
    ],
    "docs/": [
      "Dokumentation",
      "Hier finden Sie Hinweise zu Dateiformaten, Stapelverarbeitung mit Python, manueller Prüfung und JSON-Berichten.",
    ],
    "docs/faq/": [
      "Häufige Fragen",
      "Antworten zu Datenschutz, Bildformaten, Seitengrößen, Sprachen, manueller Korrektur und Bildverbesserung.",
    ],
    "docs/cli/": [
      "Folien per Python-Kommandozeile korrigieren",
      "Verarbeiten Sie einen Fotoordner mit Slides Thief. Hier finden Sie Eingabeformate, Ausgabedateien, Seitenverhältnisse und alle Optionen.",
    ],
    "docs/examples/": [
      "Beispiele für die Stapelverarbeitung",
      "Verarbeiten Sie Folien im Format 16:9 und wiederholen Sie den Lauf mit den von Hand geprüften Eckpunkten.",
    ],
    "docs/output-schema/": [
      "JSON-Eingaben und Ausgaben",
      "Lesen Sie den Erkennungsbericht, unterscheiden Sie Vorschau- und Originalkoordinaten und erstellen Sie eine Datei mit korrigierten Eckpunkten.",
    ],
  },
} as const;
