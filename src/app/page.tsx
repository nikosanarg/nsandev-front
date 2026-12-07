import Perfil from "@/components/Perfil";
import Universo from "@/components/Universo";
import { estrellas, trazos } from "@/contenido/constelacion";
import { leerContribuciones } from "@/lib/github";
import { semanasPlatenzen, leerFicha } from "@/lib/platenzen";

// Las grillas de la barra de perfil se leen de GitHub y de Platenzen: la página se regenera cada hora.
export const revalidate = 3600;

export default async function Home() {
  const [github, ficha] = await Promise.all([leerContribuciones(), leerFicha()]);
  const visibles = estrellas.filter((e) => !e.oculto);
  return (
    <main>
      <Universo
        estrellas={visibles}
        trazos={trazos.filter(([a, b]) => visibles.some((e) => e.id === a) && visibles.some((e) => e.id === b))}
        perfil={<Perfil github={github} platenzen={ficha ? semanasPlatenzen(ficha) : null} />}
      />
    </main>
  );
}
