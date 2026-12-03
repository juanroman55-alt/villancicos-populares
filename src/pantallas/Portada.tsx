import { useCallback, useEffect, useRef, useState } from "react";
import { IconoCerrar } from "../iconos";
import { ir } from "../ruta";

// Los logos los prepara scripts/preparar-logos.mjs a partir de la carpeta logos/.
// Si alguno falta, se muestra el hueco con su nombre, como en el prototipo.
const LOGOS = import.meta.glob("../assets/logos/*.{webp,svg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

// Carteles de las zambombas, preparados por el mismo script desde zambomba1 y zambomba2.
const CARTELES = import.meta.glob("../assets/carteles/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

function buscarUrl(imagenes: Record<string, string>, nombre: string): string | undefined {
  return Object.entries(imagenes).find(([ruta]) => ruta.includes(`/${nombre}.`))?.[1];
}

const urlLogo = (nombre: string) => buscarUrl(LOGOS, nombre);

// La descripción repite lo que dice cada cartel, para quien usa lector de pantalla.
const ZAMBOMBAS = [
  {
    archivo: "zambomba1",
    fecha: "6 de diciembre",
    descripcion:
      "Cartel: Zambomba jerezana con el grupo No tengo el madroño pa polvorones. " +
      "Domingo 6 de diciembre, a las 14:00, en el Mesón La Bodeguilla, calle Zarza, 4.",
  },
  {
    archivo: "zambomba2",
    fecha: "12 de diciembre",
    descripcion:
      "Cartel: Zambomba tradicional jerezana con Esenzia. " +
      "Sábado 12 de diciembre, a las 19:30, en el Mesón La Bodeguilla, calle Zarza, 4.",
  },
];
type Zambomba = (typeof ZAMBOMBAS)[number];

function Cartel({ zambomba, alAbrir }: { zambomba: Zambomba; alAbrir: (url: string) => void }) {
  const url = buscarUrl(CARTELES, zambomba.archivo);
  const grande = buscarUrl(CARTELES, `${zambomba.archivo}-grande`) ?? url;
  const [fallo, setFallo] = useState(false);
  if (!url || !grande || fallo) return null;
  return (
    <figure className="cartel">
      <button type="button" aria-label={`Ampliar el cartel del ${zambomba.fecha}`} onClick={() => alAbrir(grande)}>
        <img src={url} alt={zambomba.descripcion} onError={() => setFallo(true)} />
      </button>
      <figcaption className="display">{zambomba.fecha}</figcaption>
    </figure>
  );
}

/** Cartel a pantalla completa. Se cierra con la X, tocando fuera, con Escape o con «atrás» del móvil. */
function VisorCartel({ zambomba, url, alCerrar }: { zambomba: Zambomba; url: string; alCerrar: () => void }) {
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogo.current;
    if (d && !d.open) d.showModal();
  }, []);

  return (
    <dialog
      ref={dialogo}
      className="visor"
      aria-label={`Cartel del ${zambomba.fecha}`}
      onCancel={(e) => {
        e.preventDefault();
        alCerrar();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) alCerrar();
      }}
    >
      <img src={url} alt={zambomba.descripcion} onClick={alCerrar} />
      <button type="button" className="visor-cerrar" aria-label="Cerrar el cartel" onClick={alCerrar}>
        <IconoCerrar />
      </button>
    </dialog>
  );
}

function Logo({ archivo, nombre }: { archivo: string; nombre: string }) {
  const url = urlLogo(archivo);
  const [fallo, setFallo] = useState(false);
  if (url && !fallo) {
    return <img className="logo-img" src={url} alt={`Logo de ${nombre}`} onError={() => setFallo(true)} />;
  }
  return <div className="logo">Logo {nombre}</div>;
}

export function Portada() {
  const [abierto, setAbierto] = useState<{ zambomba: Zambomba; url: string } | null>(null);

  // Al abrir un cartel se añade un paso al historial, para que el botón «atrás» del móvil
  // cierre el cartel en lugar de salir de la portada. Cerrar = volver ese paso atrás.
  const abrir = (zambomba: Zambomba, url: string) => {
    history.pushState({ visorCartel: true }, "");
    setAbierto({ zambomba, url });
  };
  const cerrar = useCallback(() => {
    if (history.state?.visorCartel) history.back();
    else setAbierto(null);
  }, []);
  useEffect(() => {
    const alIrAtras = () => setAbierto(null);
    window.addEventListener("popstate", alIrAtras);
    return () => window.removeEventListener("popstate", alIrAtras);
  }, []);

  return (
    <main className="portada">
      <svg className="estrellas" aria-hidden="true" viewBox="0 0 390 844" preserveAspectRatio="xMidYMin slice">
        <g fill="currentColor">
          <circle cx="40" cy="70" r="1.6" /><circle cx="120" cy="40" r="1.1" /><circle cx="300" cy="60" r="1.8" />
          <circle cx="352" cy="130" r="1.1" /><circle cx="70" cy="190" r="1.1" /><circle cx="250" cy="160" r="1.3" />
          <circle cx="335" cy="250" r="1.6" /><circle cx="30" cy="300" r="1.2" /><circle cx="190" cy="100" r="1" />
        </g>
        <path d="M300 92 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" fill="currentColor" />
      </svg>

      <div className="logos">
        <Logo archivo="ateneo" nombre="Ateneo Cultural Andaluz" />
        <Logo archivo="bodeguilla" nombre="La Bodeguilla" />
      </div>

      <div className="titulo">
        <div className="kicker">Navidad en Jerez</div>
        <h1 className="display">Villancicos populares</h1>
        <p>Las letras de siempre, en el móvil, para cantar alrededor de la candela.</p>
      </div>

      <div className="carteles">
        {ZAMBOMBAS.map((z) => (
          <Cartel key={z.archivo} zambomba={z} alAbrir={(url) => abrir(z, url)} />
        ))}
      </div>
      {abierto && <VisorCartel zambomba={abierto.zambomba} url={abierto.url} alCerrar={cerrar} />}

      <div className="acciones">
        <button type="button" className="btn-prim" onClick={() => ir({ pantalla: "indice" })}>
          Abrir el cancionero
        </button>
        <button type="button" className="btn-sec" onClick={() => ir({ pantalla: "buscar" })}>
          Buscar un villancico
        </button>
        <button type="button" className="btn-enlace" onClick={() => ir({ pantalla: "ayuda" })}>
          Cómo se usa
        </button>
        <div className="pie">Ateneo Cultural Andaluz · La Bodeguilla</div>
      </div>
    </main>
  );
}
