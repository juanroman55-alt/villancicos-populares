// Carga las letras desde datos/villancicos.json. Las letras nunca se escriben en el código.
import bruto from "../datos/villancicos.json";

export type TipoEstrofa = "verso" | "estribillo" | "nota" | "indicacion";
export interface Estrofa {
  tipo: TipoEstrofa;
  texto: string;
}
export interface Villancico {
  id: string;
  numero: number;
  titulo: string;
  estrofas: Estrofa[];
}
interface Cancionero {
  version: number;
  aviso?: string;
  villancicos: Villancico[];
}

const cancionero = bruto as unknown as Cancionero;

// Las notas son avisos internos para revisar las letras: solo se ven en la versión de desarrollo.
export const MOSTRAR_NOTAS = import.meta.env.DEV;

export const AVISO = cancionero.aviso ?? "";

export const VILLANCICOS: Villancico[] = cancionero.villancicos.map((v) => ({
  ...v,
  estrofas: v.estrofas.filter((e) => MOSTRAR_NOTAS || e.tipo !== "nota"),
}));

export function buscarPorId(id: string): number {
  return VILLANCICOS.findIndex((v) => v.id === id);
}

/** Primer verso cantado (salta indicaciones y notas), para el índice. */
export function primerVerso(v: Villancico): string {
  const e = v.estrofas.find((e) => e.tipo === "verso" || e.tipo === "estribillo");
  return e ? e.texto.split("\n")[0] : "";
}

/**
 * Enlaces de búsqueda del villancico en YouTube y Spotify (no se elige ninguna grabación concreta).
 * Se añade «zambomba Jerez» en YouTube para que salgan antes las versiones de aquí.
 */
export function enlacesEscuchar(v: Villancico) {
  const titulo = v.titulo.replace(/[¿?¡!(),.]/g, " ").replace(/\s+/g, " ").trim();
  return {
    youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${titulo} zambomba Jerez`)}`,
    spotify: `https://open.spotify.com/search/${encodeURIComponent(`${titulo} villancico`)}`,
  };
}

/** Quita tildes y mayúsculas. Conserva la longitud del texto, así se puede resaltar lo encontrado. */
export function normalizar(s: string): string {
  return s.normalize("NFC").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
