"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { ImagenVista } from "@/contenido/cronologia";
import styles from "./Cronologia.module.css";

// Varias fotos en el tamaño de la tarjeta grande. No avanza solo: se pasa con las flechas, los
// puntos, el teclado (izquierda y derecha con el foco adentro) o deslizando en mobile, que
// resuelve el scroll-snap nativo. Con `prefers-reduced-motion`, el cambio es sin animación.
export default function Carrusel({ imagenes, nombre }: { imagenes: ImagenVista[]; nombre: string }) {
  const pista = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState(0);

  // La foto actual sale del scroll, así el swipe y los botones comparten un solo estado.
  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const alMover = () => setActual(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", alMover, { passive: true });
    return () => el.removeEventListener("scroll", alMover);
  }, []);

  const ir = (i: number) => {
    const el = pista.current;
    if (!el) return;
    const destino = (i + imagenes.length) % imagenes.length;
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: destino * el.clientWidth, behavior: reducir ? "auto" : "smooth" });
  };

  const alTeclado = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      ir(actual + (e.key === "ArrowRight" ? 1 : -1));
    }
  };

  return (
    <section
      className={styles.carrusel}
      aria-roledescription="carrusel"
      aria-label={`Fotos de ${nombre}`}
      onKeyDown={alTeclado}
    >
      <div ref={pista} className={styles.pista} tabIndex={0} aria-label="Fotos: usá las flechas para pasar">
        {imagenes.map((imagen, i) => (
          <div
            key={imagen.src}
            className={styles.diapositiva}
            role="group"
            aria-roledescription="foto"
            aria-label={`${i + 1} de ${imagenes.length}`}
            aria-hidden={i !== actual}
          >
            <Image
              src={imagen.src}
              alt={imagen.alt}
              fill
              sizes="(max-width: 600px) 100vw, 600px"
              priority={i === 0}
              style={{ objectFit: "cover", objectPosition: imagen.posicion ?? "center" }}
            />
          </div>
        ))}
      </div>
      <button type="button" className={`${styles.flecha} ${styles.anterior}`} onClick={() => ir(actual - 1)} aria-label="Foto anterior">
        ‹
      </button>
      <button type="button" className={`${styles.flecha} ${styles.siguiente}`} onClick={() => ir(actual + 1)} aria-label="Foto siguiente">
        ›
      </button>
      <div className={styles.puntos}>
        {imagenes.map((imagen, i) => (
          <button
            key={imagen.src}
            type="button"
            className={styles.punto}
            onClick={() => ir(i)}
            aria-label={`Foto ${i + 1} de ${imagenes.length}`}
            aria-current={i === actual ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
