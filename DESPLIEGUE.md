# Cómo probar, publicar e instalar la app

Esta guía no da nada por sabido. Los comandos se escriben en una **terminal**: en VS Code,
menú *Terminal → Nueva terminal*. Se abre abajo, ya situada en la carpeta del proyecto.

---

## 1. Probar la app en tu ordenador

Solo la primera vez (descarga las piezas que necesita la app, tarda un minuto):

```
npm install
```

Después, cada vez que quieras verla:

```
npm run dev
```

La terminal mostrará una dirección como `http://localhost:5173/`. Ábrela en el navegador
(con Ctrl + clic encima). Para verla con tamaño de móvil en Chrome: pulsa **F12** y después el icono
del móvil y la tableta (o **Ctrl + Mayús + M**).

- En esta versión de desarrollo **se ven las notas** de revisión (los recuadros punteados).
- Para pararla: pulsa **Ctrl + C** en la terminal.

### Ver la versión tal como se publicará

```
npm run build
npm run preview
```

Abre la dirección que aparece (`http://localhost:4173/`). Aquí las notas ya **no** se ven y funciona
el modo sin conexión.

---

## 2. Cambiar o añadir letras

1. Abre `datos/villancicos.json` y edita el texto. Cada salto de línea dentro de una estrofa se escribe `\n`.
2. Para añadir un villancico, copia uno entero (desde `{` hasta `}`), pégalo y cambia `id`, `numero`,
   `titulo` y las estrofas. El `id` va en minúsculas, sin tildes y con guiones: `mi-villancico-nuevo`.
3. Tipos de estrofa: `verso`, `estribillo`, `indicacion` (se ve siempre) y `nota` (solo en desarrollo).
4. Guarda, comprueba con `npm run dev` y vuelve a publicar (apartado 3 o 4).

Si el archivo tiene un error (una coma o unas comillas de menos), `npm run build` lo avisará y no publicará nada.

## Cambiar los logos

Sustituye `logos/ateneo.png` o `logos/bodeguilla.png` por el nuevo archivo, con el mismo nombre.
También valen en SVG (`ateneo.svg`, `bodeguilla.svg`). La app los reduce sola al compilar.
Si borras uno, en la portada aparece el hueco con el nombre.

## Cambiar los carteles de la portada

Los carteles son `zambomba1.jpeg` y `zambomba2.jpeg`, en la carpeta principal del proyecto
(también valen en `.jpg`, `.png` o `.webp`). Para poner otro, sustituye el archivo manteniendo el nombre.
Si borras uno, simplemente no se muestra.
Las fechas que aparecen debajo («6 de diciembre», «12 de diciembre») están en
`src/pantallas/Portada.tsx`, en la lista `ZAMBOMBAS`.

---

## 3. Publicar en GitHub Pages (gratis)

La app quedará en una dirección como `https://TU-USUARIO.github.io/villancicos-zambomba/`.

### La primera vez

1. **Crea una cuenta** en <https://github.com> si no la tienes.
2. **Crea un repositorio:** botón verde *New*, nombre `villancicos-zambomba`, márcalo *Public*
   (GitHub Pages gratuito necesita que sea público) y pulsa *Create repository*. No marques ninguna casilla más.
3. **Sube el proyecto.** En la terminal de VS Code, escribe uno a uno
   (cambia `TU-USUARIO` por tu nombre de usuario de GitHub):

   ```
   git init
   git add .
   git commit -m "Primera versión de la app"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/villancicos-zambomba.git
   git push -u origin main
   ```

   Si es la primera vez que usas git en este ordenador, te pedirá tu nombre y correo:
   `git config --global user.name "Tu Nombre"` y `git config --global user.email "tu@correo"`.
   Al hacer `git push` se abrirá una ventana para iniciar sesión en GitHub.
4. **Activa GitHub Pages:** en la página del repositorio, *Settings → Pages*. En *Source* elige
   **GitHub Actions**. No hay que tocar nada más: el archivo `.github/workflows/publicar.yml` ya lo hace todo.
5. Ve a la pestaña **Actions**: verás la publicación en marcha. Cuando tenga una marca verde (1–2 minutos),
   la dirección aparece en *Settings → Pages*.

### Las siguientes veces

Cada vez que cambies algo:

```
git add .
git commit -m "Qué has cambiado"
git push
```

A los dos minutos estará publicado. Los móviles que ya tengan la app la actualizan solos
la próxima vez que la abran con conexión.

---

## 4. Alternativa: publicar en Netlify (gratis)

### Opción rápida (sin GitHub)

1. En la terminal: `npm run build`. Se crea la carpeta `dist`.
2. Entra en <https://app.netlify.com/drop> (crea una cuenta gratuita si te lo pide).
3. **Arrastra la carpeta `dist`** a la página. En unos segundos te da una dirección del tipo
   `https://nombre-raro.netlify.app`. Puedes cambiar el nombre en *Site configuration → Change site name*.
4. Para actualizar: repite el paso 1 y, en tu sitio de Netlify, pestaña *Deploys*, arrastra de nuevo `dist`.

### Opción automática (con GitHub)

Si ya subiste el proyecto a GitHub (apartado 3, pasos 1–3): en Netlify, *Add new site → Import an existing
project → GitHub*, elige el repositorio y pulsa *Deploy*. El archivo `netlify.toml` ya tiene la configuración.
Desde entonces, cada `git push` publica solo.

---

## 5. Instalar la app en el móvil

Abre la dirección publicada en el móvil **una vez con conexión**. Desde ese momento funciona sin cobertura.

- **Android (Chrome):** menú de los tres puntos → **Añadir a pantalla de inicio** (o *Instalar aplicación*).
- **iPhone (Safari):** botón de compartir (el cuadrado con la flecha) → **Añadir a pantalla de inicio**.

Aparecerá con el icono de la zambomba, como una aplicación más.

Para repartirla en una zambomba, lo más cómodo es imprimir un **código QR** con la dirección
(cualquier generador de QR gratuito sirve).

---

### Vista previa al compartir por WhatsApp

Al pegar el enlace en WhatsApp aparece una tarjeta con imagen (`public/compartir.jpg`), título y descripción.
Esos datos están en `index.html`, en las líneas `og:…`. Si algún día la app cambia de dirección
(por ejemplo, a Netlify o a un dominio propio), hay que cambiar ahí la dirección en `og:url` y `og:image`.
WhatsApp guarda la vista previa un tiempo: si la cambias, puede tardar en verse la nueva.

## 6. Más adelante: Android con Capacitor

No está hecho todavía, pero la app ya está preparada: usa rutas relativas y navegación con `#`,
que es lo que Capacitor necesita. Cuando se quiera, se añade Capacitor al proyecto y se genera
la app de Android a partir de la carpeta `dist`, sin rehacer nada.
