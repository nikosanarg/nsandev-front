"use client";

import { useState, type ReactNode } from "react";
import type { CeldaSemana } from "@/lib/dias";
import styles from "./Grilla.module.css";

// Una fila de celdas, una por semana de lunes a domingo (la más reciente a la derecha). El
// tamaño de la celda lo decide quien la usa (`--celda`, ver Perfil). Al pasar el mouse (o
// tocar, en el celular) aparece la leyenda de la semana en un globo propio: el `title` nativo
// no se ve en todos lados.

type Props = {
  celdas: CeldaSemana[];
  tono: "azul" | "naranja";
  titulo: ReactNode;
  href: string;
  etiqueta: string;
};

/** `x` es el borde de la celda donde se apoya el globo: el izquierdo si crece hacia la derecha, el derecho si no. */
type Globo = { texto: string; x: number; y: number; haciaLaIzquierda: boolean } | null;

export default function Grilla({ celdas, tono, titulo, href, etiqueta }: Props) {
  const [globo, setGlobo] = useState<Globo>(null);
  const [activa, setActiva] = useState<number | null>(null);
  if (celdas.length === 0) return null;

  const mostrar = (i: number, el: HTMLElement) => {
    // El globo crece hacia el lado con más lugar dentro de la barra, así no se corta en el
    // borde ni queda debajo de la card abierta.
    const r = el.getBoundingClientRect();
    const barra = el.closest("header")?.getBoundingClientRect() ?? { left: 0, right: window.innerWidth };
    const haciaLaIzquierda = r.left + r.width / 2 > (barra.left + barra.right) / 2;
    setActiva(i);
    setGlobo({ texto: celdas[i].leyenda, x: haciaLaIzquierda ? r.right : r.left, y: r.top, haciaLaIzquierda });
  };
  const ocultar = () => {
    setActiva(null);
    setGlobo(null);
  };

  return (
    <figure className={styles.figura}>
      <figcaption className={styles.titulo}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {titulo}
        </a>
      </figcaption>
      <div
        className={`${styles.celdas} ${styles[tono]}`}
        role="img"
        aria-label={etiqueta}
        onPointerLeave={(e) => e.pointerType === "mouse" && ocultar()}
      >
        {celdas.map((celda, i) => (
          <i
            key={celda.inicio}
            data-n={celda.nivel}
            className={i === activa ? styles.activa : undefined}
            onPointerEnter={(e) => mostrar(i, e.currentTarget)}
            onClick={(e) => mostrar(i, e.currentTarget)}
          />
        ))}
      </div>
      {globo && (
        <span
          className={`${styles.globo} ${globo.haciaLaIzquierda ? styles.globoIzquierda : ""}`}
          role="tooltip"
          style={{ left: globo.x, top: globo.y }}
        >
          {globo.texto}
        </span>
      )}
    </figure>
  );
}
