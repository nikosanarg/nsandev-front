"use client";

import { useEffect, useRef, useState } from "react";
import type { DatoPlatenzen } from "@/app/api/platenzen/route";
import styles from "./Widgets.module.css";

// Se monta sólo si el resumen de Platenzen está configurado. Pide los datos recién cuando
// entra en pantalla, y mientras no haya datos válidos no ocupa lugar: si falla, no aparece.
export default function WidgetPlatenzen({ compacto = false }: { compacto?: boolean }) {
  const centinela = useRef<HTMLDivElement>(null);
  const [datos, setDatos] = useState<DatoPlatenzen[] | null>(null);

  useEffect(() => {
    const nodo = centinela.current;
    if (!nodo) return;
    let cancelado = false;
    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        observador.disconnect();
        fetch("/api/platenzen")
          .then((r) => (r.status === 200 ? r.json() : null))
          .then((cuerpo) => {
            if (!cancelado && cuerpo?.datos) setDatos(cuerpo.datos);
          })
          .catch(() => {});
      },
      { rootMargin: "200px" },
    );
    observador.observe(nodo);
    return () => {
      cancelado = true;
      observador.disconnect();
    };
  }, []);

  if (!datos) return <div ref={centinela} aria-hidden />;

  return (
    <a
      className={`${styles.widget} ${styles.platenzen} ${compacto ? styles.compacto : ""}`}
      href="https://platenzen.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className={styles.rotulo}>Platenzen</span>
      <dl className={styles.datos}>
        {datos.map((dato) => (
          <div key={dato.etiqueta} className={styles.dato}>
            <dt>{dato.etiqueta}</dt>
            <dd>{dato.valor}</dd>
          </div>
        ))}
      </dl>
    </a>
  );
}
