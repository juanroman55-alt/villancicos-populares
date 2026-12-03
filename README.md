# Villancicos populares

App para el móvil con las letras de los villancicos de las Zambombas de Jerez,
del Ateneo Cultural Andaluz y la Bodeguilla. Se instala desde el navegador y funciona sin conexión.

- **Probarla, publicarla e instalarla:** ver [DESPLIEGUE.md](DESPLIEGUE.md).
- **Letras:** `datos/villancicos.json` (única fuente de los textos). Fuente original en `datos/fuentes/`.
- **Diseño aprobado:** `diseno/prototipo.html` y `diseno/estilo.md`.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala lo necesario (solo la primera vez). |
| `npm run dev` | Abre la versión de desarrollo (se ven las notas de revisión). |
| `npm run build` | Prepara la versión para publicar en la carpeta `dist`. |
| `npm run preview` | Muestra la versión publicable en el ordenador. |
| `npm run iconos` | Regenera los iconos de la app a partir de `public/icono.svg`. |

## Estructura

```
datos/villancicos.json   letras
logos/                   logos originales (la app los reduce al compilar)
zambomba1.jpeg, zambomba2.jpeg   carteles de la portada (también se reducen al compilar)
public/                  icono de la app
scripts/                 preparación de logos y carteles
src/
  datos.ts               lectura del JSON
  ruta.ts                navegación (#/indice, #/letra/…, #/buscar)
  hooks.ts               tamaño de letra recordado y pantalla siempre encendida
  listas.ts              favoritos y lista «Esta noche cantamos» (guardados en el móvil)
  pantallas/             Portada, Índice, Letra, Buscar y Esta noche
  estilos.css            estilos del prototipo
```
