import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  // Rutas relativas: la app funciona igual en GitHub Pages (en una subcarpeta), en Netlify
  // y, más adelante, dentro de Capacitor.
  base: "./",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "apple-touch-icon-180x180.png"],
      manifest: {
        name: "Villancicos populares",
        short_name: "Villancicos",
        description: "Las letras de los villancicos de las Zambombas de Jerez, también sin conexión.",
        lang: "es",
        start_url: "./",
        scope: "./",
        display: "standalone",
        orientation: "portrait",
        background_color: "#006837",
        theme_color: "#006837",
        icons: [
          { src: "pwa-64x64.png", sizes: "64x64", type: "image/png" },
          { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
          { src: "maskable-icon-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // Todo lo necesario se guarda en el móvil la primera vez: letras, tipografías, logos e iconos.
        // compartir.jpg (la vista previa de WhatsApp) no hace falta dentro de la app: no se guarda.
        globPatterns: ["**/*.{js,css,html,svg,png,webp,woff2}"],
        navigateFallback: "index.html",
      },
    }),
  ],
});
