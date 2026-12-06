import ContribucionesGithub from "@/components/ContribucionesGithub";
import CajaContacto from "@/components/CajaContacto";
import Cronologia from "@/components/Cronologia";
import Encabezado from "@/components/Encabezado";
import GrillaGithub from "@/components/GrillaGithub";
import WidgetPlatenzen from "@/components/WidgetPlatenzen";
import { cronologia } from "@/contenido/cronologia";
import styles from "./page.module.css";

// Lo condicional se decide con las variables del servidor: sin configurar, ni se monta.
const hayPlatenzen = Boolean(process.env.PLATENZEN_RESUMEN_URL);
const hayContacto = Boolean(process.env.CONTACTO_WEBHOOK_URL);

// La grilla de contribuciones de la sidebar se lee de GitHub: la página se regenera cada hora.
export const revalidate = 3600;

export default function Home() {
  return (
    <div className={styles.pagina}>
      <main className={styles.principal}>
        <Encabezado />

        <section className={styles.banners} aria-label="Actividad">
          {hayPlatenzen && <WidgetPlatenzen compacto />}
          <GrillaGithub />
        </section>

        {hayContacto && <CajaContacto />}

        <Cronologia items={cronologia} />
      </main>

      <aside className={styles.lateral} aria-label="Actividad">
        <div className={styles.lateralFijo}>
          {hayPlatenzen && <WidgetPlatenzen />}
          <ContribucionesGithub />
        </div>
      </aside>
    </div>
  );
}
