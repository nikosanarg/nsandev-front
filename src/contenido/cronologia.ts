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

export type ImagenVista = { src: string; alt: string; posicion?: string; grande?: boolean };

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
  /**
   * Vista previa del enlace principal. Con `imagen.grande`, la imagen va a todo el ancho del
   * tuit, en 16:9 y arriba del sitio (la tarjeta grande de X); sin él, miniatura a un costado.
   * Con `galeria`, `imagen` es la primera foto de un carrusel en ese tamaño grande, seguida
   * por las de `galeria`.
   */
  vista?: { enlace: Enlace; imagen?: ImagenVista; galeria?: ImagenVista[] };
  /** Enlaces secundarios, discretos, al pie (por ejemplo, Discord). */
  extras?: Enlace[];
  oculto?: boolean;
};

/**
 * Tono (0-360) de cada badge, en la cronología y en el perfil. Los que dicen lo mismo con otra
 * palabra comparten tono (Juego y Gaming, Herramienta y Builder, Charla y Orador). Uno sin
 * tono va en gris (como "Finalizado").
 */
export const coloresBadge: Record<string, number> = {
  Poker: 355,
  Charla: 315,
  Orador: 315,
  IA: 290,
  Juego: 260,
  Gaming: 260,
  Herramienta: 225,
  Builder: 225,
  Comunidad: 195,
  Gestión: 165,
  "En producción": 125,
  Ciencia: 80,
  Educación: 50,
  Concurso: 35,
  Deporte: 15,
};

/** Badges del perfil, debajo de la descripción. */
export const badgesPerfil = ["IA", "Gaming", "Ciencia", "Orador", "Builder"];

export const cronologia: ItemCronologia[] = [
  {
    id: "soga",
    tipo: "proyecto",
    nombre: "SoGa",
    logo: "/assets/logos/soga.png",
    texto: "Un juego social 3D en el navegador, ambientado en La Plata. «Si la vida fuera una simulación…»",
    fecha: "2026",
    badges: ["Juego", "En producción"],
    vista: {
      enlace: { href: "https://soga.lol", etiqueta: "soga.lol" },
      imagen: {
        src: "/assets/projects/soga-jacarandas.webp",
        alt: "SoGa: la rambla de la Diagonal 73 de La Plata bajo los jacarandás en flor",
        posicion: "center",
        grande: true,
      },
      galeria: [
        { src: "/assets/projects/soga-catedral.webp", alt: "La Catedral de La Plata en SoGa, con el personaje en la explanada" },
        { src: "/assets/projects/soga-museo-paseo.webp", alt: "El Museo de La Plata entero desde el Paseo del Bosque" },
        { src: "/assets/projects/soga-home-mate.webp", alt: "El inicio de SoGa: el personaje tomando mate en la vereda" },
      ],
    },
    extras: [{ href: "https://discord.gg/z9bENeeb3u", etiqueta: "Discord" }],
  },
  {
    id: "platenzen",
    tipo: "proyecto",
    nombre: "Platenzen",
    logo: "/assets/logos/platenzen.png",
    texto: "Un dashboard de running: el historial de actividad convertido en progreso, objetivos y constancia.",
    fecha: "2026",
    badges: ["Deporte", "Herramienta", "En producción"],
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
      imagen: { src: "/assets/projects/tuxon-web.webp", alt: "Sitio de TutiPoker" },
      galeria: [
        {
          src: "/assets/projects/tuxon-mesa-river.webp",
          alt: "Mesa de Tuxon en el river: el jugador decide entre fold, check o apostar",
        },
        { src: "/assets/projects/tuxon-mesa-flop.webp", alt: "Mesa de Tuxon en el flop, con la racha de decisiones correctas" },
      ],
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
    extras: [{ href: "https://discord.gg/Gfrq4jvFSX", etiqueta: "Discord" }],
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
