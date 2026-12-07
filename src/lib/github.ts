import { fechaLarga, type DiaGrilla } from "./dias";

// Contribuciones en GitHub por día, para la grilla de la barra de perfil. Al pasar por una
// celda dice cuántas hubo ese día, como en GitHub.
//
// Los datos salen de una API pública que resume el calendario del perfil: por día, la cantidad
// y el nivel (0 a 4). No trae repositorios, así que no se puede filtrar ninguno por error. Se
// leen en el servidor y la página se regenera cada hora (ver `revalidate` en page.tsx). Si no
// se pueden leer, la grilla no se muestra.
const API = "https://github-contributions-api.jogruber.de/v4/nikosanarg?y=last";

function leyenda(fecha: string, cantidad: number) {
  if (cantidad === 0) return `${fechaLarga(fecha)}: sin contribuciones`;
  return `${fechaLarga(fecha)}: ${cantidad} ${cantidad === 1 ? "contribución" : "contribuciones"}`;
}

export async function leerContribuciones(): Promise<DiaGrilla[]> {
  try {
    const res = await fetch(API, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return [];
    const datos: { contributions?: { date: string; count: number; level: number }[] } = await res.json();
    return (datos.contributions ?? [])
      .filter((c) => /^\d{4}-\d{2}-\d{2}$/.test(c.date))
      .map((c) => {
        const cantidad = Math.max(0, Number(c.count) || 0);
        return {
          fecha: c.date,
          nivel: Math.min(4, Math.max(0, Number(c.level) || 0)),
          leyenda: leyenda(c.date, cantidad),
        };
      });
  } catch {
    return [];
  }
}
