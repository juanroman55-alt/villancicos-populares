import { IconoCasa, IconoLista, IconoLupa } from "./iconos";
import { ir, type Ruta } from "./ruta";

export function BarraInferior({ ruta }: { ruta: Ruta }) {
  const p = ruta.pantalla;
  return (
    <nav className="pestanas" aria-label="Secciones">
      <button type="button" onClick={() => ir({ pantalla: "portada" })}>
        <IconoCasa />Portada
      </button>
      <button type="button" aria-current={p === "indice" || p === "letra" ? "page" : undefined} onClick={() => ir({ pantalla: "indice" })}>
        <IconoLista />Índice
      </button>
      <button type="button" aria-current={p === "buscar" ? "page" : undefined} onClick={() => ir({ pantalla: "buscar" })}>
        <IconoLupa />Buscar
      </button>
    </nav>
  );
}
