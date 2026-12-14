## Prepara un lote pequeño {#prepare-a-small-test-batch}

[Instala la CLI](/docs/cli/#install). Crea una carpeta `photos` en el directorio actual con tres fotos de diapositivas 16:9 llamadas `001.jpg`, `002.jpg` y `003.jpg`. Los comandos sirven para macOS, Linux y Windows. Guarda los resultados fuera de la carpeta de entrada.

## Lote de diapositivas 16:9 {#standard-16-9-deck}

```bash
slides-thief photos --output-dir outputs/event-deck --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

Abre `outputs/event-deck/event-deck.pdf`. Debe haber tres páginas ordenadas por nombre de archivo y tres JPEG de 2400 × 1350 píxeles en `corrected_images/`. Compara `corrected_contact_sheet.jpg` con `detection_contact_sheet.jpg` para detectar títulos cortados o bordes mal alineados.

## Repite el proceso con las esquinas revisadas {#manual-correction-pass}

Abre `outputs/event-deck/manual_review.html` y asegúrate de que la carpeta `manual_review_images/` esté en el mismo directorio que el archivo HTML. Ajusta las esquinas, exporta el JSON y mueve el archivo descargado `manual_quads.json` a `outputs/event-deck/`. Conserva los nombres originales. Tras ejecutar el comando, compara las dos versiones de `event-deck.pdf` y comprueba que `method` indique `manual` en las páginas corregidas de `slide_lens_report.json`. Consulta el [formato de las esquinas](/docs/output-schema/#manual-corner-input).

```bash
slides-thief photos --output-dir outputs/event-deck-refined --manual outputs/event-deck/manual_quads.json --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

## Escanea una hoja vertical {#scan-a-portrait-handout}

Pon en `handouts` solo fotos de hojas A4 verticales. Obtendrás `outputs/handouts/notes.pdf` con las proporciones de A4. Si hay trazos a lápiz o colores, prueba `--enhancement original` en otra carpeta de salida. Para imprimir a tamaño A4 real, elige A4 en el editor web.

```bash
slides-thief handouts --output-dir outputs/handouts --source-ratio A4-portrait --output-ratio A4-portrait --enhancement bw --width 1600 --pdf-name notes.pdf
```
