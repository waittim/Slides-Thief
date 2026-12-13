## Informe de detección {#detection-report}

`slide_lens_report.json` incluye el directorio de entrada, la ruta del PDF, `source_slide_ratio`, `output_page_ratio` y las dimensiones de salida. `batch_summary` cuenta las detecciones preliminares y fiables. Cada posición de cámara estimada incluye orientación, cuadrilátero normalizado, número de muestras, desviación cuadrática media y consistencia. Cada diapositiva registra las rutas de origen y destino, el método, la confianza, el estado de revisión y las cuatro esquinas del original.

## Datos de revisión manual {#manual-review-data}

`manual_review_data.json` alimenta `manual_review.html`. `origWidth`, `origHeight` y `sourceQuad` corresponden al original. `assetWidth`, `assetHeight` y `assetQuad` corresponden al JPEG de revisión. La página edita `assetQuad` y convierte los puntos a coordenadas originales al exportar `manual_quads.json` para `--manual`.

## Entrada manual de esquinas {#manual-corner-input}

`--manual` acepta un objeto JSON cuyas claves son nombres de archivo con o sin extensión. Cada valor contiene cuatro pares `[x, y]` en píxeles de la foto original. Superior izquierda, superior derecha, inferior derecha e inferior izquierda.

La web y la CLI buscan primero el nombre completo, luego un nombre único sin extensión y por último un nombre JPEG único de antiguas exportaciones HEIC o HEIF. Si coexisten `IMG_001.HEIC` e `IMG_001.jpg`, usa ambos nombres completos. `IMG_001` es ambiguo y `IMG_001.jpg` elige el JPEG. Dos claves no pueden señalar a la misma foto.

Los valores deben ser finitos y formar un cuadrilátero convexo. Cada borde permite un margen exterior del 30 % del ancho o alto correspondiente, redondeado al píxel más cercano con las mitades hacia arriba. Para 1000 × 600, X va de −300 a 1300 e Y de −180 a 780, incluidos los extremos.

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
