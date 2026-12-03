import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

// ---- Modo noche ----
// Si la persona no ha elegido nada, se sigue el ajuste del móvil (modo oscuro del sistema).
// Lo que elija con el botón se recuerda entre sesiones.
export type Tema = "dia" | "noche";
const CLAVE_TEMA = "zambomba.tema";
const sistemaOscuro = window.matchMedia("(prefers-color-scheme: dark)");
const oyentesTema = new Set<() => void>();

function temaElegido(): Tema | null {
  try {
    const t = localStorage.getItem(CLAVE_TEMA);
    return t === "dia" || t === "noche" ? t : null;
  } catch {
    return null;
  }
}

let temaActual: Tema = temaElegido() ?? (sistemaOscuro.matches ? "noche" : "dia");

/** Pone el tema en la página. Se llama al arrancar, antes de pintar nada, para que no haya parpadeo. */
export function aplicarTema(t: Tema = temaActual) {
  temaActual = t;
  document.documentElement.dataset.tema = t;
  oyentesTema.forEach((f) => f());
}

sistemaOscuro.addEventListener("change", (e) => {
  if (!temaElegido()) aplicarTema(e.matches ? "noche" : "dia");
});

export function useTema() {
  const tema = useSyncExternalStore(
    (f) => {
      oyentesTema.add(f);
      return () => {
        oyentesTema.delete(f);
      };
    },
    () => temaActual,
  );
  const alternar = useCallback(() => {
    const nuevo: Tema = temaActual === "noche" ? "dia" : "noche";
    try {
      localStorage.setItem(CLAVE_TEMA, nuevo);
    } catch {
      // Sin almacenamiento: el cambio dura mientras la app esté abierta.
    }
    aplicarTema(nuevo);
  }, []);
  return { tema, alternar };
}

export const TAMANOS = [15, 17, 20, 24, 28] as const;
const TAMANO_INICIAL = 1; // 17 px
const CLAVE_TAMANO = "zambomba.tamanoLetra";

function leerTamano(): number {
  try {
    const guardado = Number(localStorage.getItem(CLAVE_TAMANO));
    const i = TAMANOS.indexOf(guardado as (typeof TAMANOS)[number]);
    return i >= 0 ? i : TAMANO_INICIAL;
  } catch {
    return TAMANO_INICIAL;
  }
}

/** Tamaño de letra de las canciones; se recuerda entre una sesión y otra. */
export function useTamanoLetra() {
  const [indice, setIndice] = useState(leerTamano);
  const cambiar = useCallback((paso: number) => {
    setIndice((actual) => {
      const nuevo = Math.min(TAMANOS.length - 1, Math.max(0, actual + paso));
      try {
        localStorage.setItem(CLAVE_TAMANO, String(TAMANOS[nuevo]));
      } catch {
        // Sin almacenamiento (modo privado): el tamaño se mantiene solo en esta sesión.
      }
      return nuevo;
    });
  }, []);
  return {
    tamano: TAMANOS[indice],
    puedeBajar: indice > 0,
    puedeSubir: indice < TAMANOS.length - 1,
    cambiar,
  };
}

/** Evita que la pantalla se apague mientras el componente está a la vista (Wake Lock API). */
export function usePantallaEncendida() {
  useEffect(() => {
    if (!("wakeLock" in navigator)) return;
    let bloqueo: WakeLockSentinel | null = null;
    let activo = true;

    const pedir = async () => {
      if (document.visibilityState !== "visible" || (bloqueo && !bloqueo.released)) return;
      try {
        const nuevo = await navigator.wakeLock.request("screen");
        if (activo) bloqueo = nuevo;
        else void nuevo.release();
      } catch {
        // El navegador puede negarlo (batería baja, etc.). No pasa nada: la app sigue funcionando.
      }
    };
    // Al cambiar de aplicación el navegador suelta el bloqueo: se vuelve a pedir al regresar.
    const alVolver = () => {
      if (document.visibilityState === "visible") void pedir();
    };

    void pedir();
    document.addEventListener("visibilitychange", alVolver);
    return () => {
      activo = false;
      document.removeEventListener("visibilitychange", alVolver);
      void bloqueo?.release().catch(() => {});
    };
  }, []);
}
