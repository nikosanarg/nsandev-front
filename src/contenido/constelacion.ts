// Contenido de la constelación: cada proyecto o evento es una estrella y al tocarla abre una
// card con su texto, badges, enlaces, imágenes y, si los hay, sus bundles. Los datos salen de
// lo que ya publicaba el sitio y del README; no se inventan fechas ni datos: lo que no se sabe,
// no se muestra.
//
// El dibujo no es una línea de tiempo: es la historia ramificada que eligió el dueño. Nace en
// Dale Aceptar (abajo a la izquierda), se abre hacia SantanDev, Astrohooks y Sagitario, los dos
// últimos confluyen en Grupo Kaizen, de ahí sale el rombo con Valle Verde, Taboo y TutiPoker, y
// de TutiPoker las ramas de SoGa y Platenzen. De Platenzen baja Repex.
//
// Un ítem con `oculto: true` no aparece hasta que se saque esa línea.

export type Enlace = { href: string; etiqueta: string };

export type Imagen = { src: string; alt: string };

export type Bundle = { nombre: string; href: string; imagen: string };

/**
 * Posición en el cielo, de 0 a 1 dentro del área libre: `x`/`y` en pantallas apaisadas y
 * `px`/`py` en las verticales (celular).
 */
export type Posicion = { x: number; y: number; px: number; py: number };

export type Estrella = {
  id: string;
  nombre: string;
  /** Logo del proyecto. Sin logo, los eventos de YouTube llevan su ícono (`youtube`). */
  logo?: string;
  youtube?: boolean;
  /** Una o dos frases. */
  texto: string;
  /** Año, tal como se muestra. Sin año, no se muestra. */
  fecha?: string;
  /** Badges: los que comparten nombre comparten color (ver `coloresBadge`). */
  badges: string[];
  /** 1: producto en producción (la más brillante); 2: finalizado o abandonado; 3: evento. */
  brillo: 1 | 2 | 3;
  enlaces: Enlace[];
  /**
   * Carrusel de la card. La primera es la imagen para compartir (Open Graph) del sitio del
   * proyecto, copiada en `public/assets/og`; las demás son capturas.
   */
  imagenes?: Imagen[];
  /**
   * Las tres secciones de la card, todas opcionales: lo que no está verificado en el código del
   * proyecto (o dicho por el dueño) no se escribe. `stack`: tecnologías, cortas. `retos`: qué
   * problema real hubo y qué se decidió. `motivacion`: por qué se hizo.
   */
  stack?: string[];
  retos?: string;
  motivacion?: string;
  /** Proyectos viejos servidos desde `public/bundles`: una captura y el enlace para abrirlos. */
  bundles?: Bundle[];
  pos: Posicion;
  oculto?: boolean;
};

/**
 * Tono (0-360) de cada badge, en las cards y en el perfil. Los que dicen lo mismo con otra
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

/** Badges del perfil, en la barra de arriba. */
export const badgesPerfil = ["IA", "Gaming", "Ciencia", "Orador", "Builder"];

export const estrellas: Estrella[] = [
  {
    id: "soga",
    nombre: "SoGa",
    logo: "/assets/logos/soga.png",
    texto: "Un juego social 3D en el navegador, ambientado en La Plata. «Si la vida fuera una simulación…»",
    fecha: "2026",
    badges: ["Juego", "En producción"],
    brillo: 1,
    enlaces: [
      { href: "https://soga.lol", etiqueta: "soga.lol" },
      { href: "https://discord.gg/z9bENeeb3u", etiqueta: "Discord" },
    ],
    imagenes: [
      { src: "/assets/og/soga.webp", alt: "SoGa, la imagen con la que se comparte soga.lol" },
      { src: "/assets/projects/soga-catedral.webp", alt: "La Catedral de La Plata en SoGa, con el personaje en la explanada" },
      { src: "/assets/projects/soga-museo-paseo.webp", alt: "El Museo de La Plata entero desde el Paseo del Bosque" },
      { src: "/assets/projects/soga-home-mate.webp", alt: "El inicio de SoGa: el personaje tomando mate en la vereda" },
    ],
    stack: ["Next.js 16, React 19, TypeScript", "three + react-three-fiber (3D), drei, rapier (colisiones)", "Colyseus (tiempo real), zustand", "styled-components"],
    motivacion: "Me apasionan los videojuegos, los mundos abiertos y los MMORPG. Vi a muchos desarrolladores portar a navegadores los juegos que aman, algo que es ilegal, y quise hacer uno propio y original.",
    retos: "Es el primer proyecto hecho entero por agentes de IA, sin tocar código a mano. El desafío fue orquestar los agentes y llevar el paralelismo al extremo para cubrir tantas áreas a la vez sin errores. El juego manda a la API un resumen anónimo de dispositivo, GPU y FPS, para ver el rendimiento con un mapa de calor. Sin next/font/google: rompió builds de Vercel, así que las fuentes se sirven locales.",
    pos: { x: 0.82, y: 0.06, px: 0.22, py: 0.03 },
  },
  {
    id: "platenzen",
    nombre: "Platenzen",
    logo: "/assets/logos/platenzen.png",
    texto: "Un dashboard de running: el historial de actividad convertido en progreso, objetivos y constancia.",
    fecha: "2026",
    badges: ["Deporte", "Herramienta", "En producción"],
    brillo: 1,
    enlaces: [{ href: "https://platenzen.com", etiqueta: "platenzen.com" }],
    imagenes: [
      { src: "/assets/og/platenzen.webp", alt: "Platenzen: estadísticas de running" },
      { src: "/assets/projects/platenzen.webp", alt: "Platenzen" },
    ],
    stack: ["Next.js 16, React 19, TypeScript", "styled-components, Recharts, three", "API: Node + Express (arquitectura hexagonal), Neon", "Strava OAuth"],
    motivacion: "Quería una herramienta complementaria que muestre lo que Strava y Garmin no muestran. Entendiendo la estructura de sus datos pude crear cosas originales, y mejores que las que ofrecían.",
    retos: "El historial de cada corredor nunca llega a la API: vive en su dispositivo y el front publica sólo lo que ya calculó. El refresh token de Strava vive sólo en una cookie httpOnly. El service worker no toca /api y las navegaciones van a la red primero, para no mostrar números viejos.",
    pos: { x: 0.95, y: 0.54, px: 0.84, py: 0.14 },
  },
  {
    id: "repex",
    nombre: "Repex",
    logo: "/assets/logos/repex.png",
    texto: "Subís la repe de tu partido de fútbol 5 y te la devolvemos con efectos de película: estela, cámara lenta y luces.",
    fecha: "2026",
    badges: ["Deporte", "IA", "En producción"],
    brillo: 1,
    enlaces: [{ href: "https://repex.futbol", etiqueta: "repex.futbol" }],
    imagenes: [{ src: "/assets/og/repex.webp", alt: "Repex: tu gol, como en el cine" }],
    stack: ["Next.js 16, React 19, TypeScript, styled-components", "API: Node + Express (hexagonal), PostgreSQL en Neon, argon2", "Worker en Python: RF-DETR, OpenCV, ffmpeg", "Railway, Vercel"],
    motivacion: "Sale de una necesidad real: juego fútbol 5 con amigos en canchas con repeticiones grabadas y nos las pasamos por WhatsApp. Compartirlas con efectos y cosas locas nos parecía gracioso, y seguro a mucha otra gente también.",
    retos: "Se probó un efecto en blanco y negro y se sacó: la gente miraba eso en vez del gol. Cuentas propias y registro plano, sin mails. El seguimiento de la pelota está ajustado a una repe de prueba y con otra calidad de video puede desviarse.",
    pos: { x: 0.95, y: 0.92, px: 0.88, py: 0.35 },
  },
  {
    id: "tutipoker",
    nombre: "TutiPoker + Tuxon",
    logo: "/assets/logos/tutipoker.png",
    texto: "Una academia de poker por niveles, ahora con Tuxon: entrenar decisiones con feedback en cada mano.",
    fecha: "2025",
    badges: ["Poker", "Educación", "En producción"],
    brillo: 1,
    enlaces: [{ href: "https://tutipoker.com", etiqueta: "tutipoker.com" }],
    imagenes: [
      { src: "/assets/og/tutipoker.webp", alt: "TutiPoker, la imagen con la que se comparte tutipoker.com" },
      { src: "/assets/projects/tuxon-mesa-river.webp", alt: "Mesa de Tuxon en el river: el jugador decide entre fold, check o apostar" },
      { src: "/assets/projects/tuxon-mesa-flop.webp", alt: "Mesa de Tuxon en el flop, con la racha de decisiones correctas" },
    ],
    stack: ["Next.js, React, TypeScript", "styled-components, Redux Toolkit, i18next", "d3-geo y world-atlas (mapas), TanStack Table", "Tuxon: manos simuladas y guardadas en su API"],
    retos: "Tuxon no inventa jugadas: cada mano sale de una simulación guardada, y la interfaz sólo muestra las opciones legales de cada decisión. Si te equivocás, reintentás antes de avanzar, con el EV de la mejor línea. Del lado de la academia, el pago es manual y sin Stripe: se descartó a propósito.",
    motivacion: "El sitio reemplaza el ingreso al club por PDF y WhatsApp: Instagram, web, ClubGG. Tuxon nace de querer entrenar decisiones con feedback medible, no sólo jugar manos.",
    pos: { x: 0.68, y: 0.42, px: 0.48, py: 0.3 },
  },
  {
    id: "valleverde",
    nombre: "Valle Verde",
    logo: "/assets/logos/valleverde.png",
    texto: "La plataforma de gestión de una ONG: paneles por área y acceso por rol.",
    fecha: "2024",
    badges: ["Gestión", "Herramienta", "En producción"],
    brillo: 1,
    enlaces: [{ href: "https://valleverde.ar", etiqueta: "valleverde.ar" }],
    imagenes: [{ src: "/assets/og/valleverde.webp", alt: "Valle Verde, la imagen con la que se comparte valleverde.ar" }],
    stack: ["Next.js, React, TypeScript", "MUI y styled-components, Formik + Yup, Recharts", "Supabase, PWA en /admin", "API propia (valle-verde-api)"],
    retos: "El panel se instala en el celular y sin conexión permite consultar el árbol de Ubicación ya visitado, pero es de sólo lectura: no encola nada para enviar después. Una persona tiene una sola cuenta; ser paciente o parte del equipo son extensiones de esa cuenta. Los roles y categorías siguen lo que exige el estatuto.",
    motivacion: "Valle Verde nació en Río Negro para ofrecer una solución legal y segura para el cannabis medicinal. La plataforma junta en un lugar a asociados, proveedores y equipo.",
    pos: { x: 0.45, y: 0.33, px: 0.2, py: 0.47 },
  },
  {
    id: "mundokaizen",
    nombre: "Grupo Kaizen (haxball)",
    logo: "/assets/logos/mundokaizen.png",
    texto: "La comunidad de Futsal x3 + !elo en Haxball, con sus canales y rankings en un solo lugar.",
    fecha: "2020",
    badges: ["Comunidad", "Juego", "En producción"],
    brillo: 1,
    enlaces: [
      { href: "https://mundokaizen.org", etiqueta: "mundokaizen.org" },
      { href: "https://discord.gg/Gfrq4jvFSX", etiqueta: "Discord" },
    ],
    imagenes: [{ src: "/assets/og/mundokaizen.webp", alt: "MundoKaizen, la imagen con la que se comparte mundokaizen.org" }],
    stack: ["Next.js, React, TypeScript", "styled-components, Redux Toolkit, i18next", "Consume el webserver del grupo; los datos salen de un bot que corre las salas y calcula el ELO"],
    motivacion: "El grupo nace en 2020 y pasó por etapas: empezó como Quarentennials por la pandemia, siguió como Pata Flaca, nuestro club de fútbol real (2020 a 2023), y al morir el club quedó sólo el proyecto web, dedicado a Haxball. Juego desde 2013, lo dejé mucho tiempo, retomé en 2019 y terminé siendo mejor programador que jugador.",
    retos: "Se rehízo la interfaz como V2 (dashboard oscuro estilo esports) y se retiró la V1 completa, sin dejar código ni rutas viejas.",
    pos: { x: 0.34, y: 0.76, px: 0.64, py: 0.69 },
  },
  {
    id: "taboo",
    nombre: "Taboo",
    logo: "/assets/logos/taboo.png",
    texto: "Consultas y confesiones, públicas o anónimas, con la respuesta de la comunidad y una oficial asistida por IA.",
    fecha: "2024",
    badges: ["Comunidad", "Finalizado"],
    brillo: 2,
    enlaces: [],
    stack: ["Next.js 15, React 19, TypeScript", "styled-components, Supabase", "Ranking de comentarios por Wilson Score"],
    motivacion: "Quería hacer lo que fue tusecreto.es, que cerró. Un espacio seguro para liberar secretos y dolores sin miedo al prejuicio ni a la crítica, con un asistente de IA para que nadie quede en cero y al menos escuche una opinión. Además, el desafío de conectar una IA a un proyecto de software.",
    retos: "Los comentarios se rankean por Wilson Score y se renderizan de a poco; cada hilo tiene URL compartible. La respuesta oficial es de IA y se adapta al feedback de la comunidad. La moderación está integrada porque se tocan temas delicados.",
    pos: { x: 0.58, y: 0.86, px: 0.9, py: 0.55 },
  },
  {
    id: "astrohooks",
    nombre: "Astrohooks",
    logo: "/assets/logos/astrohooks.png",
    texto: "Una web educativa de astronomía que transforma conceptos abstractos en práctica visual e interactiva.",
    fecha: "2020",
    badges: ["Ciencia", "Educación", "Finalizado"],
    brillo: 2,
    enlaces: [],
    bundles: [{ nombre: "Astrohooks", href: "/bundles/astrohooks/index.html", imagen: "/assets/projects/astrohooks.webp" }],
    stack: ["HTML, CSS y JavaScript", "Vue 2", "Canvas"],
    retos: "Un error en una conversión o en la geometría celeste le enseña algo falso
    __X__ a quien estudia, así que los cálculos se verifican con casos de valor conocido. Sin bundler ni instalación: se abre index.html y funciona, y por eso el orden de los scripts importa.",
    motivacion: "La hice para complementar mi estudio de astronomía en la UNLP: hice primer año, astronomía general. Por pandemia y falta de tiempo no seguí, pero lo sigo haciendo de hobby y me encanta.",
    pos: { x: 0.2, y: 0.6, px: 0.32, py: 0.8 },
  },
  {
    id: "sagitario",
    nombre: "Sagitario",
    logo: "/assets/logos/sagitario.png",
    texto: "Un juego/simulador 2D de física espacial donde la jugabilidad emerge de gravedad, trayectorias, colisiones y eventos del entorno.",
    fecha: "2019",
    badges: ["Juego", "Ciencia", "Finalizado"],
    brillo: 2,
    enlaces: [],
    bundles: [
      { nombre: "Sagitario", href: "/bundles/sagitario/index.html", imagen: "/assets/projects/sagitario.webp" },
      { nombre: "Sagitar.io", href: "/bundles/sagitar-io/index.html", imagen: "/assets/projects/sagitar-io.webp" },
    ],
    stack: ["JavaScript, jQuery", "Howler (audio), keypress (teclado)"],
    retos: "Llevarlo a multijugador no salió. La gravedad de las estrellas y del agujero negro central afecta a la nave y a las balas. La grilla dinámica muestra cómo la masa deforma el espacio y el contador de tiempo corre más lento cerca de un cuerpo masivo. Si una estrella come suficientes balas explota como supernova.",
    motivacion: "Nació para aprender a manipular el canvas, en una época sin IA. Quedó maduro y me gustó el efecto. Siempre quise llevarlo a un multijugador, pero no me dio el nivel para esa instancia: mis intentos quedaron en pruebas que andaban mal. Nunca lo liberé ni se lo mostré a nadie, es parte de mi repertorio.",
    pos: { x: 0.19, y: 0.94, px: 0.56, py: 0.92 },
  },
  {
    id: "santandev",
    nombre: "SantanDev",
    youtube: true,
    texto: "Charla sobre experimentos A/B: cómo funcionan en el desarrollo web y en sistemas reales.",
    fecha: "2022",
    badges: ["Charla"],
    brillo: 3,
    enlaces: [{ href: "https://www.youtube.com/watch?v=Yxdsu-RWsPc", etiqueta: "youtube.com" }],
    imagenes: [{ src: "https://img.youtube.com/vi/Yxdsu-RWsPc/hqdefault.jpg", alt: "Charla sobre experimentos A/B en SantanDev 2022" }],
    motivacion: "Esta charla es la razón por la que entré a trabajar al Santander, como front y en ciencia de datos: unió esos dos mundos. Me da orgullo haberla dado tan temprano.",
    pos: { x: 0.08, y: 0.4, px: 0.06, py: 0.62 },
  },
  {
    id: "dale-aceptar",
    nombre: "Dale Aceptar",
    youtube: true,
    texto: "Primer puesto, individual avanzado, con JodaloK: un videojuego hecho en Alice. Último año de la secundaria.",
    fecha: "2013",
    badges: ["Concurso", "Juego"],
    brillo: 3,
    enlaces: [{ href: "https://www.youtube.com/watch?v=rAozYkxoGSo", etiqueta: "youtube.com" }],
    imagenes: [{ src: "https://img.youtube.com/vi/rAozYkxoGSo/hqdefault.jpg", alt: "Gameplay de JodaloK, Dale Aceptar 2013" }],
    stack: ["Alice"],
    retos: "Un juego de supervivencia: gente borracha te persigue y hay que aguantar 8 minutos hasta que te rescate la policía. Perdí los archivos y no pude recuperarlos, por eso no hay demo jugable.",
    motivacion: "Fue mi proyecto del último año de secundaria, en un concurso nacional con categoría avanzada para escuelas técnicas. Lo hice individual y gané el primer puesto: una PlayStation 3, un diploma y salir en el diario y las noticias de mi ciudad.",
    pos: { x: 0.03, y: 0.95, px: 0.06, py: 0.9 },
  },
];

/** Las líneas de la constelación. Las que tocan una estrella de brillo 2 o 3 van punteadas. */
export const trazos: [string, string][] = [
  ["dale-aceptar", "santandev"],
  ["dale-aceptar", "astrohooks"],
  ["dale-aceptar", "sagitario"],
  ["astrohooks", "mundokaizen"],
  ["sagitario", "mundokaizen"],
  ["mundokaizen", "valleverde"],
  ["mundokaizen", "taboo"],
  ["valleverde", "tutipoker"],
  ["taboo", "tutipoker"],
  ["tutipoker", "soga"],
  ["tutipoker", "platenzen"],
  ["platenzen", "repex"],
];
