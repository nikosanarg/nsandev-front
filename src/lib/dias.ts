// Las grillas de actividad (GitHub y Platenzen) muestran una celda por semana, de lunes a
// domingo, con lo de esos siete días sumado. La última es la semana en curso.

/** Una celda: el lunes que la abre (`YYYY-MM-DD`), nivel de 0 a 4 y la leyenda del globo (puede tener varias líneas). */
export type CeldaSemana = { inicio: string; nivel: number; leyenda: string };

/** Una semana de lunes a domingo, con sus siete fechas. */
export type Semana = { inicio: string; fechas: string[] };

const MESES = [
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

const ZONA = "America/Argentina/Buenos_Aires";

const fecha = (d: Date) => d.toISOString().slice(0, 10);
const utc = (f: string) => new Date(`${f}T00:00:00Z`);

/** Hoy en Argentina, `YYYY-MM-DD`. */
export function hoy(ahora = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: ZONA }).format(ahora);
}

/** Las últimas `cantidad` semanas hasta la que contiene `hasta`, de la más vieja a la actual. */
export function semanas(cantidad: number, hasta: string): Semana[] {
  const lunes = utc(hasta);
  lunes.setUTCDate(lunes.getUTCDate() - ((lunes.getUTCDay() + 6) % 7));
  return Array.from({ length: cantidad }, (_, i) => {
    const inicio = new Date(lunes);
    inicio.setUTCDate(inicio.getUTCDate() - 7 * (cantidad - 1 - i));
    const fechas = Array.from({ length: 7 }, (_, d) => {
      const dia = new Date(inicio);
      dia.setUTCDate(dia.getUTCDate() + d);
      return fecha(dia);
    });
    return { inicio: fechas[0], fechas };
  });
}

/** "Semana del 1 al 7 de diciembre", "Semana del 24 de noviembre al 30 de noviembre"... y "(en curso)" si incluye `hasta`. */
export function nombreSemana(semana: Semana, hasta: string): string {
  const a = utc(semana.fechas[0]);
  const b = utc(semana.fechas[6]);
  const desde = a.getUTCMonth() === b.getUTCMonth() ? `${a.getUTCDate()}` : `${a.getUTCDate()} de ${MESES[a.getUTCMonth()]}`;
  const actual = semana.fechas.includes(hasta) ? " (en curso)" : "";
  return `Semana del ${desde} al ${b.getUTCDate()} de ${MESES[b.getUTCMonth()]}${actual}`;
}

/** Del 0 al 4 según el valor relativo al máximo, en cuatro tramos; sin nada, 0. */
export function nivelRelativo(valor: number, max: number): number {
  if (valor <= 0) return 0;
  const ratio = max > 0 ? valor / max : 0;
  return ratio <= 0.25 ? 1 : ratio <= 0.5 ? 2 : ratio <= 0.75 ? 3 : 4;
}
