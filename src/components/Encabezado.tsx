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
          alt="Avatar de n'sande"
          width={128}
          height={128}
          priority
        />
        <h1 className={styles.nombre}>n&apos;sande</h1>
        <p className={styles.handle}>nsan.dev</p>
        <p className={styles.bio}>Ingeniero en sistemas (UTN La Plata). Armo sistemas en el navegador.</p>
        <p className={styles.datos}>La Plata</p>
      </div>
    </header>
  );
}
