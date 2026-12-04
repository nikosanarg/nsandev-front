// Contenido de la cronología. Los textos salen de lo que ya publicaba el sitio y del README;
// no se inventan fechas ni datos: lo que no se sabe, no se muestra.
//
// Para activar algo preparado: un `fecha` o un `href` vacío no se muestra hasta que se llene,
// y un ítem con `oculto: true` no aparece hasta que se saque esa línea. Un ítem sin texto
// tampoco aparece.

export type Enlace = { href: string; etiqueta: string };

export type ItemCronologia = {
  id: string;
  /** Proyecto: imagen a la izquierda. Evento: imagen a la derecha. */
  tipo: "proyecto" | "evento";
  texto: string;
  /** Sin imagen, la card es sólo texto. */
  imagen?: { src: string; alt: string; posicion?: string };
  /** Fecha de inicio o del suceso, tal como se muestra. */
  fecha?: string;
  categoria: string;
  estado?: string;
  enlaces: Enlace[];
  oculto?: boolean;
};

export const cronologia: ItemCronologia[] = [
  {
    id: "soga",
    tipo: "proyecto",
    texto:
      "SoGa: un juego social 3D en el navegador, ambientado en La Plata. «Si la vida fuera una simulación…». Una ciudad compartida con casas y departamentos, fútbol, karting, escape room, un caso de detective, pesca, chat y llamadas de voz.",
    imagen: { src: "/assets/projects/soga.webp", alt: "SoGa", posicion: "center" },
    fecha: "",
    categoria: "Juego social 3D",
    estado: "En curso",
    enlaces: [
      { href: "https://soga.lol", etiqueta: "soga.lol" },
      { href: "", etiqueta: "Discord" },
    ],
  },
  {
    id: "platenzen",
    tipo: "proyecto",
    texto:
      "Platenzen: un dashboard de running que convierte el historial de actividad en una lectura clara de progreso, objetivos y constancia.",
    imagen: { src: "/assets/projects/platenzen.webp", alt: "Platenzen" },
    fecha: "",
    categoria: "Running",
    estado: "En curso",
    enlaces: [{ href: "https://platenzen.com", etiqueta: "platenzen.com" }],
  },
  {
    id: "mundokaizen",
    tipo: "proyecto",
    texto:
      "MundoKaizen: el punto de encuentro de la comunidad de Futsal x3 + !elo en Haxball. Canales, rankings y la operación de la comunidad en un solo lugar.",
    imagen: { src: "/assets/projects/kaizen-community.webp", alt: "MundoKaizen" },
    fecha: "",
    categoria: "Comunidad · Haxball",
    estado: "En curso",
    enlaces: [
      { href: "https://mundokaizen.org", etiqueta: "mundokaizen.org" },
      { href: "", etiqueta: "Discord" },
    ],
  },
  {
    id: "tutipoker",
    tipo: "proyecto",
    texto: "TutiPoker Academy: aprender poker como en una academia, por niveles, lecciones y evaluaciones.",
    fecha: "",
    categoria: "Educación",
    enlaces: [{ href: "https://tutipoker.academy", etiqueta: "tutipoker.academy" }],
    oculto: true,
  },
  {
    id: "valleverde",
    tipo: "proyecto",
    texto: "Valle Verde: la plataforma de gestión de una ONG, con paneles por área y acceso por rol.",
    fecha: "",
    categoria: "Gestión",
    enlaces: [{ href: "https://valleverde.ar", etiqueta: "valleverde.ar" }],
    oculto: true,
  },
  {
    id: "running",
    tipo: "evento",
    // Un hito de running: el texto, la fecha y, si hay, una imagen.
    texto: "",
    fecha: "",
    categoria: "Running",
    enlaces: [],
    oculto: true,
  },
  {
    id: "santandev",
    tipo: "evento",
    texto:
      "Charla en SantanDev, el evento para desarrolladores de Santander: cómo funcionan los experimentos A/B en el desarrollo web y cómo se implementan en sistemas reales.",
    imagen: {
      src: "https://img.youtube.com/vi/Yxdsu-RWsPc/hqdefault.jpg",
      alt: "Charla sobre experimentos A/B en SantanDev 2022",
    },
    fecha: "2022",
    categoria: "Charla",
    enlaces: [{ href: "https://www.youtube.com/watch?v=Yxdsu-RWsPc", etiqueta: "Ver la charla" }],
  },
  {
    id: "dale-aceptar",
    tipo: "evento",
    texto:
      "Primer puesto en Dale Aceptar, categoría individual avanzado, con JodaloK: un videojuego hecho en Alice para el concurso de programación de Nación y la Fundación Sadosky. Cursaba el último año de la secundaria.",
    imagen: {
      src: "https://img.youtube.com/vi/rAozYkxoGSo/hqdefault.jpg",
      alt: "Gameplay de JodaloK, Dale Aceptar 2013",
    },
    fecha: "2013",
    categoria: "Concurso",
    enlaces: [{ href: "https://www.youtube.com/watch?v=rAozYkxoGSo", etiqueta: "Ver el gameplay" }],
  },
];
