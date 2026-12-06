import { fechaLarga, type DiaGrilla } from "@/components/GrillaDias";

// La ficha pública de Platenzen (platenzen.com/hero/nsande), leída en el servidor. Es la misma
// que ve cualquiera en Platenzen: números agregados y, por día, lo hecho en cada deporte, sin
// horas, nombres de salidas ni mapas. La publica el navegador del dueño cada vez que abre
// Platenzen; la API pone al día la racha y los 90 días al servirla.
//
// Se regenera con la página (cada hora). Si no se puede leer, los widgets no se muestran.
const FICHA = "https://platenzen.com/api/club/corredores/nsande";
const ZONA = "America/Argentina/Buenos_Aires";
const VENTANA_DIAS = 90;

type Deporte = { actividades: number; distanciaKm: number; segundos: number };

type Ficha = {
  totales: { rachaSemanas: number };
  ultimos90: { distanciaKm: number; actividades: number; ritmoSegKm: number | null };
  dias90: { date: string; count: number; distance: number; deportes?: Record<string, Deporte> }[];
};

export type DatoPlatenzen = { etiqueta: string; valor: string };

const NOMBRES: Record<string, string> = {
  running: "Running",
  futbol: "Fútbol",
  natacion: "Natación",
  ciclismo: "Ciclismo",
  caminata: "Caminata",
  gimnasio: "Gimnasio",
  otra: "Otra actividad",
};

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : null);

export async function leerFicha(): Promise<Ficha | null> {
  try {
    const res = await fetch(FICHA, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const ficha = (await res.json())?.data?.ficha as Ficha | undefined;
    if (!ficha || num(ficha.ultimos90?.distanciaKm) === null || !Array.isArray(ficha.dias90)) return null;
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

/** Los números del widget: los mismos que el ranking de Platenzen. */
export function datosPlatenzen(ficha: Ficha): DatoPlatenzen[] {
  const { distanciaKm, actividades, ritmoSegKm } = ficha.ultimos90;
  const datos = [
    { etiqueta: "Km en 90 días", valor: km(Math.round(distanciaKm)) },
    { etiqueta: "Salidas", valor: String(actividades) },
  ];
  if (ritmoSegKm && ritmoSegKm > 0) datos.push({ etiqueta: "Ritmo medio", valor: ritmo(ritmoSegKm) });
  const racha = num(ficha.totales?.rachaSemanas);
  if (racha) datos.push({ etiqueta: "Racha", valor: `${racha} ${racha === 1 ? "semana" : "semanas"}` });
  return datos;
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

/**
 * Los 90 días hasta hoy (hoy de Argentina), también los vacíos. El nivel sigue al mapa de
 * Platenzen: km relativos al día más largo, en cuatro tramos; un día con actividad pero sin
 * km (fútbol, gimnasio) va en el primero.
 */
export function diasPlatenzen(ficha: Ficha, ahora = new Date()): DiaGrilla[] {
  const porFecha = new Map(ficha.dias90.map((d) => [d.date, d]));
  const max = Math.max(0, ...ficha.dias90.map((d) => d.distance));
  const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: ZONA }).format(ahora);
  const dias: DiaGrilla[] = [];
  for (let i = VENTANA_DIAS - 1; i >= 0; i--) {
    const d = new Date(`${hoy}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - i);
    const fecha = d.toISOString().slice(0, 10);
    const dia = porFecha.get(fecha);
    if (!dia || dia.count <= 0) {
      dias.push({ fecha, nivel: 0, leyenda: `Sin actividad el ${fechaLarga(fecha)}` });
      continue;
    }
    const ratio = max > 0 ? dia.distance / max : 0;
    const nivel = ratio <= 0 ? 1 : ratio <= 0.25 ? 1 : ratio <= 0.5 ? 2 : ratio <= 0.75 ? 3 : 4;
    dias.push({ fecha, nivel, leyenda: [fechaLarga(fecha), ...renglones(dia)].join("\n") });
  }
  return dias;
}
