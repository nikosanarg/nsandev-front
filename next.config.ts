import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Los proyectos viejos de public/bundles usan rutas relativas (./styles, ./js): sin la barra
  // final se rompen, y Next la saca con un 308. Se manda directo a su index.html.
  async redirects() {
    return [{ source: "/bundles/:nombre", destination: "/bundles/:nombre/index.html", permanent: false }];
  },
  // Miniaturas de los videos de las charlas.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "img.youtube.com", pathname: "/vi/**" }],
  },
};

export default nextConfig;
