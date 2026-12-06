import { diasPlatenzen, type leerFicha } from "@/lib/platenzen";
import GrillaDias from "./GrillaDias";

type Ficha = NonNullable<Awaited<ReturnType<typeof leerFicha>>>;

// Dentro del tuit de Platenzen: los últimos 90 días en la misma grilla que GitHub, acostada
// y en otro tono. Al pasar por un día dice qué deporte se hizo, con km y ritmo en running.
export default function ActividadPlatenzen({ ficha }: { ficha: Ficha }) {
  return (
    <GrillaDias
      dias={diasPlatenzen(ficha)}
      semanas={14}
      tono="naranja"
      horizontal
      href="https://platenzen.com/hero/nsande"
      etiqueta="Actividad en Platenzen de los últimos 90 días"
      titulo="Últimos 90 días"
    />
  );
}
