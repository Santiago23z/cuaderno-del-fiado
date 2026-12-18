import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "El cuaderno del fiado",
    short_name: "Fiado",
    description: "Lleva el control de los fiados de tu tienda, sin papel.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffcc00",
    lang: "es-CO",
    icons: [
      { src: "/icon-192", sizes: "192x192", type: "image/png" },
      { src: "/icon-512", sizes: "512x512", type: "image/png" },
    ],
  };
}
