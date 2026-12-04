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

export const metadata: Metadata = {
  title: "nsan.dev",
  description: "Ingeniero en Sistemas (UTN FRLP) y Técnico en computación (CET 1 RN). Armo sistemas en el navegador.",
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
