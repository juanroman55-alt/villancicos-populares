// «Esta noche cantamos»: la lista ordenada de villancicos para una zambomba.
import { useEffect, useRef, useState } from "react";
import { VILLANCICOS, primerVerso } from "../datos";
import { IconoAbajo, IconoArriba, IconoCerrar } from "../iconos";
import { estaNoche, useEstaNoche, useFavoritos } from "../listas";
import { ir } from "../ruta";

export function Noche() {
  const ids = useEstaNoche();
  const favs = useFavoritos();
  const lista = ids.map((id) => VILLANCICOS.find((v) => v.id === id)!).filter(Boolean);
  const favsFuera = favs.filter((id) => !ids.includes(id));
  const titulo = useRef<HTMLHeadingElement>(null);
  const [aviso, setAviso] = useState(""); // se lee en voz alta con lector de pantalla
  const [confirmarVaciar, setConfirmarVaciar] = useState(false);

  useEffect(() => {
    titulo.current?.focus({ preventScroll: true });
  }, []);

  // «Vaciar la lista» pide un segundo toque; si no llega en 4 segundos, se olvida.
  useEffect(() => {
    if (!confirmarVaciar) return;
    const t = setTimeout(() => setConfirmarVaciar(false), 4000);
    return () => clearTimeout(t);
  }, [confirmarVaciar]);

  const mover = (id: string, titulo: string, paso: -1 | 1, pos: number) => {
    estaNoche.mover(id, paso);
    setAviso(`${titulo}, ahora en el puesto ${pos + paso + 1}.`);
  };

  return (
    <>
      <header className="cab">
        <div className="kicker">
          {lista.length === 0 ? "Lista vacía" : `${lista.length} ${lista.length === 1 ? "villancico" : "villancicos"}`}
        </div>
        <h2 className="display" ref={titulo} tabIndex={-1}>Esta noche cantamos</h2>
      </header>

      <main className="scroll" style={{ padding: "6px 0 16px" }}>
        <p className="solo-lectores" aria-live="polite">{aviso}</p>

        {lista.length === 0 ? (
          <div className="noche-vacia">
            <p className="vacio">
              Prepara aquí los villancicos de la noche, en el orden en que los vais a cantar. Abre uno y pulsa
              «Esta noche» para añadirlo.
            </p>
            <button type="button" className="btn-claro" onClick={() => ir({ pantalla: "indice" })}>
              Ir al índice
            </button>
          </div>
        ) : (
          <ol className="lista-noche">
            {lista.map((v, i) => (
              <li key={v.id}>
                <button type="button" className="fila" onClick={() => ir({ pantalla: "letra", id: v.id, desdeNoche: true })}>
                  <span className="num display">{i + 1}</span>
                  <span className="fila-txt">
                    <span className="fila-tit">{v.titulo}</span>
                    <span className="fila-sub">{primerVerso(v)}</span>
                  </span>
                </button>
                <div className="controles">
                  <button type="button" className="icono-claro" aria-label={`Subir ${v.titulo}`} disabled={i === 0}
                    onClick={() => mover(v.id, v.titulo, -1, i)}>
                    <IconoArriba />
                  </button>
                  <button type="button" className="icono-claro" aria-label={`Bajar ${v.titulo}`} disabled={i === lista.length - 1}
                    onClick={() => mover(v.id, v.titulo, 1, i)}>
                    <IconoAbajo />
                  </button>
                  <button type="button" className="icono-claro" aria-label={`Quitar ${v.titulo} de la lista`}
                    onClick={() => {
                      estaNoche.quitar(v.id);
                      setAviso(`${v.titulo}, quitado de la lista.`);
                    }}>
                    <IconoCerrar />
                  </button>
                </div>
              </li>
            ))}
          </ol>
        )}

        <div className="noche-acciones">
          {favsFuera.length > 0 && (
            <button type="button" className="btn-claro" onClick={() => {
              const n = estaNoche.anadir(VILLANCICOS.filter((v) => favsFuera.includes(v.id)).map((v) => v.id));
              setAviso(`${n} ${n === 1 ? "favorito añadido" : "favoritos añadidos"} al final de la lista.`);
            }}>
              Añadir mis favoritos ({favsFuera.length})
            </button>
          )}
          {lista.length > 0 && (
            <button type="button" className={confirmarVaciar ? "btn-claro peligro" : "btn-claro"} onClick={() => {
              if (!confirmarVaciar) return setConfirmarVaciar(true);
              estaNoche.vaciar();
              setConfirmarVaciar(false);
              setAviso("Lista vaciada.");
            }}>
              {confirmarVaciar ? "Pulsa otra vez para vaciarla" : "Vaciar la lista"}
            </button>
          )}
        </div>
      </main>
    </>
  );
}
