# Adsorio — sitio web

Sitio estático de Adsorio: automatizaciones con Make y n8n.
Mantiene el estilo del sitio anterior (logo, blanco y negro, Jost + Inter,
modo claro/oscuro y ES/EN).

- `index.html` — la página principal: el flujo del hero, los ejemplos para probar, cómo funciona y WhatsApp.
- `privacy.html` — política de privacidad (se sirve en `/privacy`).
- `css/style.css` — la hoja de estilos del sitio anterior; lo nuevo está en la sección 12.
- `js/main.js` — idioma, tema, menú y animaciones.
- `js/ejemplos.js` — los 4 ejemplos interactivos. Son simulaciones en el navegador: no usan IA ni gastan operaciones de Make o n8n. Los textos (ES/EN) están arriba, en `T`.
- `vercel.json` — URLs limpias y redirecciones de las páginas viejas (/work, /pricing, /contact…).

## Lo que se edita seguido

- El número de WhatsApp está en los links `wa.me` de `index.html` y `privacy.html`.
- Los textos fijos se traducen con el atributo `data-en` de cada elemento.

No hay precios publicados: todo se cotiza por WhatsApp.
El diagnóstico gratis lo hace un asistente de voz con IA (ElevenLabs). Su link se manda
por WhatsApp a quien lo pide; no está publicado en el sitio.

## Publicar

No necesita build. Cada push a `main` se publica solo en Vercel (adsorio.com).
