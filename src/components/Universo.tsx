"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Estrella } from "@/contenido/constelacion";
import { tono } from "./Badge";
import { IconoYoutube } from "./Iconos";
import { estrellasSueltas, pintarCuadro, pintarFondo } from "./cielo";
import styles from "./Universo.module.css";

// La página entera: el cielo de fondo (canvas), la barra de perfil arriba, la constelación de
// proyectos y la card que se abre al tocar una estrella (a la derecha en pantallas anchas,
// desde abajo en el celular).
//
// Paralaje: con el mouse, el fondo se corre poco, las estrellas sueltas según su profundidad y
// la constelación es la capa de adelante. Se mueve fuera de React (un requestAnimationFrame que
// escribe transformaciones), así que mover el mouse no re-renderiza nada. Con "reducir
// movimiento" del sistema, todo queda quieto.

type Props = { estrellas: Estrella[]; trazos: [string, string][]; perfil: ReactNode };

type Medidas = { ancho: number; alto: number; arriba: number };

// Si la barra de perfil quedó plegada, se recuerda en este navegador. Se lee como store externo
// (sin setState en un efecto); sin acceso al almacenamiento, vale sólo mientras dure la página.
const CLAVE_PLEGADO = "nsan:perfil-plegado";
const EVENTO_PLEGADO = "nsan:perfil-plegado";
let plegadoEnMemoria = false;
function leerPlegado() {
  try {
    return localStorage.getItem(CLAVE_PLEGADO) === "1";
  } catch {
    return plegadoEnMemoria;
  }
}
function guardarPlegado(valor: boolean) {
  plegadoEnMemoria = valor;
  try {
    localStorage.setItem(CLAVE_PLEGADO, valor ? "1" : "0");
  } catch {
    // Sin almacenamiento: no se recuerda entre visitas, pero la barra igual se pliega.
  }
  window.dispatchEvent(new Event(EVENTO_PLEGADO));
}
function suscribirPlegado(avisar: () => void) {
  window.addEventListener(EVENTO_PLEGADO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO_PLEGADO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

/** Ancho mínimo para abrir la card al costado y empezar con SoGa abierta. */
const ANCHO_ESCRITORIO = 700;
/** Lo que ocupa la card abierta a la derecha, más aire. */
const ANCHO_CARD = 490;

// Las medidas de la pantalla y de la barra de perfil, leídas como un store externo: así cada
// cambio de tamaño re-renderiza la constelación sin un setState dentro de un efecto.
let medidas = "";
function suscribir(avisar: () => void) {
  const perfil = document.getElementById("perfil");
  const ro = new ResizeObserver(avisar);
  if (perfil) ro.observe(perfil);
  window.addEventListener("resize", avisar);
  return () => {
    ro.disconnect();
    window.removeEventListener("resize", avisar);
  };
}
function leerMedidas() {
  const arriba = Math.round(document.getElementById("perfil")?.getBoundingClientRect().bottom ?? 0);
  medidas = `${window.innerWidth},${window.innerHeight},${arriba}`;
  return medidas;
}

function posiciones(estrellas: Estrella[], m: Medidas, conCard: boolean) {
  const vertical = m.ancho < ANCHO_ESCRITORIO || m.alto > m.ancho * 1.1;
  const arriba = m.arriba + (vertical ? 44 : 56);
  const abajo = vertical ? 70 : 50;
  const izq = 40;
  const der = vertical || !conCard ? 40 : ANCHO_CARD;
  const p: Record<string, [number, number]> = {};
  for (const e of estrellas) {
    const x = vertical ? e.pos.px : e.pos.x;
    const y = vertical ? e.pos.py : e.pos.y;
    p[e.id] = [izq + x * (m.ancho - izq - der), arriba + y * (m.alto - arriba - abajo)];
  }
  return p;
}

export default function Universo({ estrellas, trazos, perfil }: Props) {
  const clave = useSyncExternalStore(suscribir, leerMedidas, () => "");
  const m: Medidas | null = clave
    ? (([ancho, alto, arriba]) => ({ ancho, alto, arriba }))(clave.split(",").map(Number))
    : null;

  // `undefined` = nadie tocó nada todavía: en pantallas anchas arranca con SoGa abierta.
  const plegado = useSyncExternalStore(suscribirPlegado, leerPlegado, () => false);
  const [eleccion, setEleccion] = useState<{ id: string; abierta: boolean } | undefined>(undefined);
  const estado = eleccion ?? (m && m.ancho >= ANCHO_ESCRITORIO ? { id: estrellas[0].id, abierta: true } : null);
  const abierta = estado?.abierta ? estado.id : null;
  const mostrada = estrellas.find((e) => e.id === estado?.id) ?? null;

  const tocar = (id: string) => setEleccion(abierta === id ? { id, abierta: false } : { id, abierta: true });
  const cerrar = () => setEleccion(estado ? { id: estado.id, abierta: false } : undefined);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEleccion((prev) => (prev ? { ...prev, abierta: false } : prev));
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, []);

  // El cielo y el paralaje.
  const lienzo = useRef<HTMLCanvasElement>(null);
  const frente = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cv = lienzo.current!;
    const cx = cv.getContext("2d")!;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sueltas = estrellasSueltas();
    let fondo: HTMLCanvasElement | null = null;
    let objetivo = [0, 0];
    const par = [0, 0];
    let cuadro = 0;

    const mover = (e: PointerEvent) => {
      if (e.pointerType === "mouse") objetivo = [(e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1];
    };
    const soltar = () => (objetivo = [0, 0]);
    if (!quieto) {
      window.addEventListener("pointermove", mover);
      document.documentElement.addEventListener("pointerleave", soltar);
    }

    const pintar = (t: number) => {
      const d = Math.min(devicePixelRatio || 1, 2);
      const W = innerWidth;
      const H = innerHeight;
      if (!fondo || cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) {
        cv.width = Math.round(W * d);
        cv.height = Math.round(H * d);
        fondo = pintarFondo(W, H, d);
      }
      par[0] += (objetivo[0] - par[0]) * 0.06;
      par[1] += (objetivo[1] - par[1]) * 0.06;
      cx.setTransform(d, 0, 0, d, 0, 0);
      pintarCuadro(cx, fondo, sueltas, W, H, par[0], par[1], t, quieto);
      if (frente.current) {
        frente.current.style.transform = `translate(${(-par[0] * 34).toFixed(2)}px,${(-par[1] * 34).toFixed(2)}px)`;
      }
      if (!quieto) cuadro = requestAnimationFrame(pintar);
    };
    cuadro = requestAnimationFrame(pintar);
    const redibujar = () => quieto && requestAnimationFrame(pintar);
    window.addEventListener("resize", redibujar);

    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener("pointermove", mover);
      document.documentElement.removeEventListener("pointerleave", soltar);
      window.removeEventListener("resize", redibujar);
    };
  }, []);

  const p = m ? posiciones(estrellas, m, Boolean(abierta)) : null;
  const brillo = Object.fromEntries(estrellas.map((e) => [e.id, e.brillo]));

  return (
    <div className={styles.universo}>
      <canvas ref={lienzo} className={styles.cielo} aria-hidden />

      <header
        id="perfil"
        className={`${styles.perfil} ${abierta ? styles.perfilConCard : ""} ${plegado ? styles.perfilPlegado : ""}`}
      >
        {perfil}
        <button
          type="button"
          className={styles.plegar}
          aria-expanded={!plegado}
          aria-label={plegado ? "Mostrar el perfil completo" : "Plegar el perfil"}
          title={plegado ? "Mostrar el perfil completo" : "Plegar el perfil"}
          onClick={() => guardarPlegado(!plegado)}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
            <path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </header>

      <div ref={frente} className={styles.frente}>
        {p && (
          <svg className={styles.trazos} aria-hidden>
            {trazos.map(([a, b]) => {
              const tenue = brillo[a] > 1 || brillo[b] > 1;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={p[a][0]}
                  y1={p[a][1]}
                  x2={p[b][0]}
                  y2={p[b][1]}
                  stroke="#a9bdf0"
                  strokeOpacity={tenue ? 0.18 : 0.38}
                  strokeWidth={1.3}
                  strokeDasharray={tenue ? "3 6" : undefined}
                />
              );
            })}
          </svg>
        )}
        <nav aria-label="Proyectos y eventos">
          {estrellas.map((e) => (
            <button
              key={e.id}
              type="button"
              className={`${styles.estrella} ${styles[`b${e.brillo}`]}`}
              data-id={e.id}
              aria-pressed={abierta === e.id}
              aria-controls="card"
              style={p ? { left: p[e.id][0], top: p[e.id][1] } : { visibility: "hidden" }}
              onClick={() => tocar(e.id)}
            >
              <span className={styles.disco}>
                {e.logo ? (
                  <Image src={e.logo} alt="" width={108} height={108} />
                ) : e.youtube ? (
                  <IconoYoutube size={24} />
                ) : null}
              </span>
              <span className={styles.nombre}>
                {e.nombre}
                {e.fecha && <small>({e.fecha})</small>}
              </span>
            </button>
          ))}
        </nav>
      </div>

      <aside
        id="card"
        className={`${styles.card} ${abierta ? "" : styles.cerrada}`}
        aria-label={mostrada?.nombre}
        aria-hidden={!abierta}
        inert={!abierta}
      >
        <button type="button" className={styles.cerrar} aria-label="Cerrar" onClick={cerrar}>
          ×
        </button>
        {mostrada && <Card key={mostrada.id} estrella={mostrada} />}
      </aside>
    </div>
  );
}

function Card({ estrella: e }: { estrella: Estrella }) {
  return (
    <>
      <header className={styles.cabecera}>
        {e.logo ? (
          <Image src={e.logo} alt="" width={112} height={112} />
        ) : (
          <span className={styles.inicial}>{e.youtube ? <IconoYoutube size={36} /> : e.nombre[0]}</span>
        )}
        <div>
          <h2>{e.nombre}</h2>
          {e.fecha && <span className={styles.fecha}>{e.fecha}</span>}
        </div>
      </header>
      <p className={styles.texto}>{e.texto}</p>
      <ul className={styles.badges}>
        {e.badges.map((b) => (
          <li key={b} style={tono(b)}>
            {b}
          </li>
        ))}
      </ul>
      {e.enlaces.length > 0 && (
        <div className={styles.enlaces}>
          {e.enlaces.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.etiqueta} ↗
            </a>
          ))}
        </div>
      )}
      {e.stack && e.stack.length > 0 && (
        <section className={styles.seccion}>
          <h3>Stack y Skills</h3>
          <ul>
            {e.stack.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      )}
      {e.retos && (
        <section className={styles.seccion}>
          <h3>Retos y decisiones</h3>
          <p>{e.retos}</p>
        </section>
      )}
      {e.motivacion && (
        <section className={styles.seccion}>
          <h3>Motivación</h3>
          <p>{e.motivacion}</p>
        </section>
      )}
      {e.imagenes && e.imagenes.length > 0 && <Carrusel imagenes={e.imagenes} />}
      {e.bundles && (
        <div className={styles.bundles}>
          {e.bundles.map((b) => (
            <a key={b.href} className={styles.bundle} href={b.href} target="_blank" rel="noopener noreferrer">
              <Image src={b.imagen} alt={b.nombre} width={816} height={459} />
              <span>
                <b>{b.nombre}</b>Abrir ↗
              </span>
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function Carrusel({ imagenes }: { imagenes: Estrella["imagenes"] & object }) {
  const pista = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState(0);
  const varias = imagenes.length > 1;
  const paso = () => (pista.current ? pista.current.clientWidth + 10 : 1);
  const ir = (i: number) => {
    const n = imagenes.length;
    const destino = ((i % n) + n) % n;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    pista.current?.scrollTo({ left: destino * paso(), behavior: quieto ? "auto" : "smooth" });
  };

  return (
    <div className={styles.carrusel}>
      <div
        ref={pista}
        className={styles.pista}
        onScroll={() => pista.current && setActual(Math.round(pista.current.scrollLeft / paso()))}
      >
        {imagenes.map((img, i) => (
          <Image key={img.src} src={img.src} alt={img.alt} width={816} height={459} priority={i === 0} />
        ))}
      </div>
      {varias && (
        <>
          <button type="button" className={`${styles.flecha} ${styles.anterior}`} aria-label="Imagen anterior" onClick={() => ir(actual - 1)}>
            ‹
          </button>
          <button type="button" className={`${styles.flecha} ${styles.siguiente}`} aria-label="Imagen siguiente" onClick={() => ir(actual + 1)}>
            ›
          </button>
          <div className={styles.puntos}>
            {imagenes.map((img, i) => (
              <button
                key={img.src}
                type="button"
                aria-label={`Imagen ${i + 1}`}
                aria-current={i === actual}
                onClick={() => ir(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
