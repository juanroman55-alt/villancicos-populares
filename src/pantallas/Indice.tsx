import { useEffect, useLayoutEffect, useRef } from "react";
import { AVISO, VILLANCICOS, primerVerso } from "../datos";
import { IconoAdelante } from "../iconos";
import { ir } from "../ruta";

// Recuerda por dónde ibas en la lista al volver de una letra.
let desplazamientoGuardado = 0;

export function Indice() {
  const lista = useRef<HTMLDivElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);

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
      <header className="cab">
        <div className="kicker">Índice · {VILLANCICOS.length} villancicos</div>
        <h2 className="display" ref={titulo} tabIndex={-1}>Cancionero</h2>
      </header>
      <main className="scroll" ref={lista} style={{ padding: "6px 0 12px" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {VILLANCICOS.map((v) => (
            <li key={v.id}>
              <button type="button" className="fila" onClick={() => ir({ pantalla: "letra", id: v.id })}>
                <span className="num display">{v.numero}</span>
                <span className="fila-txt">
                  <span className="fila-tit">{v.titulo}</span>
                  <span className="fila-sub">{primerVerso(v)}</span>
                </span>
                <IconoAdelante tam={18} color="var(--albero-osc)" />
              </button>
            </li>
          ))}
        </ul>
        {AVISO && <p className="aviso">{AVISO}</p>}
      </main>
    </>
  );
}
