export default {
  heading: "Datenschutzhinweise",
  description: "Slides Thief verarbeitet Fotos und PDFs lokal im Browser. Hier finden Sie Informationen zu Nutzungsstatistiken, Speicherfristen, Ihren Einstellungen und Ihren Rechten.",
  sections: [
    [
      "Betreiber und Kontakt",
      "Slides Thief ist ein unabhängiges Projekt von Zekun Wang. Bei Fragen oder Anliegen zum Datenschutz schreiben Sie an {email}. Bitte veröffentlichen Sie keine personenbezogenen Daten in öffentlichen GitHub-Issues.",
    ],
    [
      "Fotos und PDFs",
      "Die Webanwendung verarbeitet ausgewählte Fotos und erstellt PDFs lokal in Ihrem Browser. Sie lädt weder die Originalfotos noch die erstellten PDFs auf unsere Server hoch. Auch das Python-Kommandozeilenprogramm verarbeitet lokale Dateien auf Ihrem Gerät.",
    ],
    [
      "Nutzungsstatistik",
      "Wir verwenden Google Analytics 4 im Editor, in den Anleitungen und in der Dokumentation. Die eigenständige Datenschutzseite lädt keine Analyseskripte. Wir prüfen zuerst Ihre gespeicherte Auswahl. Liegt keine Auswahl vor, meldet ein Dienst am Netzwerkrand lediglich, ob Analyse-Cookies standardmäßig aktiviert werden sollen. Die Anwendung speichert weder Ihr Land noch Ihre IP-Adresse. Im Europäischen Wirtschaftsraum (EWR), im Vereinigten Königreich und in der Schweiz fragen wir Sie, bevor wir Analyse-Cookies aktivieren. Das gilt auch bei unbekanntem Standort oder Ausfall des Dienstes. In diesen Fällen erhält Google bis zu Ihrer Entscheidung nur eingeschränkte Besuchsinformationen, ohne Analyse-Cookies zu lesen oder zu schreiben. In allen anderen erkannten Regionen, einschließlich Singapur und Hongkong, sind Analyse-Cookies und die vollständige Messung standardmäßig aktiviert. Auch ohne Cookies können Anfragen an Google Netzwerk- und Browserinformationen enthalten. Mit Ihrer Zustimmung erlauben Sie Analyse-Cookies und die vollständige Messung. Wenn Sie ablehnen, endet die Messung. Die Speicherung von Werbedaten, die Verwendung von Nutzerdaten für Werbung und personalisierte Anzeigen bleiben deaktiviert.",
      "Bei vollständiger Messung übermitteln wir Seitenaufrufe und Editor-Ereignisse zur Anzahl importierter Bilder, zum Vorhandensein von HEIC/HEIF-Dateien, zur Anzahl exportierter Seiten, zu gestarteten Downloads, Eckpunktkorrekturen und vordefinierten Fehlercodes der Verarbeitung. Die Ereignisparameter enthalten keine Dateinamen, Dateigrößen, unbearbeiteten Fehlermeldungen, Bildpixel oder PDFs. Ein Downloadstart erfasst den Versuch, eine Datei herunterzuladen oder zu öffnen, und bestätigt keine erfolgreiche Speicherung.",
      "Google Analytics kann auch Browser-, Geräte- und Netzwerkinformationen verarbeiten und Analyse-Cookies setzen. Einzelheiten finden Sie in der {policy}. Die optimierte Analyse im Google-Analytics-Datenstream der Website ist auf Seitenaufrufe beschränkt. Die automatische Erfassung von Dateidownloads, internen Suchanfragen, Formularinteraktionen, ausgehenden Klicks, Scrollvorgängen und Videointeraktionen ist deaktiviert.",
    ],
    [
      "Ihre Auswahl und die Speicherdauer",
      "Sie können Ihre Auswahl im Editor unter „{about}“ oder in den Anleitungen und der Dokumentation unter „{analytics}“ ändern. Der Browser speichert Ihre Entscheidung und das Datum lokal. Nach 180 Tagen müssen Sie eine Zustimmung erneuern. Bis zur erneuten Entscheidung senden wir dann nur Signale ohne Cookies. Eine Ablehnung gilt, bis Sie der Messung zustimmen oder die Websitedaten löschen. Bei Ablehnung beenden wir die Messung und entfernen alle für uns zugänglichen Google-Analytics-Cookies. Ein bereits geladenes Tag verbleibt bis zum Neuladen auf der Seite. Bei späteren Besuchen mit gespeicherter Ablehnung wird es nicht geladen.",
      "Unsere Google-Analytics-Property speichert Ereignisdaten derzeit 2 Monate und Nutzerdaten 14 Monate lang. Jede neue Nutzeraktivität setzt die Speicherfrist für die Nutzerdaten zurück. Die meisten zusammengefassten Berichte sind davon nicht betroffen. Die eigene Datenverarbeitung durch Google ist in der oben verlinkten Datenschutzerklärung beschrieben. Fragen zur Speicherung und gegebenenfalls Anträge auf Auskunft oder Löschung richten Sie bitte an die oben genannte E-Mail-Adresse.",
    ],
    [
      "Ihre Rechte",
      "Je nach Standort haben Sie möglicherweise das Recht auf Auskunft, Berichtigung oder Löschung personenbezogener Daten, auf Einschränkung der Verarbeitung oder Widerspruch dagegen sowie auf Widerruf einer erteilten Einwilligung. Bitte senden Sie Ihre Anfrage vertraulich an die oben genannte E-Mail-Adresse. Gegebenenfalls können Sie sich auch bei Ihrer örtlichen Datenschutzbehörde beschweren.",
    ],
  ],
} as const;
