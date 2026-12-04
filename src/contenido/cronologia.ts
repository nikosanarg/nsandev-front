// Contenido de la cronología. Cada ítem se muestra como un tuit: texto corto y, abajo, la
// vista previa de su enlace. Los datos salen de lo que ya publicaba el sitio y del README;
// no se inventan fechas ni datos: lo que no se sabe, no se muestra.
//
// Para activar algo preparado: una `fecha` o un `href` vacíos no se muestran hasta que se
// llenen, y un ítem con `oculto: true` no aparece hasta que se saque esa línea. Un ítem sin
// texto tampoco aparece.

export type Enlace = { href: string; etiqueta: string };

export type ItemCronologia = {
  id: string;
  /** Proyecto: la imagen de la vista previa va a la izquierda. Evento: a la derecha. */
  tipo: "proyecto" | "evento";
  /** Una o dos frases. */
  texto: string;
  /** Vista previa del enlace principal: nombre, enlace e imagen opcional. */
  vista: { nombre: string; enlace: Enlace; imagen?: { src: string; alt: string; posicion?: string } };
  /** Fecha de inicio o del suceso, tal como se muestra. */
  fecha?: string;
  estado?: string;
  categoria: string;
  /** Enlaces secundarios, discretos, al pie (por ejemplo, Discord). */
  extras?: Enlace[];
  oculto?: boolean;
};

export const cronologia: ItemCronologia[] = [
  {
    id: "soga",
    tipo: "proyecto",
    texto: "Un juego social 3D en el navegador, ambientado en La Plata. «Si la vida fuera una simulación…»",
    vista: {
      nombre: "SoGa",
      enlace: { href: "https://soga.lol", etiqueta: "soga.lol" },
      imagen: { src: "/assets/projects/soga.webp", alt: "SoGa", posicion: "center" },
    },
    fecha: "",
    estado: "En curso",
    categoria: "Juego social 3D",
    extras: [{ href: "", etiqueta: "Discord" }],
  },
  {
    id: "platenzen",
    tipo: "proyecto",
    texto: "Un dashboard de running: el historial de actividad convertido en progreso, objetivos y constancia.",
    vista: {
      nombre: "Platenzen",
      enlace: { href: "https://platenzen.com", etiqueta: "platenzen.com" },
      imagen: { src: "/assets/projects/platenzen.webp", alt: "Platenzen" },
    },
    fecha: "",
    estado: "En curso",
    categoria: "Running",
  },
  {
    id: "mundokaizen",
    tipo: "proyecto",
    texto: "La comunidad de Futsal x3 + !elo en Haxball, con sus canales y rankings en un solo lugar.",
    vista: {
      nombre: "MundoKaizen",
      enlace: { href: "https://mundokaizen.org", etiqueta: "mundokaizen.org" },
      imagen: { src: "/assets/projects/kaizen-community.webp", alt: "MundoKaizen" },
    },
    fecha: "",
    estado: "En curso",
    categoria: "Comunidad · Haxball",
    extras: [{ href: "", etiqueta: "Discord" }],
  },
  {
    id: "tutipoker",
    tipo: "proyecto",
    texto: "Una academia de poker por niveles, ahora con Tuxon: entrenar decisiones con feedback en cada mano.",
    vista: {
      nombre: "TutiPoker + Tuxon",
      enlace: { href: "https://tutipoker.academy", etiqueta: "tutipoker.academy" },
      imagen: { src: "/assets/projects/tuxon.webp", alt: "Tuxon" },
    },
    fecha: "",
    categoria: "Poker",
  },
  {
    id: "valleverde",
    tipo: "proyecto",
    texto: "La plataforma de gestión de una ONG: paneles por área y acceso por rol.",
    vista: {
      nombre: "Valle Verde",
      enlace: { href: "https://valleverde.ar", etiqueta: "valleverde.ar" },
    },
    fecha: "",
    categoria: "Gestión",
  },
  {
    id: "running",
    tipo: "evento",
    // Un hito de running: el texto, la fecha y, si hay, un enlace con imagen.
    texto: "",
    vista: { nombre: "", enlace: { href: "", etiqueta: "" } },
    fecha: "",
    categoria: "Running",
    oculto: true,
  },
  {
    id: "santandev",
    tipo: "evento",
    texto: "Charla en SantanDev sobre experimentos A/B: cómo funcionan en el desarrollo web y en sistemas reales.",
    vista: {
      nombre: "Experimentos A/B · SantanDev",
      enlace: { href: "https://www.youtube.com/watch?v=Yxdsu-RWsPc", etiqueta: "youtube.com" },
      imagen: {
        src: "https://img.youtube.com/vi/Yxdsu-RWsPc/hqdefault.jpg",
        alt: "Charla sobre experimentos A/B en SantanDev 2022",
      },
    },
    fecha: "2022",
    categoria: "Charla",
  },
  {
    id: "dale-aceptar",
    tipo: "evento",
    texto: "Primer puesto en Dale Aceptar, individual avanzado, con JodaloK: un videojuego hecho en Alice. Último año de la secundaria.",
    vista: {
      nombre: "JodaloK · Dale Aceptar",
      enlace: { href: "https://www.youtube.com/watch?v=rAozYkxoGSo", etiqueta: "youtube.com" },
      imagen: {
        src: "https://img.youtube.com/vi/rAozYkxoGSo/hqdefault.jpg",
        alt: "Gameplay de JodaloK, Dale Aceptar 2013",
      },
    },
    fecha: "2013",
    categoria: "Concurso",
  },
];
