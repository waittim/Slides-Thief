## Objetivo {#goal}

Corrige las fotos compatibles de una carpeta, guarda cada una como JPEG y crea un PDF. Sustituye las rutas de entrada y salida del ejemplo.

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name flattened_slides.pdf
```

Usa una carpeta de salida nueva en cada ejecución. Comprueba que haya un PDF, al menos una foto en `corrected_images/` y un `slide_lens_report.json` válido.

## Formatos de entrada {#supported-input-formats}

JPEG / JPG, PNG, TIFF y HEIC / HEIF. Estos últimos requieren `sips` de macOS. La caché de conversiones usa la ruta y el contenido del original, así que puedes compartir el directorio de trabajo entre carpetas. Se ignoran las conversiones antiguas identificadas solo por el nombre. La web admite WebP y excluye TIFF. Consulta la [tabla de formatos](/docs/faq/).

## Archivos generados {#outputs}

- `flattened_slides.pdf` — PDF combinado, configurable con `--pdf-name`
- `corrected_images/` — Un JPEG corregido por diapositiva
- `detection_overlays/` — Fotos originales con los cuadriláteros detectados
- `corrected_contact_sheet.jpg` — Hoja de contacto de las páginas corregidas
- `detection_contact_sheet.jpg` — Vista de las esquinas detectadas
- `manual_review.html` — Página para arrastrar las esquinas
- `manual_review_data.json` — Datos de la página de revisión
- `slide_lens_report.json` — [Informe de detección](/docs/output-schema/) con puntos y confianza

## Proporciones {#ratios}

`--source-ratio` define la relación de aspecto del original para detectar y corregir. `--output-ratio` solo cambia la página del PDF, sin mover las esquinas. Ambos admiten razones o decimales.

- `--source-ratio` · `16:9`, `4:3`, `16:10`, `1.777`
- `--output-ratio` · `match-slide`, `16:9`, `4:3`, `16:10`, `1.777`
- ISO · `A4` / `A4-landscape`, `A4-portrait`, `A3` / `A3-landscape`, `A3-portrait`, `A5` / `A5-landscape`, `A5-portrait`
- US Letter · `letter-landscape`, `Letter` / `letter-portrait`

La diapositiva mantiene sus proporciones y los formatos de papel dejan márgenes blancos. El ancho del PDF en puntos toma el valor de `--width`. La altura se calcula por la proporción o se fija con `--height`. Por ejemplo, `--output-ratio A4-landscape --width 2200` crea una página de 2200 puntos de ancho con proporciones de A4 horizontal.

La web admite originales 16:9, 4:3, 16:10, A4, Carta o personalizados. Puede igualar el original, definir píxeles o usar medidas reales de A4, A3 o Carta en ambas orientaciones. La proporción A5 solo está en la CLI.

## Opciones {#options}

| Opción | Por defecto | Descripción |
| --- | --- | --- |
| `input` | — | Carpeta de originales |
| `--output-dir` | `outputs/slide_lens_example` | Carpeta de salida |
| `--work-dir` | `work/slide_lens_runtime` | Directorio de archivos intermedios |
| `--source-ratio` | `16:9` | Proporción del original para detección y corrección |
| `--output-ratio` | `match-slide` | Proporción de la página del PDF |
| `--ratio` | — | Opción obsoleta que fija ambas proporciones |
| `--width` | `2200` | Ancho de salida en píxeles |
| `--height` | — | Altura opcional en píxeles |
| `--pdf-name` | `flattened_slides.pdf` | Nombre del PDF |
| `--manual` | — | JSON que asocia nombres a cuatro puntos de la foto original |
| `--image-cache-pixels` | `32000000` | Límite de píxeles RGB decodificados entre pasadas. `0` desactiva la caché de imágenes completas |
| `--jpeg-quality` | `92` | Calidad de los JPEG corregidos |
| `--enhancement` | `original` | Modo de mejora entre `original`, `clean`, `high-contrast` y `bw` |
| `--grayscale` | — | Alias obsoleto de `--enhancement bw` |
| `--clean-converted` | off | Borra solo los JPEG convertidos en este lote |

## Segunda pasada con correcciones manuales {#manual-correction-pass}

Ajusta las esquinas en `manual_review.html`, exporta `manual_quads.json` y pásalo con `--manual`. Conserva la extensión si coinciden los nombres. Los puntos deben ser finitos y formar un cuadrilátero convexo dentro de los [límites permitidos](/docs/output-schema/#manual-corner-input). Superior izquierda, superior derecha, inferior derecha e inferior izquierda.

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY_REFINED \
  --manual OUTPUT_DIRECTORY/manual_quads.json \
  --source-ratio 16:9 \
  --width 2400
```

Ejecuta `slides-thief --help` para ver la ayuda completa.
