import Image from "next/image";
import type { ItemCronologia } from "@/contenido/cronologia";
import styles from "./Cronologia.module.css";

export default function Cronologia({ items }: { items: ItemCronologia[] }) {
  const visibles = items.filter((item) => !item.oculto && item.texto.trim());
  return (
    <ol className={styles.lista} aria-label="Cronología">
      {visibles.map((item) => (
        <li key={item.id}>
          <article className={`${styles.card} ${item.tipo === "evento" ? styles.invertida : ""}`}>
            {item.imagen && (
              <div className={styles.imagen}>
                <Image
                  src={item.imagen.src}
                  alt={item.imagen.alt}
                  fill
                  sizes="(max-width: 600px) 112px, 200px"
                  style={{ objectFit: "cover", objectPosition: item.imagen.posicion ?? "top" }}
                />
              </div>
            )}
            <div className={styles.cuerpo}>
              <p className={styles.texto}>{item.texto}</p>
              <ul className={styles.meta}>
                {item.fecha && <li className={styles.chip}>{item.fecha}</li>}
                <li className={styles.chip}>{item.categoria}</li>
                {item.estado && <li className={styles.chip}>{item.estado}</li>}
                {item.enlaces.filter((enlace) => enlace.href).map((enlace) => (
                  <li key={enlace.href}>
                    <a className={styles.enlace} href={enlace.href} target="_blank" rel="noopener noreferrer">
                      {enlace.etiqueta}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
