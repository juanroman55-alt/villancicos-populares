# CLAUDE.md: Villancicos de Zambomba

## Proyecto
App móvil (PWA, funciona sin conexión) con las letras de los villancicos de las Zambombas de Jerez,
para el Ateneo Cultural Andaluz y la Bodeguilla. El encargo completo está en ENCARGO-CLAUDE-CODE.md.

## Referencias
- `diseno/prototipo.html`: prototipo aprobado. Respeta su aspecto y su comportamiento.
- `diseno/estilo.md`: colores, tipografías y medidas.
- `datos/villancicos.json`: letras. Es la única fuente de los textos.
- `logos/`: logos del Ateneo y de la Bodeguilla.

## Normas
- Todos los textos de la interfaz van en español.
- Las letras no se escriben dentro del código: siempre se leen del JSON.
- No cambies el texto de los villancicos sin preguntar; los revisa el propietario.
- Iconos en SVG de trazo, nunca emojis.
- Accesibilidad: botones de verdad (`<button>`), aria-label en los botones que solo llevan icono,
  zonas táctiles de 44 px como mínimo y contraste de al menos 4.5:1.
- Explica los pasos de instalación y despliegue con claridad, sin dar nada por sabido.

## Formato del JSON
```json
{ "villancicos": [ { "id": "los-peces-en-el-rio", "numero": 9, "titulo": "Los peces en el río",
    "estrofas": [ { "tipo": "verso" | "estribillo" | "nota" | "indicacion", "texto": "líneas separadas por \n" } ] } ] }
```
- `nota`: aviso interno para revisar; solo se ve en la versión de desarrollo.
- `indicacion`: instrucción para cantar (p. ej. «Al cantar se repiten todos los versos»); se ve siempre.
- Los villancicos van numerados por orden alfabético del título.
- `datos/fuentes/` guarda las fuentes de las letras; `datos/anteriores/` guarda versiones viejas del JSON.
