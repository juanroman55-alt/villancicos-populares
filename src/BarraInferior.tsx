import { IconoCasa, IconoLista, IconoLuna, IconoLupa } from "./iconos";
import { useEstaNoche } from "./listas";
import { ir, type Ruta } from "./ruta";

export function BarraInferior({ ruta }: { ruta: Ruta }) {
  const p = ruta.pantalla;
  const enNoche = p === "noche" || (p === "letra" && ruta.desdeNoche);
  const cuantos = useEstaNoche().length;
  const actual = (si: boolean) => (si ? ("page" as const) : undefined);
  return (
    <nav className="pestanas" aria-label="Secciones">
      <button type="button" onClick={() => ir({ pantalla: "portada" })}>
        <IconoCasa />Portada
      </button>
      <button type="button" aria-current={actual(p === "indice" || (p === "letra" && !enNoche))} onClick={() => ir({ pantalla: "indice" })}>
        <IconoLista />Índice
      </button>
      <button type="button" aria-current={actual(!!enNoche)} onClick={() => ir({ pantalla: "noche" })}>
        <span className="con-contador">
          <IconoLuna />
          {cuantos > 0 && <span className="contador" aria-hidden="true">{cuantos}</span>}
        </span>
        Esta noche
        {cuantos > 0 && <span className="solo-lectores">, {cuantos} {cuantos === 1 ? "villancico" : "villancicos"}</span>}
      </button>
      <button type="button" aria-current={actual(p === "buscar")} onClick={() => ir({ pantalla: "buscar" })}>
        <IconoLupa />Buscar
      </button>
    </nav>
  );
}
