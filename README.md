# Adsorio — sitio web

Sitio estático de Adsorio: automatizaciones con Make, Zapier y n8n.

- `index.html` — la página (catálogo, sistemas, herramientas, proceso, precios, preguntas y contacto).
- `styles.css` — estilos.
- `app.js` — datos del catálogo y lógica (filtros, selección, formulario a WhatsApp).
- `privacidad.html` — política de privacidad.

## Cosas que se editan seguido

Todo está arriba de `app.js`:

- `WHATSAPP`: número con código de país, sin `+` ni espacios (ej. `5493511234567`). Mientras esté vacío, el formulario abre WhatsApp para elegir el contacto a mano.
- `ITEMS`: las automatizaciones del catálogo (`p` = precio desde en USD, `days` = días hábiles).
- `SYSTEMS`: los paquetes y qué automatizaciones incluye cada uno.
- `SYSTEM_DISCOUNT`: descuento de los paquetes (0.15 = 15%).

Los precios de mantenimiento están en `index.html`, sección `#precios`.

## Publicar

No necesita build. En Vercel o Netlify: importar el repositorio y publicar la carpeta raíz tal cual.
