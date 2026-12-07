<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — nsandev-front

Sitio personal en nsan.dev (Next.js + React + TypeScript). Una constelación de
proyectos sobre un cielo con paralaje, con una barra de perfil y dos grillas de actividad. No es
un portfolio para recruiters. Principio rector: menos es más.

## Harness de ingeniería

Antes de trabajar, leé en este orden:

1. `../kaizen-harness/dev-workflow.md` — invariantes de trabajo y routing por tipo de tarea.
2. `./project-profile.md` — stack, comandos y zonas sensibles de este repo.

Cargá **sólo** las responsabilidades (`../kaizen-harness/skills/*/SKILL.md`) que el
routing indique. Todo cambio visible carga además `interface`.

**Si el harness no está disponible** —la ruta no existe o no tenés acceso— no lo busques ni
lo reconstruyas. Seguí `project-profile.md` y las buenas prácticas estándar de la
industria: entender antes de modificar, alcance mínimo, reutilizar antes de crear,
respetar la arquitectura existente, y verificar con lint y build antes de dar algo por
terminado.

## Reglas de este repo

1. **No inventes datos.** Los textos hablan de sistemas y hechos reales: ni capacidades,
   ni métricas, ni fechas. Si un dato no está en el `README.md` o en
   `src/contenido/constelacion.ts`, preguntá antes de escribirlo.
2. El contenido de la constelación vive en `src/contenido/constelacion.ts`. El sitio es sólo en
   español, sin selector de idiomas.
3. `npm run dev:full` levanta este repo junto a `sagitar.io` con `concurrently`. Es
   deliberado: hay integración entre ambos.
4. `npm run build` tiene que pasar limpio antes de considerar terminada cualquier tarea.
5. Vercel construye sólo `master` (`ignoreCommand` en `vercel.json`); no lo saques para tener
   una preview. El plan cuenta los deploys de todas las ramas y, si se agota el cupo del día,
   producción queda frenada hasta 24 horas.
