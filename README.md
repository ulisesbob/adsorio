# Adsorio — sitio web

Sitio estático de Adsorio: automatizaciones con Make y n8n.
Mantiene el estilo del sitio anterior (logo, blanco y negro, Jost + Inter,
modo claro/oscuro y ES/EN).

- `index.html` — la página principal (catálogo, sistemas, herramientas, cómo funciona, preguntas y contacto).
- `privacy.html` — política de privacidad (se sirve en `/privacy`).
- `css/style.css` — la hoja de estilos del sitio anterior; lo nuevo está en la sección 12.
- `js/main.js` — idioma, tema, menú y animaciones.
- `js/catalogo.js` — datos del catálogo y lógica (filtros, selección, formulario a WhatsApp).
- `vercel.json` — URLs limpias y redirecciones de las páginas viejas (/work, /pricing, /contact…).

## Lo que se edita seguido

Todo está arriba de `js/catalogo.js`:

- `WHATSAPP`: número con código de país, sin `+` ni espacios.
- `ITEMS`: las automatizaciones (`d` = días hábiles, `tools` = Make y/o n8n), cada una con su texto en español e inglés.
- `SISTEMAS`: los paquetes y qué automatizaciones incluye cada uno.

No hay precios publicados: todo se cotiza por WhatsApp.
Los textos fijos se traducen con el atributo `data-en` de cada elemento.

## Publicar

No necesita build. En Vercel: importar el repositorio y publicar la carpeta raíz tal cual.
