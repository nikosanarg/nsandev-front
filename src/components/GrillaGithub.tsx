import { IconoGithub } from "./Iconos";
import styles from "./Widgets.module.css";

// Grilla de contribuciones como imagen externa (ghchart): sin JS ni dependencias.
// Las celdas vacías vienen claras; el filtro de .grilla las invierte para el fondo oscuro,
// por eso el color base es oscuro: invertido queda como el azul claro del sitio.
const SRC = "https://ghchart.rshah.org/24477f/nikosanarg";

export default function GrillaGithub() {
  return (
    <a
      className={`${styles.widget} ${styles.grillaHorizontal}`}
      href="https://github.com/nikosanarg"
      target="_blank"
      rel="noopener noreferrer"
          >
      <span className={styles.titulo}>
        <IconoGithub size={14} />
        Contribuciones en los últimos 6 meses
      </span>
      <span className={styles.recorte}>
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG externo, sin optimización posible */}
        <img
          className={styles.grilla}
          src={SRC}
          alt="Contribuciones en GitHub"
          width={663}
          height={104}
          loading="lazy"
          decoding="async"
        />
      </span>
    </a>
  );
}
