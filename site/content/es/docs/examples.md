## Lote de diapositivas 16:9 {#standard-16-9-deck}

Cambia la ruta por la de tus fotos. Obtendrás `event-deck.pdf` y hojas de contacto para revisar el resultado.

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name event-deck.pdf
```

## Repetir con las esquinas revisadas {#manual-correction-pass}

Abre `outputs/event-deck/manual_review.html`, ajusta los puntos y guarda `manual_quads.json` en esa carpeta. Elige otra carpeta de salida para comparar resultados. Consulta las [opciones de la CLI](/docs/cli/).

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck-refined \
  --manual outputs/event-deck/manual_quads.json \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400
```
