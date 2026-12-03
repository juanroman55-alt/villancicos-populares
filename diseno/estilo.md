# Guía de estilo: "Noche de zambomba"

Ambiente: una noche de diciembre en un patio de Jerez, con color vino, albero y la luz de la candela.

## Colores

> **Cambio aprobado por el propietario (diciembre de 2026): la paleta es ahora verde y blanca andaluza.**
> Los colores vigentes están en `src/estilos.css` (bloque `:root` y modo noche en `:root[data-tema="noche"]`).
> Verde principal #006837 (portada, cabeceras, icono); texto sobre verde #FFFFFF; acento claro #E6F4EA;
> verde de textos #00663A; fondo #F6FAF7; tinta #13261B. La tabla siguiente es la paleta original del prototipo
> y se conserva solo como referencia; las tipografías y medidas siguen vigentes.

| Nombre | Hex | Uso |
|---|---|---|
| Vino | #4A1420 | Fondo de la portada y cabeceras |
| Vino texto | #7A1F2B | Estribillos, pestaña activa |
| Albero | #E9C27A | Botón principal, detalles sobre fondo vino |
| Albero oscuro | #9A6B1F | Números del índice, etiqueta «Estribillo» |
| Ocre | #C8902E | Contorno de foco, borde de notas |
| Papel | #F6EFE3 | Fondo general |
| Papel claro | #FBF6EC | Barra inferior, campos, botones secundarios |
| Tinta | #2A1A14 | Texto principal |
| Tinta suave | #6B5648 | Textos secundarios |
| Línea | #E6D8C2 / #D9C3A3 | Separadores |
| Crema | #FBF4E6 / #EADBC4 | Texto sobre fondo vino |
| Resaltado | #F1D79A | Coincidencias de la búsqueda |

## Tipografías (Google Fonts)
- **Fraunces** (500/700): títulos, números y el título de la portada (50 px).
- **Literata** (400/600 y cursiva 400): todo el texto y las letras.
  Los estribillos van en cursiva y en color vino.

## Medidas
- Diseño base: 390 × 844 (móvil). Ancho máximo: 430 px.
- Tamaños de letra de las canciones: 15 · 17 · 20 · 24 · 28 px (por defecto 17), interlineado 1.55.
- Radios: botones grandes 14 px, botones pequeños 10–12 px, filtros 18 px.
- Altura mínima de toque: 44 px. Filas del índice: 64 px.
- Las etiquetas pequeñas («kicker») van en mayúsculas con espaciado de 0.2em.
