## Informe de detección {#detection-report}

`slide_lens_report.json` incluye el directorio de entrada, la ruta del PDF, `source_slide_ratio`, `output_page_ratio` y las dimensiones de salida. `batch_summary` cuenta las detecciones preliminares y fiables. Cada posición de cámara estimada incluye orientación, cuadrilátero normalizado, número de muestras, desviación cuadrática media y consistencia. Cada diapositiva registra las rutas de origen y destino, el método, la confianza, el estado de revisión y las cuatro esquinas del original.

## Datos de revisión manual {#manual-review-data}

`manual_review.html` lleva los datos integrados y carga los JPEG de la carpeta contigua `manual_review_images/`. `manual_review_data.json` es una copia independiente para scripts. Modificarla no cambia la página. `origWidth`, `origHeight` y `sourceQuad` describen el original. `assetWidth`, `assetHeight` y `assetQuad` describen la vista previa. Arrastra las esquinas y exporta `manual_quads.json` para obtener las coordenadas en píxeles del original que usa `--manual`.

## Entrada manual de esquinas {#manual-corner-input}

`--manual` acepta un objeto JSON cuyas claves son nombres de archivo con o sin extensión. Cada valor contiene cuatro pares `[x, y]` en píxeles de la foto original. Indica primero la esquina superior izquierda y sigue en sentido horario por la superior derecha, la inferior derecha y la inferior izquierda.

Para una foto `001.jpg` de 1000 × 600, guarda estos datos en `manual_quads.json`. Desde la esquina superior izquierda, X aumenta hacia la derecha e Y hacia abajo. Mide las esquinas de tus propias fotos y [repite el proceso](/docs/examples/#manual-correction-pass) con ese archivo.

```json
{
  "001.jpg": [[80, 60], [920, 90], [880, 520], [100, 540]]
}
```

La web y la CLI buscan primero el nombre completo, luego un nombre único sin extensión y por último un nombre JPEG único de antiguas exportaciones HEIC o HEIF. Si coexisten `IMG_001.HEIC` e `IMG_001.jpg`, usa ambos nombres completos. `IMG_001` es ambiguo y `IMG_001.jpg` elige el JPEG. Dos claves no pueden señalar a la misma foto.

Los valores deben ser finitos y formar un cuadrilátero convexo. Cada borde permite un margen exterior del 30 % del ancho o alto correspondiente, redondeado al píxel más cercano y hacia arriba si el resultado termina en medio píxel. Para 1000 × 600, X va de −300 a 1300 e Y de −180 a 780, incluidos los extremos.

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
