// Un día de las grillas de actividad (GitHub y Platenzen): fecha `YYYY-MM-DD`, nivel de 0 a 4
// y la leyenda que aparece al pasar por la celda (puede tener varias líneas).
export type DiaGrilla = { fecha: string; nivel: number; leyenda: string };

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

/** "4 de diciembre", para las leyendas. `fecha` es `YYYY-MM-DD`. */
export function fechaLarga(fecha: string): string {
  const d = new Date(`${fecha}T00:00:00Z`);
  return `${d.getUTCDate()} de ${MESES[d.getUTCMonth()]}`;
}
