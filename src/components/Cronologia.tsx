import type { CSSProperties } from "react";
import Image from "next/image";
import { coloresBadge, type ItemCronologia } from "@/contenido/cronologia";
import styles from "./Cronologia.module.css";

// El tono de cada badge sale de `coloresBadge`; los que comparten nombre comparten color.
function tono(badge: string): CSSProperties {
  const h = coloresBadge[badge];
  return (h === undefined ? { "--s": "0%" } : { "--h": h }) as unknown as CSSProperties;
}

// Cada ítem es un tuit del proyecto: logo, nombre, texto corto, badges y vista previa.
export default function Cronologia({ items }: { items: ItemCronologia[] }) {
  const visibles = items.filter((item) => !item.oculto && item.texto.trim() && item.nombre.trim());
  return (
    <ol className={styles.lista} aria-label="Cronología">
      {visibles.map((item) => {
        const extras = (item.extras ?? []).filter((e) => e.href);
        const vista = item.vista?.enlace.href ? item.vista : null;
        return (
          <li key={item.id}>
            <article className={styles.tuit}>
              {item.logo ? (
                <Image className={styles.avatar} src={item.logo} alt="" width={40} height={40} />
              ) : (
                <span className={styles.inicial} style={tono(item.badges[0])} aria-hidden>
                  {item.nombre[0]}
                </span>
              )}
              <div className={styles.cuerpo}>
                <p className={styles.encabezado}>
                  <span className={styles.nombre}>{item.nombre}</span>
                  {item.fecha && <span className={styles.tenue}>· {item.fecha}</span>}
                </p>
                <p className={styles.texto}>{item.texto}</p>
                <ul className={styles.badges}>
                  {item.badges.map((badge) => (
                    <li key={badge} className={styles.badge} style={tono(badge)}>
                      {badge}
                    </li>
                  ))}
                  {extras.map((e) => (
                    <li key={e.href}>
                      <a className={styles.extra} href={e.href} target="_blank" rel="noopener noreferrer">
                        {e.etiqueta}
                      </a>
                    </li>
                  ))}
                </ul>
                {vista && (
                  <a
                    className={`${styles.vista} ${item.tipo === "evento" ? styles.invertida : ""}`}
                    href={vista.enlace.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {vista.imagen && (
                      <span className={styles.imagen}>
                        <Image
                          src={vista.imagen.src}
                          alt={vista.imagen.alt}
                          fill
                          sizes="96px"
                          style={{ objectFit: "cover", objectPosition: vista.imagen.posicion ?? "top" }}
                        />
                      </span>
                    )}
                    <span className={styles.vistaTexto}>{vista.enlace.etiqueta}</span>
                  </a>
                )}
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
