import ActividadPlatenzen from "@/components/ActividadPlatenzen";
import ContribucionesGithub from "@/components/ContribucionesGithub";
import CajaContacto from "@/components/CajaContacto";
import Cronologia from "@/components/Cronologia";
import Encabezado from "@/components/Encabezado";
import GrillaGithub from "@/components/GrillaGithub";
import WidgetPlatenzen from "@/components/WidgetPlatenzen";
import { cronologia } from "@/contenido/cronologia";
import { datosPlatenzen, leerFicha } from "@/lib/platenzen";
import styles from "./page.module.css";

// Lo condicional se decide con las variables del servidor: sin configurar, ni se monta.
const hayContacto = Boolean(process.env.CONTACTO_WEBHOOK_URL);

// Las grillas de la sidebar se leen de GitHub y de Platenzen: la página se regenera cada hora.
export const revalidate = 3600;

export default async function Home() {
  const fichaPlatenzen = await leerFicha();
  return (
    <div className={styles.pagina}>
      <main className={styles.principal}>
        <Encabezado />

        <section className={styles.banners} aria-label="Actividad">
          {fichaPlatenzen && <WidgetPlatenzen datos={datosPlatenzen(fichaPlatenzen)} />}
          <GrillaGithub />
        </section>

        {hayContacto && <CajaContacto />}

        <Cronologia items={cronologia} />
      </main>

      <aside className={styles.lateral} aria-label="Actividad">
        <div className={styles.lateralFijo}>
          <ContribucionesGithub />
          {fichaPlatenzen && <ActividadPlatenzen ficha={fichaPlatenzen} />}
        </div>
      </aside>
    </div>
  );
}
