// El fondo del sitio: el espacio de SoGa con la luz de la casa apagada (`CosmicSky` de
// soga-front) pasado a un canvas 2D. Negro profundo, la franja de la galaxia en diagonal con
// polvo tibio en el centro y frío en las puntas, vetas oscuras, nebulosas tenues y estrellas
// de brillo muy desparejo. Todo sale de un generador con semilla fija: se ve igual en cada
// visita.
//
// El fondo pesado (galaxia, nebulosas, polvo) se pinta una vez por tamaño de pantalla en un
// canvas aparte; cada cuadro sólo lo copia corrido por el paralaje y dibuja encima las
// estrellas sueltas, que titilan y se corren según su profundidad.

/** Margen alrededor de la pantalla para que el paralaje no muestre bordes. */
export const MARGEN = 40;

const TIBIO = [255, 212, 168];
const FRIO = [183, 200, 255];
const FONDO = "#06070c";

/**
 * Nebulosas: posición (0 a 1), tamaño relativo, color denso y color del borde. Una sin colores
 * no se pinta, pero sigue en la lista para no correr el generador: el resto del cielo queda igual.
 */
const NEBULOSAS: [number, number, number, string | null, string | null][] = [
  [0.78, 0.22, 0.28, "201,116,58", "47,143,148"],
  [0.16, 0.7, 0.34, "63,99,201", "141,90,166"],
  // Abajo a la derecha, sacada: sobre la punta de la galaxia quedaba como una mancha que se
  // robaba la atención (primero blanquecina, después violeta).
  [0.9, 0.82, 0.22, null, null],
  [0.42, 0.12, 0.18, "45,140,138", "107,79,156"],
];

/** Un resplandor parejo en los cuatro bordes de la pantalla, en lugar de manchas sueltas. */
const BORDE = "92,70,170";

const mezcla = (a: number[], b: number[], t: number) => a.map((v, k) => Math.round(v + (b[k] - v) * t)).join(",");

function generador(semilla: number) {
  let s = semilla;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) / 2;
  return { rnd, gauss };
}

/** Pinta el fondo fijo para una pantalla de `ancho` × `alto` (más el margen). */
export function pintarFondo(ancho: number, alto: number, densidad: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  const w = ancho + 2 * MARGEN;
  const h = alto + 2 * MARGEN;
  c.width = w * densidad;
  c.height = h * densidad;
  const g = c.getContext("2d")!;
  g.scale(densidad, densidad);
  g.fillStyle = FONDO;
  g.fillRect(0, 0, w, h);
  const { rnd, gauss } = generador(11);

  const mancha = (x: number, y: number, r: number, paradas: [number, string][]) => {
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    for (const [p, color] of paradas) gr.addColorStop(p, color);
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  };

  // Nebulosas: dos colores (denso y borde), muy tenues.
  g.globalCompositeOperation = "lighter";
  for (const [nx, ny, nr, denso, borde] of NEBULOSAS) {
    const R = nr * Math.max(w, h);
    for (let k = 0; k < 14; k++) {
      const x = nx * w + gauss() * R * 0.5;
      const y = ny * h + gauss() * R * 0.5;
      const r = R * (0.25 + rnd() * 0.5);
      if (!denso || !borde) continue;
      mancha(x, y, r, [
        [0, `rgba(${denso},.05)`],
        [0.5, `rgba(${borde},.025)`],
        [1, `rgba(${borde},0)`],
      ]);
    }
  }

  // El resplandor de los bordes: un degradé desde cada lado hacia adentro.
  const franja = Math.min(w, h) * 0.18;
  for (const [x0, y0, x1, y1] of [
    [0, 0, franja, 0],
    [w, 0, w - franja, 0],
    [0, 0, 0, franja],
    [0, h, 0, h - franja],
  ]) {
    const gr = g.createLinearGradient(x0, y0, x1, y1);
    gr.addColorStop(0, `rgba(${BORDE},.07)`);
    gr.addColorStop(1, `rgba(${BORDE},0)`);
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }

  // La franja de la galaxia, de abajo a la izquierda a arriba a la derecha.
  const ang = -Math.atan2(h, w) * 0.9;
  const ca = Math.cos(ang);
  const sa = Math.sin(ang);
  const cx = w * 0.5;
  const cy = h * 0.52;
  const L = Math.hypot(w, h);
  const A = Math.min(w, h) * 0.11;
  const punto = (t: number, o: number) => [cx + t * ca - o * sa, cy + t * sa + o * ca];
  for (let k = 0; k < 70; k++) {
    const t = (rnd() - 0.5) * L;
    const [x, y] = punto(t, gauss() * A * 0.6);
    const color = mezcla(FRIO, TIBIO, Math.max(0, 1 - Math.abs(t) / (L * 0.35)));
    mancha(x, y, A * (0.5 + rnd()), [
      [0, `rgba(${color},.05)`],
      [1, `rgba(${color},0)`],
    ]);
  }
  // Polvo de estrellas sobre la franja.
  for (let k = 0; k < Math.round((w * h) / 90); k++) {
    const t = (rnd() - 0.5) * L;
    const [x, y] = punto(t, gauss() * A);
    g.fillStyle = `rgba(${mezcla(FRIO, TIBIO, rnd() * Math.max(0, 1 - Math.abs(t) / (L * 0.4)))},${0.08 + rnd() * 0.25})`;
    g.fillRect(x, y, 0.7, 0.7);
  }
  // Vetas oscuras de polvo sobre el centro de la galaxia.
  g.globalCompositeOperation = "source-over";
  for (let k = 0; k < 26; k++) {
    const [x, y] = punto((rnd() - 0.5) * L * 0.8, gauss() * A * 0.25);
    const r = A * (0.2 + rnd() * 0.35);
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    g.scale(2.6, 0.5);
    mancha(0, 0, r, [
      [0, "rgba(6,7,12,.55)"],
      [1, "rgba(6,7,12,0)"],
    ]);
    g.restore();
  }
  // Estrellas tenues fijas.
  for (let k = 0; k < Math.round((w * h) / 900); k++) {
    g.fillStyle = `rgba(${mezcla(FRIO, TIBIO, rnd() * 0.6)},${0.15 + rnd() * 0.35})`;
    g.fillRect(rnd() * w, rnd() * h, 0.8, 0.8);
  }
  return c;
}

export type EstrellaSuelta = { x: number; y: number; z: number; r: number; a: number; f: number; color: string };

/** Las estrellas que titilan y se corren con el paralaje, según su profundidad `z`. */
export function estrellasSueltas(): EstrellaSuelta[] {
  const { rnd } = generador(7);
  return Array.from({ length: 260 }, () => {
    const b = rnd();
    return {
      x: rnd(),
      y: rnd(),
      z: 0.25 + rnd() * 0.75,
      r: b < 0.05 ? 1.7 : 0.35 + Math.pow(rnd(), 3) * 1.1,
      a: 0.35 + rnd() * 0.65,
      f: rnd() * 6.28,
      color: mezcla(FRIO, TIBIO, rnd() < 0.3 ? rnd() : 0),
    };
  });
}

/** Un cuadro: el fondo corrido por el paralaje (`mx`, `my` de -1 a 1) y las estrellas sueltas. */
export function pintarCuadro(
  cx: CanvasRenderingContext2D,
  fondo: HTMLCanvasElement,
  sueltas: EstrellaSuelta[],
  ancho: number,
  alto: number,
  mx: number,
  my: number,
  tiempo: number,
  quieto: boolean,
) {
  cx.drawImage(fondo, -MARGEN - mx * 10, -MARGEN - my * 10, ancho + 2 * MARGEN, alto + 2 * MARGEN);
  const W = ancho + 2 * MARGEN;
  const H = alto + 2 * MARGEN;
  for (const p of sueltas) {
    const x = ((((p.x * W - mx * p.z * 26) % W) + W) % W) - MARGEN;
    const y = ((((p.y * H - my * p.z * 26) % H) + H) % H) - MARGEN;
    const a = quieto ? p.a : p.a * (0.75 + 0.25 * Math.sin(tiempo / 900 + p.f));
    if (p.r > 1.5) {
      const gr = cx.createRadialGradient(x, y, 0, x, y, 7);
      gr.addColorStop(0, `rgba(${p.color},${a * 0.5})`);
      gr.addColorStop(1, `rgba(${p.color},0)`);
      cx.globalAlpha = 1;
      cx.fillStyle = gr;
      cx.fillRect(x - 7, y - 7, 14, 14);
    }
    cx.globalAlpha = a;
    cx.fillStyle = `rgb(${p.color})`;
    cx.beginPath();
    cx.arc(x, y, p.r, 0, 6.28);
    cx.fill();
  }
  cx.globalAlpha = 1;
}
