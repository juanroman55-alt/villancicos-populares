// Iconos de trazo en SVG (nunca emojis). Son decorativos: el texto o el aria-label del botón dice qué hacen.
import type { ReactNode } from "react";

interface Props {
  tam?: number;
  grosor?: number;
  color?: string;
  /** Rellena el icono (p. ej. la estrella de un favorito ya marcado). */
  relleno?: boolean;
}

function Icono({ tam = 22, grosor = 2, color = "currentColor", relleno = false, children }: Props & { children: ReactNode }) {
  return (
    <svg aria-hidden="true" focusable="false" width={tam} height={tam} viewBox="0 0 24 24" fill={relleno ? color : "none"}
      stroke={color} strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export const IconoAtras = (p: Props) => <Icono {...p}><path d="M15 6l-6 6 6 6" /></Icono>;
export const IconoAdelante = (p: Props) => <Icono {...p}><path d="M9 6l6 6-6 6" /></Icono>;
export const IconoArriba = (p: Props) => <Icono {...p}><path d="M6 15l6-6 6 6" /></Icono>;
export const IconoAbajo = (p: Props) => <Icono {...p}><path d="M6 9l6 6 6-6" /></Icono>;
export const IconoCerrar = (p: Props) => <Icono {...p}><path d="M6 6l12 12M18 6L6 18" /></Icono>;
export const IconoCasa = (p: Props) => <Icono grosor={1.8} {...p}><path d="M4 11l8-7 8 7v9H4z" /></Icono>;
export const IconoLista = (p: Props) => (
  <Icono grosor={1.8} {...p}><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" /></Icono>
);
export const IconoLupa = (p: Props) => (
  <Icono grosor={1.8} {...p}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></Icono>
);
export const IconoEstrella = (p: Props) => (
  <Icono grosor={1.8} {...p}><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" /></Icono>
);
/** Flecha saliendo de un cuadro: el enlace se abre fuera de la app. */
export const IconoExterno = (p: Props) => (
  <Icono grosor={1.8} {...p}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></Icono>
);
/** Círculo medio relleno: el botón del modo noche. */
export const IconoContraste = (p: Props) => (
  <Icono grosor={1.8} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none" />
  </Icono>
);
export const IconoLuna = (p: Props) => (
  <Icono grosor={1.8} {...p}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></Icono>
);
