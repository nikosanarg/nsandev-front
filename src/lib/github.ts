import { hoy, nivelRelativo, nombreSemana, semanas, type CeldaSemana } from "./dias";

// Contribuciones en GitHub por semana, para la grilla de la barra de perfil: 26 semanas (unos
// seis meses), cada una con lo de lunes a domingo sumado. Al pasar por una celda dice cuántas
// hubo esa semana.
//
// Los datos salen de una API pública que resume el calendario del perfil: por día, la cantidad.
// No trae repositorios, así que no se puede filtrar ninguno por error. Se leen en el servidor y
// la página se regenera cada hora (ver `revalidate` en page.tsx). Si no se pueden leer, la
// grilla no se muestra.
const API = "https://github-contributions-api.jogruber.de/v4/nikosanarg?y=last";
const SEMANAS = 26;

function contribuciones(cantidad: number) {
  if (cantidad === 0) return "sin contribuciones";
  return `${cantidad} ${cantidad === 1 ? "contribución" : "contribuciones"}`;
}

export async function leerContribuciones(ahora = new Date()): Promise<CeldaSemana[]> {
  try {
    const res = await fetch(API, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return [];
    const datos: { contributions?: { date: string; count: number }[] } = await res.json();
    const porFecha = new Map<string, number>();
    for (const c of datos.contributions ?? []) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(c.date)) porFecha.set(c.date, Math.max(0, Number(c.count) || 0));
    }
    if (porFecha.size === 0) return [];
    const hasta = hoy(ahora);
    const lista = semanas(SEMANAS, hasta).map((semana) => ({
      semana,
      total: semana.fechas.reduce((suma, f) => suma + (f <= hasta ? porFecha.get(f) ?? 0 : 0), 0),
    }));
    const max = Math.max(0, ...lista.map((s) => s.total));
    return lista.map(({ semana, total }) => ({
      inicio: semana.inicio,
      nivel: nivelRelativo(total, max),
      leyenda: `${nombreSemana(semana, hasta)}: ${contribuciones(total)}`,
    }));
  } catch {
    return [];
  }
}
