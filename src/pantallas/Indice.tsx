import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AVISO, VILLANCICOS, primerVerso } from "../datos";
import { IconoAdelante, IconoEstrella } from "../iconos";
import { useFavoritos } from "../listas";
import { ir } from "../ruta";

type Filtro = "todos" | "favoritos";

// Recuerdan por dónde ibas y qué filtro tenías al volver de una letra.
let desplazamientoGuardado = 0;
let filtroGuardado: Filtro = "todos";

export function Indice() {
  const lista = useRef<HTMLElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const favs = useFavoritos();
  const [filtro, setFiltro] = useState<Filtro>(filtroGuardado);
  const visibles = filtro === "favoritos" ? VILLANCICOS.filter((v) => favs.includes(v.id)) : VILLANCICOS;

  const cambiarFiltro = (f: Filtro) => {
    filtroGuardado = f;
    setFiltro(f);
    lista.current?.scrollTo(0, 0);
  };

  useLayoutEffect(() => {
    const el = lista.current;
    if (!el) return;
    el.scrollTop = desplazamientoGuardado;
    return () => {
      desplazamientoGuardado = el.scrollTop;
    };
  }, []);

  useEffect(() => {
    titulo.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <header className="cab cab-indice">
        <div className="kicker">Índice · {VILLANCICOS.length} villancicos</div>
        <h2 className="display" ref={titulo} tabIndex={-1}>Cancionero</h2>
        <div className="modos" role="group" aria-label="Mostrar">
          <button type="button" aria-pressed={filtro === "todos"} onClick={() => cambiarFiltro("todos")}>
            <span>Todos</span>
          </button>
          <button type="button" aria-pressed={filtro === "favoritos"} onClick={() => cambiarFiltro("favoritos")}>
            <span><IconoEstrella tam={16} relleno={filtro === "favoritos"} />Favoritos ({favs.length})</span>
          </button>
        </div>
      </header>
      <main className="scroll" ref={lista} style={{ padding: "6px 0 12px" }}>
        {visibles.length === 0 ? (
          <p className="vacio">
            Aún no tienes favoritos. Abre un villancico y pulsa «Favorito» para tenerlo aquí a mano.
          </p>
        ) : (
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {visibles.map((v) => {
              const esFav = favs.includes(v.id);
              return (
                <li key={v.id}>
                  <button type="button" className="fila" onClick={() => ir({ pantalla: "letra", id: v.id })}>
                    <span className="num display">{v.numero}</span>
                    <span className="fila-txt">
                      <span className="fila-tit">
                        {v.titulo}
                        {esFav && <span className="solo-lectores"> (favorito)</span>}
                      </span>
                      <span className="fila-sub">{primerVerso(v)}</span>
                    </span>
                    {esFav && <IconoEstrella tam={16} relleno color="var(--albero-osc)" />}
                    <IconoAdelante tam={18} color="var(--albero-osc)" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        {AVISO && filtro === "todos" && <p className="aviso">{AVISO}</p>}
      </main>
    </>
  );
}
