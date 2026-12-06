# nsan.dev

Sitio personal: perfil, cronología de proyectos y eventos, y actividad (Platenzen y GitHub).
El contenido de la cronología está en `src/contenido/cronologia.ts`; lo de abajo es la
referencia de cada proyecto, de donde salen sus textos.

## Base tecnologica transversal

En la capa frontend trabajo con Next.js, React y TypeScript como base estable para construir interfaces de producto, con styled-components para mantener una UI consistente y flexible. El enrutado y la composicion de experiencia se apoyan en las capacidades nativas del framework para sostener productos que evolucionan rapido.

En la capa de backend, las APIs siguen una arquitectura hexagonal en Node.js + TypeScript, con contratos REST claros por dominio de negocio. La persistencia se resuelve con PostgreSQL en Neon, la autenticacion con Stack Auth y el despliegue de APIs en Railway, lo que me permite mantener un stack coherente entre proyectos sin perder velocidad de entrega.

## Proyectos

### Grupo Kaizen (mundokaizen.org)
Grupo Kaizen es un hub de comunidad para su ecosistema competitivo y social alrededor de Futsal x3 + !elo en Haxball. Resuelve la dispersion entre canales, rankings y operaciones de comunidad, ofreciendo un punto unico para interaccion, visibilidad competitiva y soporte operativo. En este producto se experimento con integraciones comunitarias, combinacion de funcionalidades internas y externas, y flujos de producto conectados a dinamicas reales de una comunidad activa.

### Tuxon Lab (tuxon.pro)
Tuxon Lab es una plataforma de entrenamiento para decisiones de poker 6-max basada en simulaciones reales y feedback inmediato por accion. Resuelve la brecha entre teoria y ejecucion en mesa, ofreciendo al jugador decisiones contextualizadas con criterio de EV, street, posicion y tipo de spot. Tecnologicamente, fue un terreno de experimentacion en integracion front-back para escenarios dinamicos, sincronizacion de estados de sesion y consumo de datos de simulacion con foco en respuesta pedagogica.

### Taboo (taboo.ar)
Taboo es una plataforma comunitaria para publicar consultas, dudas o confesiones en formato publico o anonimo, especialmente util cuando las personas necesitan una respuesta sin exponerse. Resuelve la falta de espacios de conversacion con contexto y seguimiento, ofreciendo un sistema donde conviven el aporte de la comunidad y una respuesta oficial asistida por IA contextual. En este proyecto se experimento fuerte con la convivencia entre engagement social, moderacion y asistencia inteligente, buscando equilibrio entre libertad de expresion y calidad de respuesta.

### Valle Verde (valleverde.ar)
Valle Verde es una plataforma de gestion para una ONG vinculada a cannabis medicinal, pensada para ordenar operacion, trazabilidad y tareas administrativas en un mismo entorno. Resuelve la fragmentacion de procesos internos y la dependencia de planillas/manualidad, ofreciendo paneles por dominio con acceso segmentado por rol. A nivel tecnico, se experimento con modularizacion por areas funcionales, control de permisos en flujo real y consolidacion de formularios operativos con reglas consistentes.

### TutiPoker Academy (tutipoker.com)
TutiPoker Academy convierte el aprendizaje de poker en un recorrido progresivo, con una logica parecida a una academia digital por niveles, lecciones y evaluaciones. Resuelve el problema de estudiar teoria de forma aislada, ofreciendo una experiencia de practica guiada con continuidad y medicion de avance. En este proyecto se experimento con diseno instruccional dentro de una app moderna, gestion de contenido academico desde panel administrativo y experiencia de alumno enfocada en retencion.

### PlatenZen (platenzen.com)
PlatenZen es un dashboard de running que transforma historiales de actividad en una lectura clara de progreso, objetivos y consistencia. Resuelve la falta de continuidad en el entrenamiento cuando los datos existen pero no se traducen en decisiones concretas, ofreciendo visualizaciones accionables y componentes de gamificacion para sostener adherencia. En este proyecto se experimento con modelado de metricas personales, representacion visual orientada a habito y experiencia centrada en progreso acumulativo.

### Sagitar.io
Sagitar.io es un juego/simulador 2D de fisica espacial donde la jugabilidad emerge de gravedad, trayectorias, colisiones y eventos del entorno. Resuelve la clasica separacion entre simulacion y diversion, ofreciendo una experiencia que combina intuicion fisica en tiempo real con dinamica arcade. La experimentacion tecnologica estuvo en el loop de simulacion sobre canvas, el manejo de estados de juego bajo alta variacion y la integracion de audio/controles para sostener inmersion.

### Astrohooks
Astrohooks es una web educativa de astronomia que transforma conceptos abstractos en practica visual e interactiva. Resuelve la dificultad de aprender geometria celeste y calculos asociados solo desde teoria, ofreciendo utilidades de conversion, herramientas de apoyo y representaciones graficas en canvas. En este proyecto se experimento con una mezcla pragmatica de herramientas web para acelerar prototipado educativo y reforzar comprension mediante feedback visual inmediato.

## Nota de integracion en esta web Next
Sagitar.io y Astrohooks quedan incorporados al portfolio como productos listos para integracion de ejecucion dentro de esta misma web. La integracion tecnica de runtime sera realizada por otros agentes en una etapa posterior.

## Ideas a futuro
- **v2 con constelaciones.** Un rediseño del sitio alrededor del cielo estrellado del banner: proyectos o temas
  como estrellas unidas en constelaciones, en la línea de la imagen para compartir (`src/app/opengraph-image.jpg`).
  Idea del dueño, sin diseño ni fecha.
