import Image from "next/image";
import { StarField } from "kaizen-lib/efectos";
import { badgesPerfil } from "@/contenido/cronologia";
import { Badges } from "./Badge";
import { IconoGithub, IconoInstagram, IconoX } from "./Iconos";
import styles from "./Encabezado.module.css";

const REDES = [
  { href: "https://x.com/nsandobal_", nombre: "X", Icono: IconoX },
  { href: "https://www.instagram.com/nsandobal", nombre: "Instagram", Icono: IconoInstagram },
  { href: "https://github.com/nikosanarg", nombre: "GitHub", Icono: IconoGithub },
];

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
        <div className={styles.handle}>
          <span>nsan.dev</span>
          <ul className={styles.redes}>
            {REDES.map(({ href, nombre, Icono }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={nombre} title={nombre}>
                  <Icono />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ul className={styles.bio}>
          <li>Ingeniero en Sistemas (UTN FRLP)</li>
          <li>Técnico en computación (CET 1 RN)</li>
        </ul>
        <p className={styles.lema}>
          Me gusta programar, pero más me gusta construir soluciones a medida y compartirlas con el
          mundo.
        </p>
        <p className={styles.lema}>
          La ciencia es mi eje y todo nuevo desafío es susceptible de transformarlo en un juego.
        </p>
        <Badges items={badgesPerfil} className={styles.badges} />
      </div>
    </header>
  );
}
