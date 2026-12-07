import { hoy, nivelRelativo, nombreSemana, semanas, type CeldaSemana } from "./dias";

// La ficha pública de Platenzen (platenzen.com/hero/nsande), leída en el servidor. Es la misma
// que ve cualquiera en Platenzen; de ella se usan los 90 días: por día, lo hecho en cada
// deporte, sin horas, nombres de salidas ni mapas. La grilla los agrupa en 13 semanas de lunes
// a domingo. La publica el navegador del dueño cada vez
// que abre Platenzen.
//
// Se regenera con la página (cada hora). Si no se puede leer, la grilla de la barra de perfil
// no se muestra.
const FICHA = "https://platenzen.com/api/club/corredores/nsande";
const VENTANA_DIAS = 90;
const SEMANAS = 13;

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

// La API a veces tarda en despertar: un fallo deja la página sin la grilla hasta la próxima
// regeneración (una hora), así que se reintenta una vez antes de darla por perdida.
async function intentar(): Promise<Ficha | null> {
  try {
    const res = await fetch(FICHA, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const ficha = (await res.json())?.data?.ficha as Ficha | undefined;
    if (!ficha || !Array.isArray(ficha.dias90)) return null;
    return ficha;
  } catch {
    return null;
  }
}

export async function leerFicha(): Promise<Ficha | null> {
  return (await intentar()) ?? (await intentar());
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

type Dia = Ficha["dias90"][number];

/** Lo de varios días sumado por deporte; los días sin el detalle por deporte van aparte. */
function sumar(dias: Dia[]) {
  const deportes = new Map<string, Deporte>();
  const sinDetalle = { actividades: 0, distanciaKm: 0 };
  for (const dia of dias) {
    if (!dia.deportes) {
      sinDetalle.actividades += dia.count;
      sinDetalle.distanciaKm += dia.distance;
      continue;
    }
    for (const [deporte, d] of Object.entries(dia.deportes)) {
      if (!d || d.actividades <= 0) continue;
      const total = deportes.get(deporte) ?? { actividades: 0, distanciaKm: 0, segundos: 0 };
      total.actividades += d.actividades;
      total.distanciaKm += d.distanciaKm;
      total.segundos += d.segundos;
      deportes.set(deporte, total);
    }
  }
  return { deportes, sinDetalle };
}

/** Un renglón por deporte: running con km y ritmo, lo que no tiene distancia con su duración. */
function renglones({ deportes, sinDetalle }: ReturnType<typeof sumar>): string[] {
  const lista = [...deportes].map(([deporte, d]) => {
    const nombre = NOMBRES[deporte] ?? NOMBRES.otra;
    if (d.distanciaKm <= 0) return `${nombre}: ${duracion(d.segundos)}`;
    if (deporte === "running" && d.segundos > 0)
      return `${nombre}: ${km(d.distanciaKm)} km, ${ritmo(d.segundos / d.distanciaKm)}`;
    return `${nombre}: ${km(d.distanciaKm)} km`;
  });
  if (sinDetalle.actividades > 0) {
    const salidas = `${sinDetalle.actividades} ${sinDetalle.actividades === 1 ? "actividad" : "actividades"}`;
    lista.push(sinDetalle.distanciaKm > 0 ? `${salidas}, ${km(sinDetalle.distanciaKm)} km` : salidas);
  }
  return lista;
}

/**
 * Las 13 semanas hasta la actual (hoy de Argentina), también las vacías, con lo de los 90 días
 * de la ficha. El nivel sigue al mapa de Platenzen: km relativos a la semana con más km, en
 * cuatro tramos; una semana con actividad pero sin km (fútbol, gimnasio) va en el primero.
 */
export function semanasPlatenzen(ficha: Ficha, ahora = new Date()): CeldaSemana[] {
  const hasta = hoy(ahora);
  const desde = new Date(`${hasta}T00:00:00Z`);
  desde.setUTCDate(desde.getUTCDate() - (VENTANA_DIAS - 1));
  const primero = desde.toISOString().slice(0, 10);
  const porFecha = new Map(
    ficha.dias90.filter((d) => d.date >= primero && d.date <= hasta && d.count > 0).map((d) => [d.date, d]),
  );
  const lista = semanas(SEMANAS, hasta).map((semana) => {
    const dias = semana.fechas.map((f) => porFecha.get(f)).filter((d): d is Dia => Boolean(d));
    return {
      semana,
      dias,
      km: dias.reduce((suma, d) => suma + d.distance, 0),
      actividades: dias.reduce((suma, d) => suma + d.count, 0),
    };
  });
  const max = Math.max(0, ...lista.map((s) => s.km));
  return lista.map(({ semana, dias, km: kmSemana, actividades }) => {
    const nombre = nombreSemana(semana, hasta);
    if (actividades <= 0) return { inicio: semana.inicio, nivel: 0, leyenda: `${nombre}: sin actividad` };
    return {
      inicio: semana.inicio,
      nivel: Math.max(1, nivelRelativo(kmSemana, max)),
      leyenda: [nombre, ...renglones(sumar(dias))].join("\n"),
    };
  });
}
