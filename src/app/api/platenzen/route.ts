// Resumen de Platenzen para el widget. Lee PLATENZEN_RESUMEN_URL, una URL que devuelve
// { datos: [{ etiqueta, valor }] } con 2 a 4 datos ya listos para mostrar (por ejemplo,
// "Km del año" / "1.240"). Qué datos van lo decide Platenzen, no este sitio.
// Sin URL, con error o con datos inválidos responde 204 y el widget no aparece.

export type DatoPlatenzen = { etiqueta: string; valor: string };

function validar(cuerpo: unknown): DatoPlatenzen[] | null {
  const datos = (cuerpo as { datos?: unknown })?.datos;
  if (!Array.isArray(datos) || datos.length < 2 || datos.length > 4) return null;
  const limpios = datos.map((d) => {
    const { etiqueta, valor } = (d ?? {}) as Record<string, unknown>;
    if (typeof etiqueta !== "string" || !etiqueta.trim()) return null;
    if (typeof valor !== "string" && typeof valor !== "number") return null;
    return { etiqueta: etiqueta.trim().slice(0, 40), valor: String(valor).trim().slice(0, 40) };
  });
  return limpios.every(Boolean) ? (limpios as DatoPlatenzen[]) : null;
}

export async function GET() {
  const url = process.env.PLATENZEN_RESUMEN_URL;
  if (!url) return new Response(null, { status: 204 });
  try {
    const respuesta = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!respuesta.ok) return new Response(null, { status: 204 });
    const datos = validar(await respuesta.json());
    if (!datos) return new Response(null, { status: 204 });
    return Response.json({ datos });
  } catch {
    return new Response(null, { status: 204 });
  }
}
