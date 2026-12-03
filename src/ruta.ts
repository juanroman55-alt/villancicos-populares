// Navegación con direcciones del tipo #/letra/los-peces-en-el-rio.
// Así funciona el botón «atrás» del móvil, y sirve igual en GitHub Pages, Netlify y Capacitor.
import { useEffect, useState } from "react";

export type Ruta =
  | { pantalla: "portada" }
  | { pantalla: "indice" }
  | { pantalla: "buscar" }
  | { pantalla: "letra"; id: string };

function leer(): Ruta {
  const [pantalla, id] = location.hash.replace(/^#\/?/, "").split("/");
  if (pantalla === "indice") return { pantalla: "indice" };
  if (pantalla === "buscar") return { pantalla: "buscar" };
  if (pantalla === "letra" && id) return { pantalla: "letra", id: decodeURIComponent(id) };
  return { pantalla: "portada" };
}

function aHash(r: Ruta): string {
  return r.pantalla === "letra" ? `#/letra/${encodeURIComponent(r.id)}` : r.pantalla === "portada" ? "#/" : `#/${r.pantalla}`;
}

/** Cambia de pantalla. Con `reemplazar` no se añade un paso al historial (Anterior/Siguiente). */
export function ir(r: Ruta, reemplazar = false): void {
  const hash = aHash(r);
  if (hash === location.hash) return;
  if (reemplazar) {
    history.replaceState(history.state, "", hash);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    location.hash = hash;
  }
}

export function useRuta(): Ruta {
  const [ruta, setRuta] = useState<Ruta>(leer);
  useEffect(() => {
    const alCambiar = () => setRuta(leer());
    window.addEventListener("hashchange", alCambiar);
    return () => window.removeEventListener("hashchange", alCambiar);
  }, []);
  return ruta;
}
