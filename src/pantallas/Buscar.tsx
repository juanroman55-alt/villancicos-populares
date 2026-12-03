import { useEffect, useMemo, useRef } from "react";
import { VILLANCICOS, normalizar } from "../datos";
import { ir } from "../ruta";

export type ModoBusqueda = "todo" | "titulo" | "letra";
const MODOS: [ModoBusqueda, string][] = [["todo", "Todo"], ["titulo", "Título"], ["letra", "Letra"]];
const MINIMO = 2;

interface Resultado {
  id: string;
  titulo: string;
  linea: string;
  inicio: number; // posición de lo encontrado dentro de la línea
}

// Se preparan una vez las versiones sin tildes ni mayúsculas de títulos y versos.
const INDICE_BUSQUEDA = VILLANCICOS.map((v) => ({
  v,
  titulo: normalizar(v.titulo),
  lineas: v.estrofas
    .filter((e) => e.tipo === "verso" || e.tipo === "estribillo")
    .flatMap((e) => e.texto.split("\n"))
    .map((l) => ({ original: l, normal: normalizar(l) })),
}));

function buscar(consulta: string, modo: ModoBusqueda): Resultado[] {
  const q = normalizar(consulta.trim());
  if (q.length < MINIMO) return [];
  const resultados: Resultado[] = [];
  for (const { v, titulo, lineas } of INDICE_BUSQUEDA) {
    if (modo !== "letra" && titulo.includes(q)) {
      resultados.push({ id: v.id, titulo: v.titulo, linea: v.titulo, inicio: titulo.indexOf(q) });
      continue;
    }
    if (modo !== "titulo") {
      const l = lineas.find((l) => l.normal.includes(q));
      if (l) resultados.push({ id: v.id, titulo: v.titulo, linea: l.original, inicio: l.normal.indexOf(q) });
    }
  }
  return resultados;
}

function LineaResaltada({ linea, inicio, largo }: { linea: string; inicio: number; largo: number }) {
  const desde = Math.max(0, inicio - 22); // en versos largos se recorta el principio
  return (
    <span className="res-linea">
      {desde > 0 && "…"}
      {linea.slice(desde, inicio)}
      <mark>{linea.slice(inicio, inicio + largo)}</mark>
      {linea.slice(inicio + largo)}
    </span>
  );
}

interface Props {
  consulta: string;
  modo: ModoBusqueda;
  alCambiarConsulta: (c: string) => void;
  alCambiarModo: (m: ModoBusqueda) => void;
}

export function Buscar({ consulta, modo, alCambiarConsulta, alCambiarModo }: Props) {
  const campo = useRef<HTMLInputElement>(null);
  const resultados = useMemo(() => buscar(consulta, modo), [consulta, modo]);
  const largo = normalizar(consulta.trim()).length;
  const corta = largo < MINIMO;

  useEffect(() => {
    campo.current?.focus();
  }, []);

  return (
    <>
      <header className="cab cab-buscar">
        <h2 className="display">Buscar</h2>
        <label htmlFor="consulta">Escribe un título o un trozo de letra</label>
        <input
          ref={campo}
          id="consulta"
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="p. ej. peces, carbonero, burra…"
          value={consulta}
          onChange={(e) => alCambiarConsulta(e.target.value)}
        />
        <div className="modos" role="group" aria-label="Buscar en">
          {MODOS.map(([id, texto]) => (
            <button key={id} type="button" aria-pressed={modo === id} onClick={() => alCambiarModo(id)}>
              <span>{texto}</span>
            </button>
          ))}
        </div>
      </header>

      <main className="scroll" style={{ padding: "4px 0 12px" }}>
        <p className="solo-lectores" aria-live="polite">
          {corta ? "" : `${resultados.length} ${resultados.length === 1 ? "resultado" : "resultados"}`}
        </p>
        {corta ? (
          <p className="vacio">Busca por título o por cualquier verso. No hace falta poner tildes.</p>
        ) : resultados.length === 0 ? (
          <p className="vacio">Ningún villancico coincide con «{consulta.trim()}».</p>
        ) : (
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {resultados.map((r) => (
              <li key={r.id}>
                <button type="button" className="fila res" onClick={() => ir({ pantalla: "letra", id: r.id })}>
                  <span className="fila-tit">{r.titulo}</span>
                  <LineaResaltada linea={r.linea} inicio={r.inicio} largo={largo} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
