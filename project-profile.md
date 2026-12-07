# Project Profile — nsandev-front

**Sitio personal** en nsan.dev: una constelación de proyectos sobre un cielo con paralaje,
una barra de perfil arriba con dos grillas de actividad (GitHub y Platenzen) y una card
lateral con el detalle de cada estrella. No es un portfolio comercial ni para recruiters.

> El [`README.md`](README.md) es la **fuente de verdad del contenido de producto**: qué
> hace cada proyecto, qué problema resuelve y qué se experimentó técnicamente en él. No se
> duplica acá.

## Stack

- Next.js + React + TypeScript.
- CSS Modules para los estilos del sitio; el cielo es un canvas propio (`src/components/cielo.ts`).

## Arquitectura

Aplicación Next.js estándar en `src/`. Sin backend propio. La página es estática y se
regenera cada hora (`revalidate` en `src/app/page.tsx`); al regenerarse lee, del lado del
servidor:
- La ficha pública de Platenzen (`src/lib/platenzen.ts`): por día de los últimos 90, lo hecho
  en cada deporte. Va día por día en la barra de perfil; si falla, no aparece.
- Las contribuciones de GitHub por día (`src/lib/github.ts`), de una API pública que no trae
  repositorios. Si falla, la grilla no aparece.

El contenido (estrellas, trazos, posiciones horizontal y vertical) vive en
`src/contenido/constelacion.ts`. La primera imagen de cada proyecto es su imagen OG
(`public/assets/og/`), la misma que se ve al compartirlo. `/bundles/:nombre` redirige a su
`index.html` (`next.config.ts`) para que los bundles resuelvan sus rutas relativas.

---

## Comandos

| Propósito | Comando |
|---|---|
| Lint | `npm run lint` |
| Build | `npm run build` |
| Tests | no hay suite configurada |
| Suite de verificación antes de cerrar | `npm run lint && npm run build` |
| Levantar local | `npm run dev` |
| Levantar en 3001 | `npm run dev:portfolio` |
| Levantar junto a sagitar.io | `npm run dev:full` (concurrently: monolito + portfolio) |

`npm run dev:sagitar-io` levanta el repo hermano `../sagitar.io`. Requiere que exista como
checkout hermano.

## Convenciones propias

- Sólo español, sin i18n.
- Los textos se derivan del README o del contenido ya publicado, no se improvisan.

## Zonas sensibles

- **Datos reales.** Las descripciones hablan de sistemas y hechos reales: no inventar
  capacidades, métricas, fechas ni clientes. Si un dato no está en el README,
  preguntá antes de escribirlo.
- La integración con `sagitar.io` vía `dev:full` es deliberada. No la rompas al reorganizar
  scripts.

---

## Interfaz

- Componentes propios con CSS Modules. `kaizen-lib` sigue en `package.json` pero desde la
  v2 el sitio no la usa; antes de crear un componente o token nuevo, revisar si
  `kaizen-lib/ui` o `kaizen-lib/tokens` ya lo resuelve.

## Tests

No hay framework de testing configurado. Si una tarea lo necesita, plantealo antes de
introducir uno.

## Control de versiones

Sin reglas propias declaradas. Aplica `commit.md` del harness.

---

## Responsabilidades que no aplican

- `database` — no hay acceso a datos.
- `test` — no hay suite configurada.
