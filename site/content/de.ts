export default {
  open: "Editor öffnen",
  start: "Fotos entzerren",
  navigation: "Seitennavigation",
  privacy: "Datenschutz",
  before: "Vorher",
  after: "Nachher",
  beforeAlt: "Schräg fotografierte Projektionsfläche mit dunklem Rand",
  afterAlt: "Dieselbe Folie im Format 16:9 mit waagerechtem Text und ausgerichteten Diagrammen",
  caption: "So sieht die Folie nach der Korrektur der vier Eckpunkte aus. Wählen Sie im Editor „Beispielbild ausprobieren“, um selbst zu üben.",
  notice: "Im EWR, im Vereinigten Königreich, in der Schweiz und bei unbekanntem Standort erhält Google Analytics bis zu Ihrer Entscheidung nur Besuchsdaten ohne Cookies. In anderen Regionen sind Analyse-Cookies standardmäßig aktiviert. Mit Ihrer Zustimmung erlauben Sie Analyse-Cookies. Wenn Sie ablehnen, endet die Messung.",
  samplePdf: "Beispiel-PDF öffnen",
  examples: {
    "slide-photos-to-pdf/": [
      "Drei schräg fotografierte Folien mit grüner, blauer und roter Kurve",
      "Drei entzerrte Folien in der Reihenfolge 01 bis 03",
      "Die simulierten Folien ergeben ein dreiseitiges PDF. Prüfen Sie, ob 01 zuerst kommt und die rote Kurve auf 03 vollständig ist.",
    ],
    "perspective-correction/": [
      "Drei sichtbare Ecken und ein vierter Punkt unter dem Foto",
      "Waagerechtes Diagramm mit weißem Dreieck links unten",
      "Der dunkle Streifen liegt außerhalb des Fotos. Die gestrichelten Kanten treffen sich in Punkt 4. Die weiße Fläche zeigt, was auf der Aufnahme fehlt.",
    ],
    "batch-slide-correction/": [
      "Drei nummerierte Umrisse mit verändertem Aufnahmewinkel beim letzten Bild",
      "Drei entzerrte Diagramme mit waagerechten Achsen",
      "Im Beispiel haben 01 und 02 dieselben Eckpunkte. Auf 03 fällt die Oberkante in die andere Richtung. Passen Sie den Umriss dort separat an.",
    ],
    "heic-to-pdf/": [
      "Schräges HEIC-Foto einer Folie über Mondphasen",
      "Sieben Monde in einer Reihe auf der entzerrten 16:9-Folie",
      "Betrachten Sie den Vollmond im PDF. Wirkt er oval, prüfen Sie das Seitenverhältnis der Vorlage, bevor Sie die Eckpunkte verschieben. Das Ausgangsfoto wurde mit KI erzeugt und von Slides Thief im Browser verarbeitet.",
    ],
    "whiteboard-to-pdf/": [
      "Whiteboard mit farbigen Lichtstrahlen und Reflexion rechts oben",
      "Entzerrtes 2:1-Diagramm mit farbigen Pfeilen und sichtbarer Reflexion",
      "Die Stiftablage ist abgeschnitten. Die Spiegelung über den Pfeilen bleibt. Verdeckt sie Text, machen Sie ein neues Foto. Das Ausgangsfoto wurde mit KI erzeugt und von Slides Thief im Browser verarbeitet.",
    ],
    "document-scanner/": [
      "Geometrieblatt mit Schatten auf der unteren Aufgabe",
      "A4-Scan in Schwarz-Weiß mit erkennbarem Dreieck und lesbaren Zahlen",
      "Vergleichen Sie die kleinen Zahlen 12 und 13 im Schatten. Verschwinden feine Linien, behalten Sie die Farbversion. Das Ausgangsfoto wurde mit KI erzeugt und von Slides Thief im Browser verarbeitet.",
    ],
  },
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
      "HEIC-Fotos vom iPhone in ein PDF umwandeln",
      "Importieren Sie HEIC-Aufnahmen lokal, entzerren Sie die Folien und prüfen Sie das PDF auf abgeschnittene Ränder und verzerrte Diagramme.",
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
      "Folienfotos vom selben Sitzplatz gemeinsam entzerren",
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
      "Python-Beispiele für Folien und Handzettel",
      "Verarbeiten Sie drei Fotos, prüfen Sie die Ecken, vergleichen Sie zwei PDF-Ausgaben und scannen Sie ein A4-Blatt im Hochformat.",
    ],
    "docs/output-schema/": [
      "JSON-Eingaben und Ausgaben",
      "Lesen Sie den Erkennungsbericht, unterscheiden Sie Vorschau- und Originalkoordinaten und erstellen Sie eine Datei mit korrigierten Eckpunkten.",
    ],
  },
} as const;
