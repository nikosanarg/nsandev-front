// Contenido de la cronología. Los textos salen de lo que ya publicaba el sitio y del README;
// no se inventan fechas ni datos: lo que no se sabe, no se muestra.

export type Enlace = { href: string; etiqueta: string };

export type ItemCronologia = {
  id: string;
  /** Proyecto: imagen a la izquierda. Evento: imagen a la derecha. */
  tipo: "proyecto" | "evento";
  texto: string;
  imagen: { src: string; alt: string; posicion?: string };
  /** Fecha de inicio o del suceso, tal como se muestra. */
  fecha?: string;
  categoria: string;
  estado?: string;
  enlaces: Enlace[];
};

export const cronologia: ItemCronologia[] = [
  {
    id: "soga",
    tipo: "proyecto",
    texto:
      "SoGa: un juego social 3D en el navegador, ambientado en La Plata. «Si la vida fuera una simulación…». Una ciudad compartida con casas y departamentos, fútbol, karting, escape room, un caso de detective, pesca, chat y llamadas de voz.",
    imagen: { src: "/assets/projects/soga.webp", alt: "SoGa", posicion: "center" },
    categoria: "Juego social 3D",
    estado: "En curso",
    enlaces: [{ href: "https://soga.lol", etiqueta: "soga.lol" }],
  },
  {
    id: "platenzen",
    tipo: "proyecto",
    texto:
      "Platenzen: un dashboard de running que convierte el historial de actividad en una lectura clara de progreso, objetivos y constancia.",
    imagen: { src: "/assets/projects/platenzen.webp", alt: "Platenzen" },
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
    categoria: "Comunidad · Haxball",
    estado: "En curso",
    enlaces: [{ href: "https://mundokaizen.org", etiqueta: "mundokaizen.org" }],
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
