// Contenido de la cronología. Cada ítem se muestra como un tuit del proyecto: su logo, su
// nombre, texto corto, badges y, abajo, la vista previa de su enlace. Los datos salen de lo que
// ya publicaba el sitio y del README; no se inventan fechas ni datos: lo que no se sabe, no se
// muestra.
//
// Para activar algo preparado: una `fecha` o un `href` vacíos no se muestran hasta que se
// llenen, y un ítem con `oculto: true` no aparece hasta que se saque esa línea. Un ítem sin
// texto tampoco aparece.
//
// El orden es de relevancia, el que decide el dueño, no cronológico.

export type Enlace = { href: string; etiqueta: string };

export type ItemCronologia = {
  id: string;
  /** Proyecto: la imagen de la vista previa va a la izquierda. Evento: a la derecha. */
  tipo: "proyecto" | "evento";
  nombre: string;
  /** Logo del proyecto, como avatar del tuit. Sin logo, va la inicial del nombre. */
  logo?: string;
  /** Una o dos frases. */
  texto: string;
  /** Fecha de inicio o del suceso, tal como se muestra. */
  fecha?: string;
  /** Badges: los que comparten nombre comparten color (ver `coloresBadge`). */
  badges: string[];
  /** Vista previa del enlace principal. */
  vista?: { enlace: Enlace; imagen?: { src: string; alt: string; posicion?: string } };
  /** Enlaces secundarios, discretos, al pie (por ejemplo, Discord). */
  extras?: Enlace[];
  oculto?: boolean;
};

/** Tono (0-360) de cada badge. Uno sin tono va en gris (como "Finalizado"). */
export const coloresBadge: Record<string, number> = {
  "En producción": 120,
  "En curso": 160,
  Juego: 265,
  Comunidad: 200,
  Deporte: 25,
  Herramienta: 215,
  Educación: 48,
  Poker: 355,
  Gestión: 165,
  Charla: 320,
  Concurso: 38,
};

export const cronologia: ItemCronologia[] = [
  {
    id: "soga",
    tipo: "proyecto",
    nombre: "SoGa",
    logo: "/assets/logos/soga.png",
    texto: "Un juego social 3D en el navegador, ambientado en La Plata. «Si la vida fuera una simulación…»",
    fecha: "2026",
    badges: ["Juego", "En curso"],
    vista: {
      enlace: { href: "https://soga.lol", etiqueta: "soga.lol" },
      imagen: { src: "/assets/projects/soga.webp", alt: "SoGa", posicion: "center" },
    },
    extras: [{ href: "", etiqueta: "Discord" }],
  },
  {
    id: "platenzen",
    tipo: "proyecto",
    nombre: "Platenzen",
    logo: "/assets/logos/platenzen.png",
    texto: "Un dashboard de running: el historial de actividad convertido en progreso, objetivos y constancia.",
    fecha: "2026",
    badges: ["Deporte", "Herramienta", "En curso"],
    vista: {
      enlace: { href: "https://platenzen.com", etiqueta: "platenzen.com" },
      imagen: { src: "/assets/projects/platenzen.webp", alt: "Platenzen" },
    },
  },
  {
    id: "tutipoker",
    tipo: "proyecto",
    nombre: "TutiPoker + Tuxon",
    logo: "/assets/logos/tutipoker.png",
    texto: "Una academia de poker por niveles, ahora con Tuxon: entrenar decisiones con feedback en cada mano.",
    fecha: "2025",
    badges: ["Poker", "Educación", "En producción"],
    vista: {
      enlace: { href: "https://tutipoker.com", etiqueta: "tutipoker.com" },
      imagen: { src: "/assets/projects/tuxon.webp", alt: "Tuxon" },
    },
  },
  {
    id: "valleverde",
    tipo: "proyecto",
    nombre: "Valle Verde",
    logo: "/assets/logos/valleverde.png",
    texto: "La plataforma de gestión de una ONG: paneles por área y acceso por rol.",
    fecha: "2024",
    badges: ["Gestión", "Herramienta", "En producción"],
    vista: {
      enlace: { href: "https://valleverde.ar", etiqueta: "valleverde.ar" },
      imagen: { src: "/assets/projects/valleverde.webp", alt: "Valle Verde", posicion: "left" },
    },
  },
  {
    id: "mundokaizen",
    tipo: "proyecto",
    nombre: "MundoKaizen",
    logo: "/assets/logos/mundokaizen.png",
    texto: "La comunidad de Futsal x3 + !elo en Haxball, con sus canales y rankings en un solo lugar.",
    fecha: "2020",
    badges: ["Comunidad", "Juego", "En producción"],
    vista: {
      enlace: { href: "https://mundokaizen.org", etiqueta: "mundokaizen.org" },
      imagen: { src: "/assets/projects/kaizen-community.webp", alt: "MundoKaizen" },
    },
    extras: [{ href: "", etiqueta: "Discord" }],
  },
  {
    id: "taboo",
    tipo: "proyecto",
    nombre: "Taboo",
    logo: "/assets/logos/taboo.png",
    texto: "Consultas y confesiones, públicas o anónimas, con la respuesta de la comunidad y una oficial asistida por IA.",
    fecha: "2024",
    badges: ["Comunidad", "Finalizado"],
  },
  {
    id: "santandev",
    tipo: "evento",
    nombre: "SantanDev",
    texto: "Charla sobre experimentos A/B: cómo funcionan en el desarrollo web y en sistemas reales.",
    fecha: "2022",
    badges: ["Charla"],
    vista: {
      enlace: { href: "https://www.youtube.com/watch?v=Yxdsu-RWsPc", etiqueta: "youtube.com" },
      imagen: {
        src: "https://img.youtube.com/vi/Yxdsu-RWsPc/hqdefault.jpg",
        alt: "Charla sobre experimentos A/B en SantanDev 2022",
      },
    },
  },
  {
    id: "running",
    tipo: "evento",
    // Un hito de running: nombre, texto, fecha y, si hay, un enlace con imagen.
    nombre: "",
    texto: "",
    fecha: "",
    badges: ["Deporte"],
    oculto: true,
  },
  {
    id: "dale-aceptar",
    tipo: "evento",
    nombre: "Dale Aceptar",
    texto: "Primer puesto, individual avanzado, con JodaloK: un videojuego hecho en Alice. Último año de la secundaria.",
    fecha: "2013",
    badges: ["Concurso", "Juego"],
    vista: {
      enlace: { href: "https://www.youtube.com/watch?v=rAozYkxoGSo", etiqueta: "youtube.com" },
      imagen: {
        src: "https://img.youtube.com/vi/rAozYkxoGSo/hqdefault.jpg",
        alt: "Gameplay de JodaloK, Dale Aceptar 2013",
      },
    },
  },
];
