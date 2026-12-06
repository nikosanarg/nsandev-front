import Image from "next/image";
import { diasPlatenzen, type leerFicha } from "@/lib/platenzen";
import GrillaDias from "./GrillaDias";

type Ficha = NonNullable<Awaited<ReturnType<typeof leerFicha>>>;

// Sidebar de escritorio: los últimos 90 días de Platenzen en la misma grilla que GitHub, sólo
// con otro tono. Al pasar por un día dice qué deporte se hizo, con km y ritmo en running.
export default function ActividadPlatenzen({ ficha }: { ficha: Ficha }) {
  return (
    <GrillaDias
      dias={diasPlatenzen(ficha)}
      semanas={14}
      tono="naranja"
      href="https://platenzen.com/hero/nsande"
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
