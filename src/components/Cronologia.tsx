import Image from "next/image";
import type { ItemCronologia } from "@/contenido/cronologia";
import styles from "./Cronologia.module.css";

// Cada ítem es un tuit: avatar, encabezado, texto corto y la vista previa de su enlace.
export default function Cronologia({ items }: { items: ItemCronologia[] }) {
  const visibles = items.filter((item) => !item.oculto && item.texto.trim());
  return (
    <ol className={styles.lista} aria-label="Cronología">
      {visibles.map((item) => {
        const cuando = item.fecha || item.estado;
        const extras = (item.extras ?? []).filter((e) => e.href);
        return (
          <li key={item.id}>
            <article className={styles.tuit}>
              <Image className={styles.avatar} src="/avatar.png" alt="" width={40} height={40} />
              <div className={styles.cuerpo}>
                <p className={styles.encabezado}>
                  <span className={styles.nombre}>Nicolás O. Sandobal Mora</span>
                  <span className={styles.tenue}>nsan.dev</span>
                  {cuando && <span className={styles.tenue}>· {cuando}</span>}
                </p>
                <p className={styles.texto}>{item.texto}</p>
                {item.vista.enlace.href && (
                  <a
                    className={`${styles.vista} ${item.tipo === "evento" ? styles.invertida : ""}`}
                    href={item.vista.enlace.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.vista.imagen && (
                      <span className={styles.imagen}>
                        <Image
                          src={item.vista.imagen.src}
                          alt={item.vista.imagen.alt}
                          fill
                          sizes="96px"
                          style={{ objectFit: "cover", objectPosition: item.vista.imagen.posicion ?? "top" }}
                        />
                      </span>
                    )}
                    <span className={styles.vistaTexto}>
                      <span className={styles.tenue}>{item.vista.enlace.etiqueta}</span>
                      <span className={styles.vistaNombre}>{item.vista.nombre}</span>
                    </span>
                  </a>
                )}
                <p className={styles.pie}>
                  <span>{item.categoria}</span>
                  {extras.map((e) => (
                    <a key={e.href} className={styles.extra} href={e.href} target="_blank" rel="noopener noreferrer">
                      {e.etiqueta}
                    </a>
                  ))}
                </p>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
