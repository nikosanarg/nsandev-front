"use client";

import Image from "next/image";
import { useActionState } from "react";
import { enviarMensaje, type EstadoContacto } from "@/app/acciones";
import styles from "./CajaContacto.module.css";

const AVISOS: Record<EstadoContacto["estado"], string> = {
  inicial: "",
  enviado: "Enviado. Gracias.",
  vacio: "Escribí algo antes de enviar.",
  error: "No se pudo enviar. Probá de nuevo en un rato.",
};

const INICIAL: EstadoContacto = { estado: "inicial" };

export default function CajaContacto() {
  const [estado, accion, enviando] = useActionState(enviarMensaje, INICIAL);

  return (
    <form className={styles.caja} action={accion} aria-label="Escribirme en privado">
      <Image className={styles.avatar} src="/avatar.png" alt="" width={40} height={40} />
      <div className={styles.campos}>
        <textarea
          className={styles.mensaje}
          name="mensaje"
          rows={2}
          maxLength={1500}
          required
          placeholder="Escribime en privado. No se publica: sólo lo leo yo."
          aria-label="Mensaje privado"
        />
        <input
          className={styles.respuesta}
          name="respuesta"
          maxLength={120}
          placeholder="Tu mail o usuario, si querés respuesta (opcional)"
          aria-label="Dónde responderte"
        />
        <input className={styles.trampa} name="sitio" tabIndex={-1} autoComplete="off" aria-hidden />
        <div className={styles.pie}>
          <span className={styles.aviso} role="status">
            {AVISOS[estado.estado]}
          </span>
          <button className={styles.enviar} type="submit" disabled={enviando}>
            {enviando ? "Enviando…" : "Enviar"}
          </button>
        </div>
      </div>
    </form>
  );
}
