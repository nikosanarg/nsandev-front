import { fechaLarga, type DiaGrilla } from "@/components/GrillaDias";

// La ficha pública de Platenzen (platenzen.com/hero/nsande), leída en el servidor. Es la misma
// que ve cualquiera en Platenzen; de ella se usan los 90 días: por día, lo hecho en cada
// deporte, sin horas, nombres de salidas ni mapas. La publica el navegador del dueño cada vez
// que abre Platenzen.
//
// Se regenera con la página (cada hora). Si no se puede leer, la grilla no se muestra.
const FICHA = "https://platenzen.com/api/club/corredores/nsande";
const ZONA = "America/Argentina/Buenos_Aires";
const VENTANA_DIAS = 90;

type Deporte = { actividades: number; distanciaKm: number; segundos: number };

type Ficha = {
  dias90: { date: string; count: number; distance: number; deportes?: Record<string, Deporte> }[];
};

const NOMBRES: Record<string, string> = {
  running: "Running",
  futbol: "Fútbol",
  natacion: "Natación",
  ciclismo: "Ciclismo",
  caminata: "Caminata",
  gimnasio: "Gimnasio",
  otra: "Otra actividad",
};

export async function leerFicha(): Promise<Ficha | null> {
  try {
    const res = await fetch(FICHA, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const ficha = (await res.json())?.data?.ficha as Ficha | undefined;
    if (!ficha || !Array.isArray(ficha.dias90)) return null;
    return ficha;
  } catch {
    return null;
  }
}

const km = (n: number) => n.toLocaleString("es-AR", { maximumFractionDigits: 1 });

function ritmo(segKm: number) {
  const total = Math.round(segKm);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")} /km`;
}

function duracion(segundos: number) {
  const minutos = Math.round(segundos / 60);
  if (minutos < 60) return `${minutos} min`;
  return `${Math.floor(minutos / 60)} h ${String(minutos % 60).padStart(2, "0")} min`;
}

/** Un renglón por deporte: running con km y ritmo, lo que no tiene distancia con su duración. */
function renglones(dia: Ficha["dias90"][number]): string[] {
  if (!dia.deportes) {
    const salidas = `${dia.count} ${dia.count === 1 ? "actividad" : "actividades"}`;
    return [dia.distance > 0 ? `${salidas}, ${km(dia.distance)} km` : salidas];
  }
  return Object.entries(dia.deportes)
    .filter(([, d]) => d && d.actividades > 0)
    .map(([deporte, d]) => {
      const nombre = NOMBRES[deporte] ?? NOMBRES.otra;
      if (d.distanciaKm <= 0) return `${nombre}: ${duracion(d.segundos)}`;
      if (deporte === "running" && d.segundos > 0)
        return `${nombre}: ${km(d.distanciaKm)} km, ${ritmo(d.segundos / d.distanciaKm)}`;
      return `${nombre}: ${km(d.distanciaKm)} km`;
    });
}

/** Del 0 al 4 por km relativos al máximo; con actividad pero sin km, 1. */
function nivel(kmDelPeriodo: number, max: number, actividades: number): number {
  if (actividades <= 0) return 0;
  const ratio = max > 0 ? kmDelPeriodo / max : 0;
  return ratio <= 0.25 ? 1 : ratio <= 0.5 ? 2 : ratio <= 0.75 ? 3 : 4;
}

/** Los días de la ventana, de más viejo a hoy (hoy de Argentina). */
function fechasVentana(ahora: Date): string[] {
  const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: ZONA }).format(ahora);
  return Array.from({ length: VENTANA_DIAS }, (_, i) => {
    const d = new Date(`${hoy}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - (VENTANA_DIAS - 1 - i));
    return d.toISOString().slice(0, 10);
  });
}

/**
 * Los 90 días hasta hoy (hoy de Argentina), también los vacíos. El nivel sigue al mapa de
 * Platenzen: km relativos al día más largo, en cuatro tramos; un día con actividad pero sin
 * km (fútbol, gimnasio) va en el primero.
 */
export function diasPlatenzen(ficha: Ficha, ahora = new Date()): DiaGrilla[] {
  const porFecha = new Map(ficha.dias90.map((d) => [d.date, d]));
  const max = Math.max(0, ...ficha.dias90.map((d) => d.distance));
  return fechasVentana(ahora).map((fecha) => {
    const dia = porFecha.get(fecha);
    if (!dia || dia.count <= 0) return { fecha, nivel: 0, leyenda: `Sin actividad el ${fechaLarga(fecha)}` };
    return {
      fecha,
      nivel: nivel(dia.distance, max, dia.count),
      leyenda: [fechaLarga(fecha), ...renglones(dia)].join("\n"),
    };
  });
}

/**
 * Las semanas de la ventana (de domingo a sábado, como la grilla), de la más vieja a la
 * actual, con los km sumados. La leyenda desglosa por deporte: km donde hay distancia y
 * cantidad de actividades donde no (fútbol, gimnasio).
 */
export function semanasPlatenzen(ficha: Ficha, ahora = new Date()): DiaGrilla[] {
  const porFecha = new Map(ficha.dias90.map((d) => [d.date, d]));
  const semanas: { fecha: string; km: number; actividades: number; deportes: Map<string, Deporte> }[] = [];
  for (const fecha of fechasVentana(ahora)) {
    if (semanas.length === 0 || new Date(`${fecha}T00:00:00Z`).getUTCDay() === 0) {
      semanas.push({ fecha, km: 0, actividades: 0, deportes: new Map() });
    }
    const semana = semanas[semanas.length - 1];
    const dia = porFecha.get(fecha);
    if (!dia || dia.count <= 0) continue;
    semana.km += dia.distance;
    semana.actividades += dia.count;
    for (const [deporte, d] of Object.entries(dia.deportes ?? {})) {
      const previo = semana.deportes.get(deporte) ?? { actividades: 0, distanciaKm: 0, segundos: 0 };
      semana.deportes.set(deporte, {
        actividades: previo.actividades + d.actividades,
        distanciaKm: previo.distanciaKm + d.distanciaKm,
        segundos: previo.segundos + d.segundos,
      });
    }
  }
  const max = Math.max(0, ...semanas.map((s) => s.km));
  return semanas.map((s) => {
    const titulo = `Semana del ${fechaLarga(s.fecha)}`;
    if (s.actividades === 0) return { fecha: s.fecha, nivel: 0, leyenda: `${titulo}\nSin actividad` };
    const actividades = (n: number) => `${n} ${n === 1 ? "actividad" : "actividades"}`;
    const detalle =
      s.deportes.size > 0
        ? [...s.deportes].map(([deporte, d]) => {
            const nombre = NOMBRES[deporte] ?? NOMBRES.otra;
            return d.distanciaKm > 0 ? `${nombre}: ${km(d.distanciaKm)} km` : `${nombre}: ${actividades(d.actividades)}`;
          })
        : [`${actividades(s.actividades)}, ${km(s.km)} km`];
    const total = s.deportes.size > 1 ? [`Total: ${km(s.km)} km`] : [];
    return { fecha: s.fecha, nivel: nivel(s.km, max, s.actividades), leyenda: [titulo, ...detalle, ...total].join("\n") };
  });
}
