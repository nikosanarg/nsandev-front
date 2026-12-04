"use server";

// Caja de contacto: reenvía el mensaje a CONTACTO_WEBHOOK_URL como JSON { content }, el
// formato de un webhook de chat (un canal privado, por ejemplo). Así ningún mail queda
// en el HTML. Sin la variable, la caja no se muestra (ver page.tsx).

export type EstadoContacto = { estado: "inicial" | "enviado" | "vacio" | "error" };

const MAX_MENSAJE = 1500;
const MAX_RESPUESTA = 120;

export async function enviarMensaje(_previo: EstadoContacto, form: FormData): Promise<EstadoContacto> {
  // Campo trampa: invisible para una persona; si viene lleno, es un bot. Se le dice que salió.
  if (String(form.get("sitio") ?? "")) return { estado: "enviado" };

  const url = process.env.CONTACTO_WEBHOOK_URL;
  if (!url) return { estado: "error" };

  const mensaje = String(form.get("mensaje") ?? "").trim().slice(0, MAX_MENSAJE);
  const respuesta = String(form.get("respuesta") ?? "").trim().slice(0, MAX_RESPUESTA);
  if (mensaje.length < 2) return { estado: "vacio" };

  const contenido = [
    "Mensaje desde nsan.dev",
    respuesta ? `Responder a: ${respuesta}` : "Sin dato para responder",
    "",
    mensaje,
  ].join("\n");

  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      // allowed_mentions vacío: un @everyone en el mensaje no notifica a nadie.
      body: JSON.stringify({ content: contenido, allowed_mentions: { parse: [] } }),
      signal: AbortSignal.timeout(5000),
    });
    return { estado: r.ok ? "enviado" : "error" };
  } catch {
    return { estado: "error" };
  }
}
