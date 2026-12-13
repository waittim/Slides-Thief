## ¿Se suben mis fotos? {#are-photos-uploaded}

No. El navegador procesa los originales en tu dispositivo. Las estadísticas dependen de tu ubicación y tu elección. El [aviso de privacidad en inglés](/privacy.html) explica qué se mide y cómo desactivarlo.

## ¿Qué formatos se admiten? {#which-formats-are-supported}

| Formato | Navegador | CLI |
| --- | --- | --- |
| JPEG / JPG | Sí | Sí |
| PNG | Sí | Sí |
| WebP | Sí | No |
| TIFF | No | Sí |
| HEIC / HEIF | Sí | Sí |

El navegador convierte HEIC y HEIF localmente. La [CLI](/docs/cli/) utiliza `sips` de macOS.

## ¿Qué tamaños de página puedo usar? {#which-output-ratios-are-available}

En la web puedes conservar la proporción del original, incluso 16:10 o una personalizada, usar las medidas reales de A4, A3 o Carta en ambas orientaciones o indicar píxeles. El relleno automático toma un color de la diapositiva y usa blanco si no lo encuentra. La CLI también acepta proporciones numéricas y A5. Los nombres del papel solo fijan la proporción.

## ¿Cómo corrijo una detección errónea? {#can-i-fix-an-incorrect-detection}

Arrastra los cuatro puntos en el navegador. Con la CLI, abre `manual_review.html`, exporta el JSON y [repite el proceso](/docs/examples/) con `--manual`.

## ¿En qué orden se indican las esquinas? {#what-is-the-corner-order}

Superior izquierda, superior derecha, inferior derecha e inferior izquierda.

## ¿Qué idiomas ofrece la aplicación? {#which-languages-does-the-web-app-support}

Chino simplificado y tradicional, inglés, español, francés, alemán, japonés, coreano y portugués de Brasil.

## ¿Qué hace `--enhancement` tras corregir la perspectiva? {#what-does-enhancement-do}

- `original` — Conserva la imagen corregida sin más cambios
- `clean` — Mejora ligeramente la nitidez y el contraste
- `high-contrast` — Aumenta el contraste en fotos con poca luz
- `bw` — Produce un escaneo en blanco y negro. Equilibra la iluminación local y atenúa sombras sin perder los trazos oscuros. El alias `--grayscale` está obsoleto. Los cuatro modos también están en los ajustes web.
