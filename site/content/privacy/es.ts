export default {
  heading: "Aviso de privacidad",
  description: "Slides Thief procesa fotos y PDF en tu navegador. Consulta qué estadísticas recogemos, cómo cambiar tus preferencias y cómo ejercer tus derechos.",
  sections: [
    [
      "Quién gestiona el sitio y cómo contactarnos",
      "Slides Thief es un proyecto independiente de Zekun Wang. Para consultas o solicitudes sobre privacidad, escribe a {email}. No publiques información personal en las incidencias públicas de GitHub.",
    ],
    [
      "Fotos y PDF",
      "La aplicación web procesa las fotos seleccionadas y crea los PDF en tu navegador. No sube las fotos originales ni los PDF generados a nuestros servidores. La herramienta de línea de comandos de Python también procesa los archivos en tu dispositivo.",
    ],
    [
      "Estadísticas de uso",
      "Usamos Google Analytics 4 en el editor, las guías y la documentación. La página independiente de privacidad no carga scripts de estadísticas. Primero comprobamos si ya has elegido una opción. Si no lo has hecho, un servicio de red solo nos indica si se deben activar las cookies de estadísticas de forma predeterminada. La aplicación no guarda tu país ni tu dirección IP. En el Espacio Económico Europeo (EEE), el Reino Unido y Suiza, te preguntamos antes de activar estas cookies. También lo hacemos si no podemos determinar tu ubicación o si falla el servicio. En esos casos, hasta que elijas, Google solo recibe información limitada de la visita, sin leer ni escribir cookies de estadísticas. En las demás regiones identificadas, incluidas Singapur y Hong Kong, las cookies de estadísticas y la medición completa están activadas por defecto. Incluso sin cookies, las solicitudes a Google pueden incluir información sobre la red y el navegador. Si aceptas, permites estas cookies y la medición completa. Si rechazas, se detiene la medición. El almacenamiento publicitario, los datos de usuario para publicidad y la personalización de anuncios permanecen desactivados.",
      "Con la medición completa enviamos las vistas de página y eventos del editor que indican cuántas imágenes se importan, si incluyen HEIC/HEIF, cuántas páginas se exportan, cuándo se inicia una descarga, los ajustes de esquinas y códigos de error de procesamiento predefinidos. Los parámetros de estos eventos no incluyen nombres ni tamaños de archivo, mensajes de error originales, píxeles de las fotos ni PDF. El inicio de una descarga solo indica un intento de descargar o abrir un archivo, sin confirmar que se haya guardado.",
      "Google Analytics también puede tratar información del navegador, el dispositivo y la red, y establecer cookies de estadísticas. Consulta la {policy} para saber cómo trata Google los datos. En el flujo de datos de este sitio, la medición mejorada de Google Analytics se limita a las vistas de página. Se desactivaron los eventos automáticos de descargas, búsquedas internas, formularios, clics salientes, desplazamiento y vídeos.",
    ],
    [
      "Tu elección y los plazos de conservación",
      "Puedes cambiar tu elección en el cuadro de diálogo «{about}» del editor o en «{analytics}» en las guías y la documentación. Este navegador guarda tu elección y la fecha localmente. Si aceptas, deberás renovar tu elección al cabo de 180 días. A partir de ese momento, solo enviamos señales sin cookies hasta que vuelvas a elegir. Si rechazas, tu decisión seguirá vigente hasta que actives las estadísticas o borres los datos del sitio. Al rechazar, se detiene la medición y se eliminan las cookies de Google Analytics a las que podemos acceder. Si la etiqueta ya se había cargado, permanece en la página hasta que la recargues. No se cargará en visitas posteriores mientras esté guardado el rechazo.",
      "Nuestra propiedad de Google Analytics conserva los datos de eventos durante 2 meses y los de usuario durante 14 meses. Cada nueva actividad del usuario reinicia el plazo de conservación de sus datos. Estos ajustes no afectan a la mayoría de los informes agregados. La política enlazada más arriba describe el tratamiento que Google realiza por su cuenta. Escribe al correo anterior si tienes preguntas sobre estos plazos o quieres solicitar acceso o eliminación cuando corresponda.",
    ],
    [
      "Tus derechos",
      "Según tu ubicación, puedes tener derecho a acceder a tus datos personales, corregirlos o eliminarlos, limitar su tratamiento u oponerte a él y retirar el consentimiento cuando corresponda. Envía tu solicitud por correo privado a la dirección indicada más arriba. En su caso, también puedes reclamar ante la autoridad de protección de datos de tu zona.",
    ],
  ],
} as const;
