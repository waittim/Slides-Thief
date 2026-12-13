## Comprueba el encuadre

Compara la primera foto, una del medio y la última. Reutiliza las esquinas solo si la proyección ocupa la misma posición relativa. Separa los grupos al cambiar de asiento, girar el móvil, ajustar el zoom o fotografiar otra pantalla.

## Elige una referencia clara

1. Pulsa **Enderezar**. Busca una diapositiva luminosa con los cuatro bordes visibles y afina las esquinas con la lupa.
2. Marca las fotos con el mismo encuadre y aplica las esquinas a la selección. Extiende el ajuste a todas las páginas siguientes solo si la cámara no se movió.
3. Revisa los extremos de cada grupo y las páginas señaladas. Vuelve a detectar o ajusta a mano las excepciones antes de generar el PDF.

## Repite el proceso con Python

Sigue los [ejemplos por lotes](/docs/examples/). Comprueba la hoja de miniaturas, ajusta los puntos en `manual_review.html` y exporta el JSON. Pasa ese archivo con `--manual` y elige una carpeta de salida nueva.

Si un HEIC y un JPG comparten nombre, incluye las extensiones en el [archivo de esquinas](/docs/output-schema/#manual-corner-input).
