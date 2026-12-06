import type { ReactNode } from "react";
import styles from "./GrillaDias.module.css";

// Grilla de días, como el calendario de GitHub. De pie (en la sidebar): una fila por semana,
// la más reciente arriba, los días de domingo a sábado de izquierda a derecha y el mes a la
// izquierda. Acostada (`horizontal`, dentro de un tuit): una columna por semana, la más reciente
// a la derecha, y el mes arriba. Cada celda tiene un nivel de 0 a 4 y, al pasar el mouse,
// su leyenda. La usan GitHub y Platenzen; los datos los arma cada uno.

export type DiaGrilla = { fecha: string; nivel: number; leyenda: string };

const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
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

/** "4 de diciembre", para las leyendas. `fecha` es `YYYY-MM-DD`. */
export function fechaLarga(fecha: string): string {
  const d = aFecha(fecha);
  return `${d.getUTCDate()} de ${MESES_LARGOS[d.getUTCMonth()]}`;
}

const aFecha = (fecha: string) => new Date(`${fecha}T00:00:00Z`);

type Semana = { mes: string; dias: (DiaGrilla | null)[] };

// Agrupa por semana (de domingo a sábado). La semana donde empieza un mes lleva su nombre.
function agrupar(dias: DiaGrilla[]): Semana[] {
  const semanas: Semana[] = [];
  let actual: Semana | null = null;
  for (const dia of [...dias].sort((a, b) => a.fecha.localeCompare(b.fecha))) {
    const d = aFecha(dia.fecha);
    if (!actual || d.getUTCDay() === 0) {
      actual = { mes: "", dias: Array(7).fill(null) };
      semanas.push(actual);
    }
    actual.dias[d.getUTCDay()] = dia;
    if (d.getUTCDate() === 1) actual.mes = MESES[d.getUTCMonth()];
  }
  return semanas;
}

type Props = {
  /** Todos los días del período, también los vacíos (nivel 0). */
  dias: DiaGrilla[];
  /** Cuántas semanas mostrar, contando desde la más reciente. */
  semanas: number;
  titulo: ReactNode;
  etiqueta: string;
  href: string;
  tono: "azul" | "naranja";
  horizontal?: boolean;
  /** Lo que va entre el título y la grilla. */
  children?: ReactNode;
};

export default function GrillaDias({
  dias,
  semanas: cuantas,
  titulo,
  etiqueta,
  href,
  tono,
  horizontal = false,
  children,
}: Props) {
  const recientes = agrupar(dias).slice(-cuantas);
  // De pie, la más reciente va arriba; acostada, a la derecha.
  const semanas = horizontal ? recientes : [...recientes].reverse();
  if (semanas.length === 0) return null;
  return (
    <a
      className={`${styles.widget} ${styles[tono]} ${horizontal ? styles.horizontal : ""}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={etiqueta}
    >
      <span className={styles.titulo}>{titulo}</span>
      {children}
      <span className={styles.grilla}>
        <span />
        {DIAS.map((d, i) => (
          <span key={i} className={styles.dia} aria-hidden>
            {d}
          </span>
        ))}
        {semanas.map((semana, i) => {
          // La primera semana que se dibuja dice de qué mes es, salvo que ese mes ya tenga la
          // suya más adelante.
          const ultimo = semana.dias.findLast(Boolean);
          const delMes = ultimo ? MESES[aFecha(ultimo.fecha).getUTCMonth()] : "";
          const mes = semana.mes || (i === 0 && !semanas.some((s) => s.mes === delMes) ? delMes : "");
          return [
            <span key={`m${i}`} className={styles.mes} aria-hidden>
              {mes}
            </span>,
            ...semana.dias.map((dia, j) =>
              dia ? (
                <span
                  key={dia.fecha}
                  className={styles.celda}
                  data-nivel={dia.nivel}
                  data-leyenda={dia.leyenda}
                />
              ) : (
                <span key={`v${i}-${j}`} />
              ),
            ),
          ];
        })}
      </span>
    </a>
  );
}
