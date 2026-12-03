import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Tipografías incluidas en la app (no se descargan de Google), para que funcionen sin conexión.
import "@fontsource/fraunces/latin-500.css";
import "@fontsource/fraunces/latin-700.css";
import "@fontsource/literata/latin-400.css";
import "@fontsource/literata/latin-600.css";
import "@fontsource/literata/latin-400-italic.css";
import "./estilos.css";
import { App } from "./App";
import { aplicarTema } from "./hooks";

aplicarTema(); // modo noche o día, antes de pintar la primera pantalla

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
