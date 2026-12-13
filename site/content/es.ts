export default {
  open: "Abrir editor",
  start: "Enderezar fotos",
  navigation: "Navegación del sitio",
  privacy: "Privacidad",
  before: "Antes",
  after: "Después",
  beforeAlt: "Diapositiva fotografiada en ángulo con un borde oscuro alrededor",
  afterAlt: "La misma diapositiva en formato 16:9 con el texto y los gráficos alineados",
  caption: "Resultado de ajustar las cuatro esquinas. Para practicar, abre la imagen de ejemplo en el editor.",
  notice: "Al aceptar, permites las cookies de Google Analytics. Se activan por defecto en EE. UU., Australia y Nueva Zelanda. En otros lugares o si se desconoce tu ubicación, Google solo recibe señales de visita sin cookies hasta que elijas. Al rechazar, se detiene la medición.",
  pages: {
    "guides/": [
      "Guías para corregir fotos y crear PDF",
      "Elige cómo enderezar y combinar fotos de una hoja de papel, de las diapositivas de una clase o de las notas de una pizarra.",
    ],
    "slide-photos-to-pdf/": [
      "De las fotos de clase a un solo PDF",
      "Endereza todas las diapositivas, ordénalas y elige el tamaño de página para leer en pantalla o imprimir los apuntes.",
    ],
    "perspective-correction/": [
      "Corregir la perspectiva con cuatro esquinas",
      "Ajusta una foto trapezoidal, estima la posición de una esquina fuera del encuadre y evita que las letras se estiren.",
    ],
    "heic-to-pdf/": [
      "Convertir fotos HEIC del iPhone a PDF en el dispositivo",
      "Combina archivos HEIC, HEIF y JPG en el navegador. Aprende a manejar lotes grandes y a mantener las proporciones de las páginas verticales.",
    ],
    "document-scanner/": [
      "Escanear un documento en el navegador",
      "Endereza el papel, atenúa las sombras y elige entre color y blanco y negro para imprimir un PDF en A4 o Carta.",
    ],
    "whiteboard-to-pdf/": [
      "Guardar las notas de la pizarra en PDF",
      "Evita reflejos, conserva los trazos de color y define la relación de aspecto de una pizarra panorámica.",
    ],
    "batch-slide-correction/": [
      "Corregir en lote diapositivas tomadas desde el mismo asiento",
      "Reutiliza las esquinas cuando el encuadre se mantiene y revisa las fotos que se desviaron con el editor o la CLI de Python.",
    ],
    "docs/": [
      "Documentación",
      "Consulta los formatos compatibles, el procesamiento por lotes con Python, la revisión manual y los informes JSON.",
    ],
    "docs/faq/": [
      "Preguntas frecuentes",
      "Resuelve dudas sobre privacidad, formatos, tamaños de página, idiomas, corrección manual y mejora de la imagen.",
    ],
    "docs/cli/": [
      "Corregir diapositivas con la CLI de Python",
      "Procesa una carpeta de fotos desde la terminal. Consulta los archivos de entrada y salida, las proporciones y todas las opciones del comando.",
    ],
    "docs/examples/": [
      "Ejemplos de procesamiento por lotes",
      "Procesa diapositivas en formato 16:9 y repite el proceso tras ajustar a mano las esquinas de las fotos.",
    ],
    "docs/output-schema/": [
      "Entradas y salidas JSON",
      "Interpreta el informe de detección y los datos de revisión. Consulta cómo guardar las coordenadas de las esquinas en un archivo JSON.",
    ],
  },
} as const;
