import type { HomeContent } from '../types';

export const es: HomeContent = {
  meta: {
    title: 'Selector de color — Selector de color HEX, RGB y de pantalla online gratis',
    description:
      'Selector de color online gratis para elegir colores de la rueda, la pantalla o imágenes. Copia códigos HEX, RGB, HSL, HSV y OKLCH, crea paletas y comprueba el contraste.',
    ogImageAlt: 'Selector de color — elige colores en línea y copia códigos HEX, RGB y HSL',
  },
  hero: {
    title: 'Selector de color',
    subtitle:
      'Elige cualquier color y copia sus códigos HEX, RGB, HSL, HSV y OKLCH. Usa este selector de color online gratis en tu pantalla o desde una imagen: sin registro y directamente en tu navegador.',
    badges: ['Gratis', 'Sin registro', 'Funciona en tu navegador'],
  },
  imageCta: {
    heading: '¿Necesitas un color de una foto o captura de pantalla?',
    text: 'Sube, pega o enlaza cualquier imagen para muestrear píxeles exactos con una lupa de 11×11.',
    button: 'Abrir selector de color de imagen',
  },
  whatIs: {
    heading: '¿Qué es un selector de color?',
    paragraphs: [
      'Un selector de color es una herramienta interactiva que convierte los colores que ves en valores digitales exactos. Usa este selector de color online gratis para explorar el tono, la saturación y el brillo en el campo de color y obtener los códigos HEX, RGB, HSL, HSV y OKLCH de cualquier tono. Tanto si necesitas un selector de color HEX rápido para una web como un selector de color RGB para CSS, todos los valores se actualizan en tiempo real mientras arrastras.',
      'Como este selector de color online funciona por completo en tu navegador, nada de lo que selecciones se sube a un servidor. Funciona en Windows, macOS, Android e iOS sin descargas ni cuentas. Diseñadores, desarrolladores, estudiantes y profesionales del marketing pueden igualar colores de marca, comprobar el contraste y crear paletas en segundos.',
    ],
    formatsHeading: 'Formatos de color compatibles',
    formats: [
      {
        name: 'HEX',
        description: 'Códigos hexadecimales de seis dígitos como #FF5733, usados en HTML, CSS y herramientas de diseño.',
      },
      {
        name: 'RGB',
        description: 'Canales Rojo, Verde y Azul de 0 a 255, ideales para gráficos en canvas y estilos dinámicos.',
      },
      {
        name: 'HSL',
        description: 'Tono, Saturación y Luminosidad: fáciles de ajustar al crear matices y temas de interfaz.',
      },
      {
        name: 'HSV',
        description: 'Tono, Saturación y Valor, un modelo habitual en gráficos y herramientas de teoría del color.',
      },
      {
        name: 'OKLCH',
        description: 'Un espacio de color CSS perceptualmente uniforme para paletas modernas, accesibles y equilibradas.',
      },
    ],
  },
  ways: {
    heading: 'Formas de elegir un color online',
    cards: [
      {
        title: 'Selector de color HEX y RGB',
        bodyHtml:
          'Escribe un código HEX de 3 o 6 dígitos o arrastra el campo de saturación para ajustar un tono. El selector de color HEX y el selector de color RGB se actualizan a la vez, así puedes copiar el formato que necesita tu hoja de estilos. ¿Necesitas cambiar de formato? Abre el convertidor de <a href="/hex-to-rgb" class="text-link hover:underline">HEX a RGB</a> o de <a href="/rgb-to-hex" class="text-link hover:underline">RGB a HEX</a>.',
      },
      {
        title: 'Selector de color aleatorio',
        bodyHtml:
          '¿Sin ideas? Haz clic en Aleatorio para generar un color nuevo al instante. Usa el selector de color aleatorio para explorar combinaciones inesperadas y guarda los tonos que te gusten en tu paleta para exportarlos a CSS, Tailwind, SVG o PNG.',
      },
      {
        title: 'Selector de color desde la pantalla',
        bodyHtml:
          'Haz clic en Cuentagotas para muestrear cualquier píxel de tu pantalla en navegadores compatibles como Chrome y Edge. Si el cuentagotas no está disponible, abre el <a href="/image-color-picker" class="text-link hover:underline">selector de color de imagen</a> para subir, pegar o enlazar una imagen y ampliarla con una lupa de 11×11.',
      },
      {
        title: 'Alternativa al selector de color de Google',
        bodyHtml:
          'Buscar un selector de color de Google suele mostrar un widget básico en los resultados. Eso da un valor HEX rápido, mientras que este selector de color online añade salidas RGB, HSL, HSV y OKLCH, comprobación de contraste WCAG, paleta guardada y opciones de exportación, sin registro.',
      },
    ],
  },
  howTo: {
    heading: 'Cómo usar Hey Color Picker',
    intro:
      'Sigue tres pasos rápidos para obtener el código de color exacto que necesitas. El selector se actualiza en tiempo real y comprueba el contraste del texto blanco y negro por ti.',
    steps: [
      {
        step: 'PASO 1',
        title: 'Elige un color',
        text: 'Arrastra en el campo de color, mueve la barra de tono, escribe un código HEX o haz clic en Aleatorio.',
      },
      {
        step: 'PASO 2',
        title: 'Copia el código',
        text: 'Copia valores HEX, RGB, HSL, HSV u OKLCH con un clic y comprueba el contraste con blanco y negro.',
      },
      {
        step: 'PASO 3',
        title: 'Crea una paleta',
        text: 'Guarda tus muestras favoritas en la paleta y exporta CSS, Tailwind v4, SVG o PNG.',
      },
    ],
  },
  otherTools: {
    heading: 'Otras herramientas de color gratis',
    cards: [
      {
        title: 'Selector de color de imagen',
        description: 'Sube, pega o enlaza una imagen para muestrear píxeles exactos y extraer paletas dominantes.',
      },
      {
        title: 'Convertidor de color',
        description: 'Convierte entre HEX, RGB, HSL, CMYK y OKLCH con fórmulas y ejemplos resueltos.',
      },
      {
        title: 'Códigos de color',
        description: 'Explora paletas con nombres y valores HEX, RGB y HSL listos para copiar con un clic.',
      },
    ],
  },
  faq: {
    heading: 'Preguntas frecuentes',
    items: [
      {
        question: '¿Qué es un selector de color?',
        answer:
          'Un selector de color es una herramienta interactiva que convierte colores en valores digitales exactos. Arrastra en el campo de color, ajusta el deslizador de tono o introduce un código, y el selector muestra al instante los valores HEX, RGB, HSL, HSV y OKLCH correspondientes para que los copies en tu diseño o código.',
      },
      {
        question: '¿Para qué sirve un selector de color?',
        answer:
          'Un selector de color sirve para elegir, igualar y convertir colores para webs, aplicaciones, marcas, ilustraciones y documentos. Diseñadores y desarrolladores lo usan para encontrar el valor HEX o RGB exacto de un color, crear paletas, comprobar el contraste del texto y mantener colores coherentes en todo un proyecto.',
      },
      {
        question: '¿Cómo se usa un selector de color?',
        answer:
          'Arrastra en cualquier punto del campo de saturación y brillo, mueve el deslizador de tono o escribe un código HEX de 3 o 6 dígitos. Haz clic en Aleatorio para inspirarte o usa el botón Cuentagotas en navegadores compatibles para tomar un color de tu pantalla. Todos los formatos se actualizan en vivo para que copies el valor que necesites.',
      },
      {
        question: '¿Hay un selector de color gratis?',
        answer:
          'Sí. Este selector de color online es completamente gratis y no requiere registro. Funciona directamente en tu navegador, así que tus colores permanecen en tu dispositivo y nada se sube a un servidor.',
      },
      {
        question: '¿Qué es un código de color HSL?',
        answer:
          'Un código de color HSL define un color mediante Tono (su ángulo en la rueda de color, 0–360°), Saturación (lo vivo que es, 0–100 %) y Luminosidad (lo oscuro o claro que es, 0–100 %). Por ejemplo, hsl(11, 100%, 60%) corresponde a #FF5733, y HSL suele ser más fácil de ajustar al crear matices, sombras y temas de interfaz accesibles.',
      },
      {
        question: '¿Qué es un código de color HEX?',
        answer:
          'Un código de color HEX es una representación de seis caracteres en base 16 de un color sRGB, precedida de #, como #FF5733. Los dos primeros dígitos indican Rojo, los dos centrales Verde y los dos últimos Azul, cada uno de 00 a FF (0 a 255).',
      },
      {
        question: '¿Qué es un código de color RGB?',
        answer:
          'Un código de color RGB define un color mediante sus canales de luz Rojo, Verde y Azul, cada uno como un número de 0 a 255. Por ejemplo, rgb(255, 87, 51) es el mismo naranja que #FF5733 en HEX, lo que hace que RGB sea ideal para CSS, gráficos en canvas y estilos dinámicos.',
      },
      {
        question: '¿Puedo usarlo como selector de color desde la pantalla?',
        answer:
          'Sí. Haz clic en Cuentagotas en Chrome, Edge u otro navegador compatible con la API EyeDropper para muestrear cualquier píxel de tu pantalla. Si tu navegador no lo admite, pega una captura de pantalla en el selector de color de imagen.',
      },
      {
        question: '¿Funciona en móvil?',
        answer:
          'Sí. El campo del selector, el bloque de color seleccionado y la tira de paleta se apilan de forma limpia en pantallas móviles, y tocar cualquier muestra copia su código HEX al portapapeles.',
      },
    ],
  },
};
