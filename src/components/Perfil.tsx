import Image from "next/image";
import { badgesPerfil } from "@/contenido/constelacion";
import type { DiaGrilla } from "@/lib/dias";
import { Badges } from "./Badge";
import Grilla from "./Grilla";
import { IconoGithub, IconoInstagram, IconoX } from "./Iconos";
import styles from "./Perfil.module.css";

// El contenido de la barra de arriba: avatar, nombre, redes, badges, la bio (una línea por frase) y,
// a la derecha (o debajo, en el celular), las grillas de GitHub y Platenzen a todo el ancho
// que les quede. La barra en sí (posición, fondo, plegarla) la pone `Universo`: plegada, se
// esconde todo lo marcado con `data-plegable` y quedan el avatar, el nombre y las redes.

const REDES = [
  { href: "https://x.com/nsande_", nombre: "X", Icono: IconoX },
  { href: "https://www.instagram.com/nsandobal", nombre: "Instagram", Icono: IconoInstagram },
  { href: "https://github.com/nikosanarg", nombre: "GitHub", Icono: IconoGithub },
];

type Props = { github: DiaGrilla[]; platenzen: DiaGrilla[] | null };

export default function Perfil({ github, platenzen }: Props) {
  const hayGrillas = github.length > 0 || (platenzen?.length ?? 0) > 0;
  return (
    <>
      <div className={styles.yo}>
        <Image data-avatar className={styles.avatar} src="/avatar.png" alt="Avatar de Nicolás Sandobal Mora" width={128} height={128} priority />
        <div>
          <div className={styles.fila}>
            <h1 className={styles.nombre}>Nicolás Sandobal Mora</h1>
            <ul className={styles.redes}>
              {REDES.map(({ href, nombre, Icono }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={nombre} title={nombre}>
                    <Icono size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-plegable>
            <Badges items={badgesPerfil} className={styles.badges} />
          </div>
          {/* Una línea por frase; si no entra en el ancho disponible, se parte. */}
          <div data-plegable className={styles.bio}>
            <p>Ingeniero en Sistemas (UTN FRLP)</p>
            <p>Técnico en computación (CET 1 RN)</p>
            <p>Me gusta programar, pero más me gusta construir soluciones a medida y compartirlas con el mundo.</p>
            <p>La ciencia es mi eje y todo nuevo desafío es susceptible de transformarlo en un juego.</p>
          </div>
        </div>
      </div>
      {hayGrillas && (
        <div data-plegable className={styles.grillas}>
          {github.length > 0 && (
            <Grilla
              dias={github}
              semanas={26}
              tono="azul"
              titulo="Colaboraciones en GitHub"
              href="https://github.com/nikosanarg"
              etiqueta="Contribuciones en GitHub de los últimos 6 meses"
            />
          )}
          {platenzen && platenzen.length > 0 && (
            <Grilla
              dias={platenzen}
              semanas={13}
              tono="naranja"
              titulo="Platenzen · 90 días"
              href="https://platenzen.com"
              etiqueta="Actividad en Platenzen de los últimos 90 días"
            />
          )}
        </div>
      )}
    </>
  );
}
