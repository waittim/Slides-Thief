## Comprueba el encuadre

Compara la primera foto, una del medio y la última. Reutiliza las esquinas solo si la proyección ocupa la misma posición relativa. Separa los grupos al cambiar de asiento, girar el móvil, ajustar el zoom o fotografiar otra pantalla.

## Elige una referencia clara

1. Pulsa **Enderezar**. Busca una diapositiva luminosa con los cuatro bordes visibles y afina las esquinas con la lupa.
2. Marca las fotos con el mismo encuadre. Pulsa **Copiar esquinas** y elige **Aplicar a la selección**. Extiende el ajuste a todas las páginas siguientes solo si la cámara no se movió.
3. Revisa todos los contornos copiados, en especial el último. Al copiar las esquinas, la página se marca como ajustada a mano y desaparece el aviso de revisión. Comprueba la alineación aunque no haya aviso. Repite la detección o mueve los puntos donde haga falta y vuelve a generar el PDF.

## Repite el proceso con Python

Sigue los [ejemplos por lotes](/docs/examples/). Comprueba la hoja de miniaturas, ajusta los puntos en `manual_review.html` y exporta el JSON. Pasa ese archivo con `--manual` y elige una carpeta de salida nueva.

Si un HEIC y un JPG comparten nombre, incluye las extensiones en el [archivo de coordenadas](/docs/output-schema/#manual-corner-input).
