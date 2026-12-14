## ¿Hay que pagar o iniciar sesión? ¿Se añade una marca de agua? {#is-there-a-fee-sign-in-or-watermark}

El editor es gratuito y no requiere cuenta. Exporta PDF y JPEG sin marcas de agua.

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

## ¿Por qué se ve alargado el texto? {#why-does-the-text-look-stretched}

Si un círculo parece un óvalo, revisa la proporción de la diapositiva proyectada. Prueba 16:9, 4:3 o 16:10 sin mover las esquinas. El tamaño de papel del PDF solo afecta a la distribución de la página.

## ¿Puedo mezclar fotos horizontales y verticales? {#can-i-mix-portrait-and-landscape-photos}

La orientación de la cámara puede variar si los originales tienen la misma proporción. Se aplica la misma proporción a todo el lote. Exporta las diapositivas panorámicas y las hojas verticales por separado. Puedes unir los PDF con una herramienta local.

## ¿Cómo corrijo una detección errónea? {#can-i-fix-an-incorrect-detection}

Arrastra los cuatro puntos en el navegador. Con la CLI, abre `manual_review.html`, ajusta las esquinas, exporta el JSON y [repite el proceso](/docs/examples/) con `--manual`.

En el editor web, si falta una esquina, coloca las otras tres y pulsa ✨ junto a las coordenadas de la esquina que falta. Comprueba los dos bordes contiguos en el [ejemplo de cuatro esquinas](/perspective-correction/).

## ¿Por qué va lento el móvil? {#why-does-my-phone-slow-down}

Las fotos decodificadas ocupan más memoria que los archivos comprimidos. Cierra pestañas, prueba con pocas fotos y usa un dispositivo con más memoria para lotes grandes. Reducir el ancho de salida ayuda al exportar. Consulta la [guía de HEIC](/heic-to-pdf/).

## ¿Puedo buscar o copiar texto del PDF? {#can-i-search-or-copy-text-in-the-pdf}

El PDF contiene imágenes. Para seleccionar texto, aplica OCR después y comprueba las fórmulas y la letra pequeña.

## ¿Puedo volver a editar tras cerrar la pestaña? {#can-i-resume-after-closing-the-tab}

Al recargar se pierden las fotos y los ajustes de la sesión. Descarga el PDF primero. Exporta las coordenadas de las esquinas en formato JSON y conserva los originales con sus nombres. Importa las fotos antes del JSON. Anota aparte el orden y la proporción.

## ¿Qué tamaños de página puedo usar? {#which-output-ratios-are-available}

En la web puedes conservar la proporción del original, incluso 16:10 o una personalizada, usar las medidas reales de A4, A3 o Carta en ambas orientaciones o indicar las dimensiones en píxeles. El relleno automático toma un color de la diapositiva y usa blanco si no lo encuentra. La CLI también acepta proporciones numéricas y A5. En la CLI, el formato de papel solo determina la proporción.

## ¿En qué orden se indican las esquinas? {#what-is-the-corner-order}

Superior izquierda, superior derecha, inferior derecha e inferior izquierda.

## ¿Qué idiomas ofrece la aplicación? {#which-languages-does-the-web-app-support}

Chino simplificado y tradicional, inglés, español, francés, alemán, japonés, coreano y portugués de Brasil.

## ¿Qué hace `--enhancement` tras corregir la perspectiva? {#what-does-enhancement-do}

- `original` — Conserva la imagen corregida sin más cambios
- `clean` — Mejora ligeramente la nitidez y el contraste
- `high-contrast` — Aumenta el contraste en fotos con poca luz
- `bw` — Produce un escaneo en blanco y negro. Equilibra la iluminación local y atenúa sombras sin perder los trazos oscuros. El alias `--grayscale` está obsoleto. Los cuatro modos también están en los ajustes web.
