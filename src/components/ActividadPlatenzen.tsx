import Image from "next/image";
import { diasPlatenzen, semanasPlatenzen, type leerFicha } from "@/lib/platenzen";
import GrillaDias, { FilaCeldas } from "./GrillaDias";

type Ficha = NonNullable<Awaited<ReturnType<typeof leerFicha>>>;

const HREF = "https://platenzen.com/hero/nsande";

// Sidebar de escritorio: los últimos 90 días, día por día, en la misma grilla que GitHub con
// otro tono. Al pasar por un día dice qué deporte se hizo, con km y ritmo en running.
export function GrillaPlatenzen({ ficha }: { ficha: Ficha }) {
  return (
    <GrillaDias
      dias={diasPlatenzen(ficha)}
      semanas={14}
      tono="naranja"
      href={HREF}
      etiqueta="Actividad en Platenzen de los últimos 90 días"
      titulo={
        <>
          <Image src="/assets/logos/platenzen.png" alt="" width={14} height={14} />
          Actividad en Platenzen
        </>
      }
    />
  );
}

// Dentro del tuit de Platenzen: una celda por semana con los km sumados.
export function SemanasPlatenzen({ ficha }: { ficha: Ficha }) {
  return (
    <FilaCeldas
      celdas={semanasPlatenzen(ficha)}
      tono="naranja"
      href={HREF}
      etiqueta="Km por semana en Platenzen, últimos 90 días"
      titulo="Km por semana, últimos 90 días"
    />
  );
}
