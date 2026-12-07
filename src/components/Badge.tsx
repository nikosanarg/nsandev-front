import type { CSSProperties } from "react";
import { coloresBadge } from "@/contenido/constelacion";
import styles from "./Badge.module.css";

// El tono de cada badge sale de `coloresBadge`: los que comparten nombre comparten color, en la
// constelación y en el perfil. Uno sin tono va en gris.
export function tono(badge: string): CSSProperties {
  const h = coloresBadge[badge];
  return (h === undefined ? { "--s": "0%" } : { "--h": h }) as unknown as CSSProperties;
}

export function Badges({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={`${styles.badges} ${className ?? ""}`}>
      {items.map((badge) => (
        <li key={badge} className={styles.badge} style={tono(badge)}>
          {badge}
        </li>
      ))}
    </ul>
  );
}
