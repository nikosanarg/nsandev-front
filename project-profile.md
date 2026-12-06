# Project Profile — nsandev-front

**Sitio personal** en nsan.dev: encabezado de perfil, una cronología unificada de proyectos
y eventos, y dos grillas de actividad en la sidebar (GitHub y Platenzen). No es un portfolio comercial ni para recruiters.

> El [`README.md`](README.md) es la **fuente de verdad del contenido de producto**: qué
> hace cada proyecto, qué problema resuelve y qué se experimentó técnicamente en él. No se
> duplica acá.

## Stack

- Next.js + React + TypeScript.
- CSS Modules para los estilos del sitio; `kaizen-lib` para el fondo estrellado.

## Arquitectura

Aplicación Next.js estándar en `src/`. Sin backend propio. La página es estática y se
regenera cada hora (`revalidate` en `src/app/page.tsx`); al regenerarse lee, del lado del
servidor:
- La ficha pública de Platenzen (`src/lib/platenzen.ts`): por día de los últimos 90, lo hecho
  en cada deporte. Va día por día en la sidebar y semana por semana en el tuit de Platenzen;
  si falla, no aparece.
- Las contribuciones de GitHub por día (`src/components/ContribucionesGithub.tsx`), de una
  API pública que no trae repositorios. Si falla, la grilla de la sidebar no aparece.

Una pieza opcional por variable de entorno:
- `CONTACTO_WEBHOOK_URL`: webhook que recibe los mensajes de la caja de contacto como
  `{ content }`. Sin ella, la caja no aparece. Se lee al construir: cambiarla pide un deploy
  nuevo.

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

- Componentes propios con CSS Modules, más `kaizen-lib` (paquete npm compartido con
  otros fronts del usuario: tokens y componentes de UI). Antes de crear un componente o
  token nuevo, revisar si `kaizen-lib/ui` o `kaizen-lib/tokens` ya lo resuelve y usarlo o
  evaluarlo como alternativa — es la invariante "Reutilizar antes de crear" del harness
  aplicada a esta librería puntual.

## Tests

No hay framework de testing configurado. Si una tarea lo necesita, plantealo antes de
introducir uno.

## Control de versiones

Sin reglas propias declaradas. Aplica `commit.md` del harness.

---

## Responsabilidades que no aplican

- `database` — no hay acceso a datos.
- `test` — no hay suite configurada.
