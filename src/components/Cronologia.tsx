import Image from "next/image";
import type { ReactNode } from "react";
import type { ItemCronologia } from "@/contenido/cronologia";
import { Badges, tono } from "./Badge";
import Carrusel from "./Carrusel";
import { IconoDiscord } from "./Iconos";
import styles from "./Cronologia.module.css";

// Cada ítem es un tuit del proyecto: logo, nombre, texto corto, badges y vista previa.
// `adjuntos` agrega algo vivo al tuit de un ítem, por su id (por ejemplo, la actividad de
// Platenzen); va entre los badges y la vista previa.
export default function Cronologia({
  items,
  adjuntos = {},
}: {
  items: ItemCronologia[];
  adjuntos?: Record<string, ReactNode>;
}) {
  const visibles = items.filter((item) => !item.oculto && item.texto.trim() && item.nombre.trim());
  return (
    <ol className={styles.lista} aria-label="Cronología">
      {visibles.map((item) => {
        const extras = (item.extras ?? []).filter((e) => e.href);
        const vista = item.vista?.enlace.href ? item.vista : null;
        const fotos = vista?.imagen ? [vista.imagen, ...(vista.galeria ?? [])] : [];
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
                {(item.badges.length > 0 || extras.length > 0) && (
                  <div className={styles.pie}>
                    <Badges items={item.badges} />
                    {extras.map((e) => (
                      <a key={e.href} className={styles.extra} href={e.href} target="_blank" rel="noopener noreferrer">
                        {e.etiqueta === "Discord" && <IconoDiscord size={14} />}
                        {e.etiqueta}
                      </a>
                    ))}
                  </div>
                )}
                {adjuntos[item.id]}
                {vista && fotos.length > 1 && (
                  // Con varias fotos, el enlace queda sólo en el sitio: botones adentro de un
                  // enlace no son accesibles.
                  <div className={`${styles.vista} ${styles.grande}`}>
                    <Carrusel imagenes={fotos} nombre={item.nombre} />
                    <a className={styles.vistaTexto} href={vista.enlace.href} target="_blank" rel="noopener noreferrer">
                      {vista.enlace.etiqueta}
                    </a>
                  </div>
                )}
                {vista && fotos.length <= 1 && (
                  <a
                    className={[
                      styles.vista,
                      vista.imagen?.grande ? styles.grande : item.tipo === "evento" ? styles.invertida : "",
                    ].join(" ")}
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
                          sizes={vista.imagen.grande ? "(max-width: 600px) 100vw, 600px" : "96px"}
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
