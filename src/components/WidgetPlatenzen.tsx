import type { DatoPlatenzen } from "@/lib/platenzen";
import styles from "./Widgets.module.css";

// Los números de Platenzen: en mobile, como banner; en la sidebar van dentro de la grilla
// (ver ActividadPlatenzen).
export function DatosPlatenzen({ datos }: { datos: DatoPlatenzen[] }) {
  return (
    <dl className={styles.datos}>
      {datos.map((dato) => (
        <div key={dato.etiqueta} className={styles.dato}>
          <dt>{dato.etiqueta}</dt>
          <dd>{dato.valor}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function WidgetPlatenzen({ datos }: { datos: DatoPlatenzen[] }) {
  return (
    <a
      className={`${styles.widget} ${styles.platenzen} ${styles.compacto}`}
      href="https://platenzen.com/hero/nsande"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className={styles.rotulo}>Platenzen · últimos 90 días</span>
      <DatosPlatenzen datos={datos} />
    </a>
  );
}
