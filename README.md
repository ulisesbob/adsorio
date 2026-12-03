# Adsorio — sitio web

Sitio estático de Adsorio: automatizaciones con Make y n8n.
Mantiene el estilo del sitio anterior (logo, blanco y negro, Jost + Inter,
modo claro/oscuro y ES/EN).

- `index.html` — la página principal (qué hacemos, herramientas, cómo funciona, diagnóstico gratis, preguntas y contacto).
- `privacy.html` — política de privacidad (se sirve en `/privacy`).
- `css/style.css` — la hoja de estilos del sitio anterior; lo nuevo está en la sección 12.
- `js/main.js` — idioma, tema, menú y animaciones.
- `js/contacto.js` — el formulario: arma el mensaje y abre WhatsApp.
- `vercel.json` — URLs limpias y redirecciones de las páginas viejas (/work, /pricing, /contact…).

## Lo que se edita seguido

- El número de WhatsApp está arriba de `js/contacto.js` (`WHATSAPP`: con código de país, sin `+` ni espacios)
  y en los links `wa.me` de `index.html` y `privacy.html`.
- Los textos fijos se traducen con el atributo `data-en` de cada elemento.

No hay precios publicados: todo se cotiza por WhatsApp.
El diagnóstico gratis lo hace un asistente de voz con IA (ElevenLabs). Su link se manda
por WhatsApp a quien lo pide; no está publicado en el sitio.

## Publicar

No necesita build. Cada push a `main` se publica solo en Vercel (adsorio.com).
