// Iconos de trazo en SVG (nunca emojis). Son decorativos: el texto o el aria-label del botón dice qué hacen.
import type { ReactNode } from "react";

interface Props {
  tam?: number;
  grosor?: number;
  color?: string;
}

function Icono({ tam = 22, grosor = 2, color = "currentColor", children }: Props & { children: ReactNode }) {
  return (
    <svg aria-hidden="true" focusable="false" width={tam} height={tam} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export const IconoAtras = (p: Props) => <Icono {...p}><path d="M15 6l-6 6 6 6" /></Icono>;
export const IconoAdelante = (p: Props) => <Icono {...p}><path d="M9 6l6 6-6 6" /></Icono>;
export const IconoCerrar = (p: Props) => <Icono {...p}><path d="M6 6l12 12M18 6L6 18" /></Icono>;
export const IconoCasa = (p: Props) => <Icono grosor={1.8} {...p}><path d="M4 11l8-7 8 7v9H4z" /></Icono>;
export const IconoLista = (p: Props) => (
  <Icono grosor={1.8} {...p}><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" /></Icono>
);
export const IconoLupa = (p: Props) => (
  <Icono grosor={1.8} {...p}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></Icono>
);
