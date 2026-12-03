// Favoritos y lista «Esta noche cantamos». Se guardan en el propio móvil (localStorage),
// así que funcionan sin conexión y sin cuenta. Solo se guardan los id de los villancicos.
import { useSyncExternalStore } from "react";
import { VILLANCICOS } from "./datos";

type Clave = "favoritos" | "estaNoche";
const CLAVES: Record<Clave, string> = {
  favoritos: "zambomba.favoritos",
  estaNoche: "zambomba.estaNoche",
};
const IDS_VALIDOS = new Set(VILLANCICOS.map((v) => v.id));

function leer(clave: Clave): string[] {
  try {
    const guardado: unknown = JSON.parse(localStorage.getItem(CLAVES[clave]) ?? "[]");
    if (!Array.isArray(guardado)) return [];
    // Sin repetidos y sin villancicos que ya no estén en el JSON.
    return [...new Set(guardado.filter((id): id is string => typeof id === "string" && IDS_VALIDOS.has(id)))];
  } catch {
    return [];
  }
}

const estado: Record<Clave, string[]> = { favoritos: leer("favoritos"), estaNoche: leer("estaNoche") };
const oyentes = new Set<() => void>();
const avisar = () => oyentes.forEach((f) => f());

function guardar(clave: Clave, lista: string[]) {
  estado[clave] = lista;
  try {
    localStorage.setItem(CLAVES[clave], JSON.stringify(lista));
  } catch {
    // Sin almacenamiento (modo privado): la lista dura mientras la app esté abierta.
  }
  avisar();
}

// Si la app está abierta en dos pestañas, se mantienen iguales.
window.addEventListener("storage", (e) => {
  for (const clave of Object.keys(CLAVES) as Clave[]) {
    if (e.key === CLAVES[clave]) {
      estado[clave] = leer(clave);
      avisar();
    }
  }
});

function suscribir(f: () => void) {
  oyentes.add(f);
  return () => {
    oyentes.delete(f);
  };
}

export function useFavoritos(): string[] {
  return useSyncExternalStore(suscribir, () => estado.favoritos);
}

export function useEstaNoche(): string[] {
  return useSyncExternalStore(suscribir, () => estado.estaNoche);
}

export const favoritos = {
  alternar(id: string) {
    const l = estado.favoritos;
    guardar("favoritos", l.includes(id) ? l.filter((x) => x !== id) : [...l, id]);
  },
};

export const estaNoche = {
  alternar(id: string) {
    const l = estado.estaNoche;
    guardar("estaNoche", l.includes(id) ? l.filter((x) => x !== id) : [...l, id]);
  },
  /** Añade al final los que aún no estén. Devuelve cuántos se han añadido. */
  anadir(ids: string[]): number {
    const nuevos = ids.filter((id) => !estado.estaNoche.includes(id));
    if (nuevos.length) guardar("estaNoche", [...estado.estaNoche, ...nuevos]);
    return nuevos.length;
  },
  /** Mueve un villancico un puesto arriba (-1) o abajo (+1). */
  mover(id: string, paso: -1 | 1) {
    const l = [...estado.estaNoche];
    const i = l.indexOf(id);
    const j = i + paso;
    if (i < 0 || j < 0 || j >= l.length) return;
    [l[i], l[j]] = [l[j], l[i]];
    guardar("estaNoche", l);
  },
  quitar(id: string) {
    guardar("estaNoche", estado.estaNoche.filter((x) => x !== id));
  },
  vaciar() {
    guardar("estaNoche", []);
  },
};
