# Encargo para Claude Code: app "Villancicos de Zambomba"

> Cómo usarlo: abre esta carpeta en VS Code, inicia Claude Code y pega el bloque de abajo,
> desde «Hola Claude» hasta el final.

---

Hola Claude. En esta carpeta tienes todo lo necesario para construir una app móvil.
Antes de escribir código, lee CLAUDE.md, diseno/estilo.md, datos/villancicos.json
y abre diseno/prototipo.html, que es el prototipo aprobado. Después propónme un plan corto
y espera a que te dé el visto bueno.

## Qué es
Una app para el móvil con las letras de los villancicos populares que se cantan en las
Zambombas de Jerez por Navidad. La promueven el Ateneo Cultural Andaluz y la Bodeguilla.
La usará gente de todas las edades, de pie, en la calle o en un patio, de noche y a veces
sin cobertura. Lo que importa es que se lea bien y que sea muy fácil de usar.

## Tecnología que quiero
- Una aplicación web instalable (PWA) que funcione **sin conexión** después de abrirla una vez.
- Vite + React + TypeScript, con vite-plugin-pwa para el modo sin conexión y la instalación.
- Los villancicos se cargan desde `datos/villancicos.json`, así añadir letras
  no obliga a tocar el código.
- Despliegue gratuito y sencillo (GitHub Pages o Netlify). Explícame los pasos.
- Más adelante quizá la empaquetemos para Android con Capacitor; no lo hagas ahora,
  pero no tomes decisiones que lo impidan.

## Pantallas (todas aparecen en el prototipo)
1. **Portada:** logos del Ateneo y de la Bodeguilla, título, dibujo de la zambomba
   y dos botones: «Abrir el cancionero» y «Buscar un villancico».
2. **Índice:** lista numerada con el título y el primer verso. Al tocar uno se abre su letra.
3. **Letra:** botones A− y A+ (5 tamaños: 15, 17, 20, 24 y 28 px); el estribillo va
   destacado; botones Anterior y Siguiente; flecha para volver al índice.
4. **Buscar:** búsqueda mientras se escribe, sin distinguir tildes ni mayúsculas, con filtro
   Todo / Título / Letra; cada resultado muestra el verso con lo buscado resaltado.
5. Barra inferior con Portada, Índice y Buscar (no aparece en la portada).

## Requisitos
- Recordar el tamaño de letra elegido entre una sesión y otra (localStorage).
- Botones de al menos 44 px de alto y buen contraste, que lo usan personas mayores.
- Que la pantalla no se apague mientras se lee una letra (Wake Lock API, si está disponible).
- Logos: `logos/ateneo.png` y `logos/bodeguilla.png`. Si no están, se muestra el hueco
  con su nombre, como en el prototipo.
- Las estrofas de tipo `nota` son avisos internos: se ven en la versión de desarrollo,
  pero no en la que se publica.
- Ajustarse a todo el ancho del móvil y centrarse con un ancho máximo de unos 430 px en pantallas grandes.

## Ideas para después (todavía no)
Favoritos y lista «Esta noche cantamos», modo noche, modo proyector para cantar juntos,
audio de referencia y agenda de zambombas del Ateneo.
