import type { Metadata } from "next";
import { Faculty_Glyphic, Nunito } from "next/font/google";
import "./globals.css";
import { StarField } from "kaizen-lib/efectos";
import Providers from "./providers";

const facultyGlyphic = Faculty_Glyphic({
  variable: "--font-faculty-glyphic",
  weight: "400",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const titulo = "Nicolás Sandobal Mora · nsan.dev";
const descripcion = "Ingeniero en Sistemas (UTN FRLP) y Técnico en computación (CET 1 RN).";

// La imagen para compartir el enlace sale de src/app/opengraph-image.jpg y twitter-image.jpg
// (convención de archivos de Next). metadataBase fija el dominio: sin él, en Vercel la URL
// absoluta de la imagen podría salir con el dominio .vercel.app.
export const metadata: Metadata = {
  metadataBase: new URL("https://nsan.dev"),
  title: "nsan.dev",
  description: descripcion,
  openGraph: {
    title: titulo,
    description: descripcion,
    url: "/",
    siteName: "nsan.dev",
    locale: "es_AR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: titulo, description: descripcion },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${facultyGlyphic.variable} ${nunito.variable}`}>
      <body>
        <Providers>{children}</Providers>
        <StarField modo="fijo" color="#dce6ff" cantidad={120} tamanoMax={1.4} />
      </body>
    </html>
  );
}
