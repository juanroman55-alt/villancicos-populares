import { defineConfig, minimal2023Preset } from "@vite-pwa/assets-generator/config";

// Genera los iconos de la app (pantalla de inicio, pestaña del navegador) a partir de public/icono.svg.
// Solo hace falta volver a ejecutarlo si cambia el icono: npm run iconos
export default defineConfig({
  headLinkOptions: { preset: "2023" },
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, padding: 0.1, resizeOptions: { background: "#006837" } },
    apple: { ...minimal2023Preset.apple, padding: 0.1, resizeOptions: { background: "#006837" } },
  },
  images: ["public/icono.svg"],
});
