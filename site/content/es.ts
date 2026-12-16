export default {
  open: "Abrir el editor",
  start: "Enderezar fotos",
  navigation: "Navegación del sitio",
  privacy: "Privacidad",
  before: "Antes",
  after: "Después",
  beforeAlt: "Diapositiva fotografiada en ángulo con un borde oscuro alrededor",
  afterAlt: "La misma diapositiva en formato 16:9 con el texto y los gráficos alineados",
  caption: "Resultado de ajustar las cuatro esquinas. Para practicar, pulsa «Probar con un ejemplo» en el editor.",
  notice: "En el EEE, el Reino Unido y Suiza, o si se desconoce tu ubicación, Google Analytics solo recibe datos de la visita sin cookies hasta que elijas. En los demás lugares, las cookies de análisis se activan por defecto. Acepta para permitirlas o rechaza para detener la medición.",
  samplePdf: "Abrir PDF de ejemplo",
  examples: {
    "slide-photos-to-pdf/": [
      "Tres diapositivas en perspectiva con ondas verde, azul y roja",
      "Tres diapositivas corregidas en orden del 01 al 03",
      "Las diapositivas simuladas forman un PDF de tres páginas. Comprueba que la diapositiva 01 aparece primero y que la curva roja de la diapositiva 03 está completa.",
    ],
    "perspective-correction/": [
      "Tres esquinas visibles y un cuarto punto marcado debajo de la foto",
      "Gráfica nivelada con un triángulo blanco abajo a la izquierda",
      "En el esquema, la franja oscura queda fuera de la foto. Las líneas discontinuas se cruzan en el punto 4. La zona blanca indica lo que no captó la cámara.",
    ],
    "batch-slide-correction/": [
      "Tres contornos numerados con un cambio de ángulo en la última foto",
      "Tres gráficas con los ejes horizontales tras la corrección",
      "En el ejemplo, las diapositivas 01 y 02 comparten esquinas. En la 03 el borde superior se inclina al otro lado y hay que ajustar el contorno.",
    ],
    "heic-to-pdf/": [
      "Foto HEIC oblicua de una diapositiva sobre las fases lunares",
      "Siete lunas alineadas en una diapositiva corregida a 16:9",
      "Observa la luna llena en el PDF. Si parece ovalada, comprueba la proporción de origen antes de mover las esquinas. La foto se generó con IA y Slides Thief la procesó en el navegador.",
    ],
    "whiteboard-to-pdf/": [
      "Pizarra con rayos de colores y un reflejo arriba a la derecha",
      "Diagrama corregido a 2:1 con las flechas de colores y el reflejo visible",
      "La bandeja quedó fuera del recorte. El reflejo sigue sobre las flechas. Si tapa el texto, vuelve a hacer la foto. La foto se generó con IA y Slides Thief la procesó en el navegador.",
    ],
    "document-scanner/": [
      "Hoja de geometría con una sombra en el ejercicio inferior",
      "Escaneo A4 en blanco y negro con el triángulo y los números visibles",
      "Compara los números 12 y 13 en la sombra. Si se pierden líneas finas, conserva la versión en color. La foto se generó con IA y Slides Thief la procesó en el navegador.",
    ],
  },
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
      "Convertir en PDF las fotos HEIC de diapositivas tomadas con el iPhone",
      "Importa fotos HEIC de clase en tu dispositivo, endereza la proyección y comprueba si el PDF tiene bordes cortados o figuras deformadas.",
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
      "Corregir en lote las fotos de diapositivas tomadas desde el mismo asiento",
      "Reutiliza la posición de las esquinas si el encuadre no cambia. Revisa las fotos tomadas desde otro ángulo en el editor o con la CLI de Python.",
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
      "Ejemplos de la CLI de Python para diapositivas y apuntes",
      "Procesa tres fotos, revisa las esquinas, compara dos versiones del PDF y escanea una hoja A4 vertical.",
    ],
    "docs/output-schema/": [
      "Entradas y salidas JSON",
      "Interpreta el informe de detección y los datos de revisión. Consulta cómo guardar las coordenadas de las esquinas en un archivo JSON.",
    ],
  },
} as const;
