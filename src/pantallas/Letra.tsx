import { useEffect, useRef } from "react";
import { VILLANCICOS, type Estrofa } from "../datos";
import { usePantallaEncendida, useTamanoLetra } from "../hooks";
import { IconoAdelante, IconoAtras } from "../iconos";
import { ir } from "../ruta";

function EstrofaVista({ estrofa, tamano }: { estrofa: Estrofa; tamano: number }) {
  switch (estrofa.tipo) {
    case "estribillo":
      return (
        <div className="estribillo">
          <span>Estribillo</span>
          <p style={{ fontSize: tamano }}>{estrofa.texto}</p>
        </div>
      );
    case "indicacion":
      return <p className="indicacion" style={{ fontSize: Math.max(14, Math.round(tamano * 0.85)) }}>{estrofa.texto}</p>;
    case "nota":
      return <p className="nota"><strong>Nota (solo en desarrollo):</strong> {estrofa.texto}</p>;
    default:
      return <p className="verso" style={{ fontSize: tamano }}>{estrofa.texto}</p>;
  }
}

export function Letra({ indice }: { indice: number }) {
  const v = VILLANCICOS[indice];
  const n = VILLANCICOS.length;
  const anterior = VILLANCICOS[(indice - 1 + n) % n];
  const siguiente = VILLANCICOS[(indice + 1) % n];
  const { tamano, puedeBajar, puedeSubir, cambiar } = useTamanoLetra();
  const contenido = useRef<HTMLDivElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);

  usePantallaEncendida();

  // Al cambiar de villancico: arriba del todo y el foco en el título (para lectores de pantalla).
  useEffect(() => {
    contenido.current?.scrollTo(0, 0);
    titulo.current?.focus({ preventScroll: true });
    document.title = `${v.titulo} · Villancicos populares`;
    return () => {
      document.title = "Villancicos populares";
    };
  }, [v]);

  return (
    <>
      <header className="cab-letra">
        <div className="barra">
          <button type="button" className="icono" aria-label="Volver al índice" onClick={() => ir({ pantalla: "indice" })}>
            <IconoAtras />
          </button>
          <div className="tam">
            <button type="button" aria-label="Letra más pequeña" style={{ fontSize: 15 }} disabled={!puedeBajar} onClick={() => cambiar(-1)}>
              A−
            </button>
            <span aria-live="polite">
              {tamano} px<span className="solo-lectores"> de tamaño de letra</span>
            </span>
            <button type="button" aria-label="Letra más grande" style={{ fontSize: 20 }} disabled={!puedeSubir} onClick={() => cambiar(1)}>
              A+
            </button>
          </div>
        </div>
        <div className="kicker">Nº {v.numero}</div>
        <h2 className="display" ref={titulo} tabIndex={-1}>{v.titulo}</h2>
      </header>

      <main className="scroll" ref={contenido}>
        <div className="estrofas">
          {v.estrofas.map((e, i) => (
            <EstrofaVista key={i} estrofa={e} tamano={tamano} />
          ))}
        </div>
      </main>

      <div className="navegar">
        <button type="button" aria-label={`Anterior: ${anterior.titulo}`} onClick={() => ir({ pantalla: "letra", id: anterior.id }, true)}>
          <IconoAtras tam={18} /> Anterior
        </button>
        <button type="button" aria-label={`Siguiente: ${siguiente.titulo}`} onClick={() => ir({ pantalla: "letra", id: siguiente.id }, true)}>
          Siguiente <IconoAdelante tam={18} />
        </button>
      </div>
    </>
  );
}
