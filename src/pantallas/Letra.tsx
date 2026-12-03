import { useEffect, useRef } from "react";
import { VILLANCICOS, type Estrofa } from "../datos";
import { usePantallaEncendida, useTamanoLetra, useTema } from "../hooks";
import { IconoAdelante, IconoAtras, IconoContraste, IconoEstrella, IconoLuna } from "../iconos";
import { estaNoche, favoritos, useEstaNoche, useFavoritos } from "../listas";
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

export function Letra({ indice, desdeNoche = false }: { indice: number; desdeNoche?: boolean }) {
  const v = VILLANCICOS[indice];
  const n = VILLANCICOS.length;
  const listaNoche = useEstaNoche();
  const esFavorito = useFavoritos().includes(v.id);
  const enNoche = listaNoche.includes(v.id);

  // Abierto desde «Esta noche cantamos»: Anterior y Siguiente siguen el orden de esa lista, sin dar la vuelta.
  // Si no (o si se quita de la lista mientras se lee), siguen el índice y dan la vuelta al llegar al final.
  const enModoLista = desdeNoche && enNoche;
  const pos = listaNoche.indexOf(v.id);
  const porId = (id: string | undefined) => VILLANCICOS.find((x) => x.id === id);
  const anterior = enModoLista ? porId(listaNoche[pos - 1]) : VILLANCICOS[(indice - 1 + n) % n];
  const siguiente = enModoLista ? porId(listaNoche[pos + 1]) : VILLANCICOS[(indice + 1) % n];
  const abrir = (id: string) => ir({ pantalla: "letra", id, desdeNoche: enModoLista }, true);

  const { tamano, puedeBajar, puedeSubir, cambiar } = useTamanoLetra();
  const { tema, alternar: alternarTema } = useTema();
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
  }, [v.id]);

  return (
    <>
      <header className="cab-letra">
        <div className="barra">
          {desdeNoche ? (
            <button type="button" className="icono" aria-label="Volver a Esta noche cantamos" onClick={() => ir({ pantalla: "noche" })}>
              <IconoAtras />
            </button>
          ) : (
            <button type="button" className="icono" aria-label="Volver al índice" onClick={() => ir({ pantalla: "indice" })}>
              <IconoAtras />
            </button>
          )}
          <div className="tam">
            <button type="button" className="btn-tema" aria-label="Modo noche" aria-pressed={tema === "noche"} onClick={alternarTema}>
              <IconoContraste />
            </button>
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
        <div className="kicker">
          Nº {v.numero}
          {enModoLista && ` · Esta noche ${pos + 1} de ${listaNoche.length}`}
        </div>
        <h2 className="display" ref={titulo} tabIndex={-1}>{v.titulo}</h2>
        <div className="modos acciones-letra">
          <button type="button" aria-pressed={esFavorito} onClick={() => favoritos.alternar(v.id)}>
            <span><IconoEstrella tam={18} relleno={esFavorito} />Favorito</span>
          </button>
          <button type="button" aria-pressed={enNoche} onClick={() => estaNoche.alternar(v.id)}>
            <span><IconoLuna tam={18} relleno={enNoche} />Esta noche</span>
          </button>
        </div>
      </header>

      <main className="scroll" ref={contenido}>
        <div className="estrofas">
          {v.estrofas.map((e, i) => (
            <EstrofaVista key={i} estrofa={e} tamano={tamano} />
          ))}
        </div>
      </main>

      <div className="navegar">
        <button type="button" disabled={!anterior} aria-label={anterior ? `Anterior: ${anterior.titulo}` : "Anterior"}
          onClick={() => anterior && abrir(anterior.id)}>
          <IconoAtras tam={18} /> Anterior
        </button>
        <button type="button" disabled={!siguiente} aria-label={siguiente ? `Siguiente: ${siguiente.titulo}` : "Siguiente"}
          onClick={() => siguiente && abrir(siguiente.id)}>
          Siguiente <IconoAdelante tam={18} />
        </button>
      </div>
    </>
  );
}
