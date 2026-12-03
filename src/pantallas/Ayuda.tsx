// «Cómo se usa»: guía corta, dentro de la app para que funcione sin conexión.
import { useEffect, useRef, type ReactNode } from "react";
import { IconoAtras, IconoContraste, IconoEstrella, IconoLuna } from "../iconos";
import { ir } from "../ruta";

function Apartado({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="ayuda-apartado">
      <h3 className="display">{titulo}</h3>
      {children}
    </section>
  );
}

export function Ayuda() {
  const titulo = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    titulo.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <header className="cab-letra">
        <div className="barra">
          <button type="button" className="icono" aria-label="Volver a la portada" onClick={() => ir({ pantalla: "portada" })}>
            <IconoAtras />
          </button>
        </div>
        <div className="kicker">Guía rápida</div>
        <h2 className="display" ref={titulo} tabIndex={-1}>Cómo se usa</h2>
      </header>

      <main className="scroll">
        <div className="ayuda">
          <Apartado titulo="Instálala en tu móvil">
            <p>Así la tendrás en la pantalla de inicio, como cualquier otra aplicación.</p>
            <ul>
              <li><strong>Android:</strong> abre la app en Chrome, toca el menú de los tres puntos y elige «Añadir a pantalla de inicio» (o «Instalar aplicación»).</li>
              <li><strong>iPhone:</strong> abre la app en Safari, toca el botón Compartir (el cuadrado con la flecha) y elige «Añadir a pantalla de inicio».</li>
              <li>Si te llegó por WhatsApp y se abrió dentro de WhatsApp, elige antes «Abrir en el navegador».</li>
            </ul>
          </Apartado>

          <Apartado titulo="Sin cobertura">
            <p>
              Ábrela una vez con conexión y ya funciona siempre, aunque no tengas cobertura. Cuando haya letras nuevas,
              se actualiza sola la próxima vez que la abras con conexión.
            </p>
          </Apartado>

          <Apartado titulo="Leer una letra">
            <ul>
              <li>Busca el villancico en el <strong>Índice</strong> o en <strong>Buscar</strong>. No hace falta poner tildes.</li>
              <li><strong>A−</strong> y <strong>A+</strong> cambian el tamaño de la letra. La app lo recuerda.</li>
              <li>
                El botón <span className="ayuda-icono"><IconoContraste tam={18} /></span> pone el <strong>modo noche</strong>: fondo
                oscuro para leer en la calle sin deslumbrar.
              </li>
              <li>Mientras lees una letra, la pantalla no se apaga.</li>
              <li><strong>Anterior</strong> y <strong>Siguiente</strong> pasan al villancico de al lado.</li>
            </ul>
          </Apartado>

          <Apartado titulo="Favoritos">
            <p>
              En cada letra, toca <span className="ayuda-icono"><IconoEstrella tam={18} /></span> <strong>Favorito</strong>. Luego, en el
              Índice, elige <strong>Favoritos</strong> para ver solo los tuyos.
            </p>
          </Apartado>

          <Apartado titulo="Esta noche cantamos">
            <p>
              Prepara la lista de la noche: en cada letra toca <span className="ayuda-icono"><IconoLuna tam={18} /></span>{" "}
              <strong>Esta noche</strong>. En la pestaña <strong>Esta noche</strong> puedes ordenarlos con las flechas o quitarlos.
              Si abres un villancico desde ahí, <strong>Siguiente</strong> va al siguiente de tu lista.
            </p>
          </Apartado>

          <Apartado titulo="Escúchalo">
            <p>
              Al final de cada letra hay botones para buscarlo en <strong>YouTube</strong> o <strong>Spotify</strong> y oír cómo se canta.
              Esto sí necesita conexión.
            </p>
          </Apartado>

          <p className="ayuda-pie">
            Tus favoritos, tu lista y tus ajustes se guardan solo en tu móvil. La app no pide datos ni cuenta.
          </p>
        </div>
      </main>
    </>
  );
}
