import Image from "next/image";
import { StarField } from "kaizen-lib/efectos";
import styles from "./Encabezado.module.css";

export default function Encabezado() {
  return (
    <header className={styles.encabezado}>
      <div className={styles.banner}>
        <StarField modo="relleno" color="#dce6ff" cantidad={70} tamanoMax={1.6} />
      </div>
      <div className={styles.perfil}>
        <Image
          className={styles.avatar}
          src="/avatar.png"
          alt="Avatar de Nicolás O. Sandobal Mora"
          width={128}
          height={128}
          priority
        />
        <h1 className={styles.nombre}>Nicolás O. Sandobal Mora</h1>
        <p className={styles.handle}>nsan.dev</p>
        <p className={styles.bio}>
          Ingeniero en Sistemas (UTN FRLP)
          <br />
          Técnico en computación (CET 1 RN)
        </p>
        <p className={styles.lema}>
          Más que programar, construyo soluciones a mi medida que luego comparto con la comunidad.
        </p>
        <p className={styles.lema}>La ciencia es mi eje y todo lo puedo transformar a un juego o un desafío.</p>
      </div>
    </header>
  );
}
