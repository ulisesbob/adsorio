# Adsorio — sitio web

Sitio estático de Adsorio: entrevistas con IA a los postulantes de las empresas.
Mantiene el estilo del sitio anterior (logo, blanco y negro, Jost + Inter,
modo claro/oscuro y ES/EN).

## Páginas

Vercel sirve cada archivo sin el `.html` (`/servicios`, `/contacto`…).

- `index.html` — Inicio: el flujo del hero, el servicio en 4 tarjetas, 2 ejemplos para probar, los pasos y el cierre.
- `servicios.html` — el servicio: la entrevista, la evaluación, el resumen y la decisión, y qué hace la IA y qué hace la empresa.
- `ejemplos.html` — los 4 ejemplos interactivos.
- `como-trabajamos.html` — los 4 pasos, qué incluye cada proyecto y qué gana la empresa y el postulante.
- `preguntas.html` — preguntas frecuentes.
- `contacto.html` — formulario que arma el mensaje y abre WhatsApp.
- `privacy.html` — política de privacidad.
- `entrevista.html` — entrevista por voz con IA (`/entrevista`). No está en el menú ni en Google: se entra con el link. Siempre en oscuro, sin header ni footer del sitio.

El header y el footer están repetidos en cada página: si cambia un link del
menú, hay que cambiarlo en todas.

## Archivos

- `css/style.css` — la hoja de estilos del sitio anterior; lo nuevo está al final (desde la sección 12).
- `js/main.js` — idioma, tema, menú y animaciones.
- `js/ejemplos.js` — los ejemplos interactivos (Inicio y Ejemplos): la entrevista, la planilla de postulantes, la entrevista final y el recordatorio. Son simulaciones en el navegador: no usan IA ni gastan créditos de nada. Los textos (ES/EN) están arriba, en `T`.
- `js/entrevista.src.js` — la página de entrevista: acá se edita. Arriba está `ENTREVISTAS`, con una entrada por cliente (agente, empresa, puesto, minutos); el link de cada uno es `/entrevista?e=<clave>`.
- `js/entrevista.js` — lo que carga la página. Se genera desde el anterior, no se edita a mano:
  `npm i @elevenlabs/client@1.39.1 esbuild && npx esbuild js/entrevista.src.js --bundle --minify --format=iife --target=es2019 --legal-comments=none --outfile=js/entrevista.js` (correrlo en una carpeta aparte para no subir `node_modules`).
- `js/contacto.js` — el formulario de contacto. No guarda ni envía nada: abre WhatsApp con el mensaje armado.
- `assets/img/og-banner.jpg` — la imagen que aparece al compartir el link.
- `vercel.json` — URLs limpias y redirecciones de las páginas viejas (/work, /services, /pricing, /contact…).

## Lo que se edita seguido

- El número de WhatsApp está en los links `wa.me` de cada página y en `js/contacto.js`.
- Los textos fijos se traducen con el atributo `data-en` de cada elemento.

No hay precios publicados: todo se cotiza por WhatsApp.

## Publicar

No necesita build. Cada push a `main` se publica solo en Vercel (adsorio.com).
