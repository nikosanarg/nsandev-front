"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { DiaGrilla } from "@/lib/dias";
import styles from "./Grilla.module.css";

// Grilla de días como el calendario de GitHub: una columna por semana (la más reciente a la
// derecha) y los días de lunes a domingo de arriba hacia abajo. Las celdas se estiran para
// ocupar todo el ancho disponible. Al pasar el mouse (o tocar, en el celular) aparece la
// leyenda del día en un globo propio: el `title` nativo no se ve en todos lados.

type Props = {
  dias: DiaGrilla[];
  semanas: number;
  tono: "azul" | "naranja";
  titulo: ReactNode;
  href: string;
  etiqueta: string;
};

type Globo = { texto: string; x: number; y: number } | null;

/** Las celdas de las últimas `semanas`, con huecos al principio y al final para cerrar semanas de lunes a domingo. */
function celdas(dias: DiaGrilla[], semanas: number): (DiaGrilla | null)[] {
  if (dias.length === 0) return [];
  const ultimo = new Date(`${dias[dias.length - 1].fecha}T00:00:00Z`);
  const despues = 6 - ((ultimo.getUTCDay() + 6) % 7);
  const total = semanas * 7;
  const lista: (DiaGrilla | null)[] = dias.slice(-(total - despues));
  while (lista.length < total - despues) lista.unshift(null);
  for (let i = 0; i < despues; i++) lista.push(null);
  return lista;
}

export default function Grilla({ dias, semanas, tono, titulo, href, etiqueta }: Props) {
  const [globo, setGlobo] = useState<Globo>(null);
  const [activa, setActiva] = useState<number | null>(null);
  const grilla = useRef<HTMLDivElement>(null);
  const lista = celdas(dias, semanas);
  if (lista.length === 0) return null;

  const mostrar = (i: number, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const x = Math.min(Math.max(r.left + r.width / 2, 100), window.innerWidth - 100);
    setActiva(i);
    setGlobo({ texto: lista[i]!.leyenda, x, y: r.top });
  };
  const ocultar = () => {
    setActiva(null);
    setGlobo(null);
  };

  return (
    <figure className={styles.figura} style={{ "--semanas": semanas } as CSSProperties}>
      <figcaption className={styles.titulo}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {titulo}
        </a>
      </figcaption>
      <div
        ref={grilla}
        className={`${styles.celdas} ${styles[tono]}`}
        role="img"
        aria-label={etiqueta}
        onPointerLeave={(e) => e.pointerType === "mouse" && ocultar()}
      >
        {lista.map((dia, i) =>
          dia ? (
            <i
              key={dia.fecha}
              data-n={dia.nivel}
              className={i === activa ? styles.activa : undefined}
              onPointerEnter={(e) => mostrar(i, e.currentTarget)}
              onClick={(e) => mostrar(i, e.currentTarget)}
            />
          ) : (
            <i key={`hueco-${i}`} className={styles.hueco} />
          ),
        )}
      </div>
      {globo && (
        <span className={styles.globo} role="tooltip" style={{ left: globo.x, top: globo.y }}>
          {globo.texto}
        </span>
      )}
    </figure>
  );
}
