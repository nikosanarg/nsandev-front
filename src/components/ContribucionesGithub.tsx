import { IconoGithub } from "./Iconos";
import styles from "./ContribucionesGithub.module.css";

// Grilla de contribuciones de los últimos 6 meses en vertical, para la sidebar de escritorio:
// una fila por semana, la más reciente arriba, y los días de izquierda a derecha. Al pasar por
// una celda dice cuántas contribuciones hubo ese día, como en GitHub.
//
// Los datos salen de una API pública que resume el calendario del perfil: por día, la cantidad
// y el nivel (0 a 4). No trae repositorios, así que no se puede filtrar ninguno por error. Se
// leen en el servidor y la página se regenera cada hora (ver `revalidate` en page.tsx). Si no
// se pueden leer, el widget no se muestra.
const API = "https://github-contributions-api.jogruber.de/v4/nikosanarg?y=last";
const SEMANAS = 26;
const MESES = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];
const MESES_LARGOS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];
const DIAS = ["D", "L", "M", "M", "J", "V", "S"];

type Dia = { fecha: Date; cantidad: number; nivel: number };
type Semana = { mes: string; dias: (Dia | null)[] };

async function leerDias(): Promise<Dia[]> {
  try {
    const res = await fetch(API, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const datos: {
      contributions?: { date: string; count: number; level: number }[];
    } = await res.json();
    return (datos.contributions ?? [])
      .filter((c) => /^\d{4}-\d{2}-\d{2}$/.test(c.date))
      .map((c) => ({
        fecha: new Date(`${c.date}T00:00:00Z`),
        cantidad: Math.max(0, Number(c.count) || 0),
        nivel: Math.min(4, Math.max(0, Number(c.level) || 0)),
      }))
      .sort((a, b) => a.fecha.getTime() - b.fecha.getTime());
  } catch {
    return [];
  }
}

// Agrupa por semana (de domingo a sábado). La semana donde empieza un mes lleva su nombre.
function agrupar(dias: Dia[]): Semana[] {
  const semanas: Semana[] = [];
  let actual: Semana | null = null;
  for (const dia of dias) {
    if (!actual || dia.fecha.getUTCDay() === 0) {
      actual = { mes: "", dias: Array(7).fill(null) };
      semanas.push(actual);
    }
    actual.dias[dia.fecha.getUTCDay()] = dia;
    if (dia.fecha.getUTCDate() === 1)
      actual.mes = MESES[dia.fecha.getUTCMonth()];
  }
  return semanas;
}

function leyenda({ fecha, cantidad }: Dia) {
  const cuando = `el ${fecha.getUTCDate()} de ${MESES_LARGOS[fecha.getUTCMonth()]}`;
  if (cantidad === 0) return `Sin contribuciones ${cuando}`;
  return `${cantidad} ${cantidad === 1 ? "contribución" : "contribuciones"} ${cuando}`;
}

export default async function ContribucionesGithub() {
  // Las últimas 26 semanas, con la más reciente arriba.
  const semanas = agrupar(await leerDias())
    .slice(-SEMANAS)
    .reverse();
  if (semanas.length === 0) return null;
  return (
    <a
      className={styles.widget}
      href="https://github.com/nikosanarg"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contribuciones en GitHub de los últimos 6 meses"
    >
      <span className={styles.titulo}>
        <IconoGithub size={14} />
        Contribuciones en los últimos 6 meses
      </span>
      <span className={styles.grilla}>
        <span />
        {DIAS.map((d, i) => (
          <span key={i} className={styles.dia} aria-hidden>
            {d}
          </span>
        ))}
        {semanas.map((semana, i) => {
          // La fila de arriba dice de qué mes es, salvo que ese mes ya tenga su fila abajo.
          const ultimo = semana.dias.findLast(Boolean);
          const delMes = ultimo ? MESES[ultimo.fecha.getUTCMonth()] : "";
          const mes =
            semana.mes ||
            (i === 0 && !semanas.some((s) => s.mes === delMes) ? delMes : "");
          return [
            <span key={`m${i}`} className={styles.mes} aria-hidden>
              {mes}
            </span>,
            ...semana.dias.map((dia, j) =>
              dia ? (
                <span
                  key={`d${i}-${j}`}
                  className={styles.celda}
                  data-nivel={dia.nivel}
                  data-leyenda={leyenda(dia)}
                />
              ) : (
                <span key={`v${i}-${j}`} />
              ),
            ),
          ];
        })}
      </span>
      <span className={styles.leyenda} aria-hidden>
        Menos
        {[0, 1, 2, 3, 4].map((n) => (
          <span key={n} className={styles.celda} data-nivel={n} />
        ))}
        Más
      </span>
    </a>
  );
}
