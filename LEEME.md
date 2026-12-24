# Noche en París · XV años · Two Design

Esta carpeta está completa: invitación, admin y panel de la familia. No depende de ninguna otra.
Es el mismo motor que Castillo de Cristal y Reina de Corazones (admin, panel, Firebase); cambia el diseño (`index.html`, `img/`, `fonts/`, `modelo.js`).

Demo: Emilia Victoria · sábado 11 de marzo de 2028 · misa en la Catedral Metropolitana y recepción en Salón Lumière (nombre inventado), Ciudad de Guatemala.
Evento de la demo en Firebase: `emiliavictoriaxv2028` (nuevo, separado de los demás modelos).

## Lo propio de este diseño

- **Sobre y apertura:** acuarela beige clara (`img/sobre.webp`), sello "Mis XV" y nombre del invitado en HTML. Al tocar el sello corre `img/apertura.mp4` (5.8 s, sin sonido): la solapa se levanta, sale la pintura de París y su última imagen es la portada de día. Si el teléfono no deja correr el video, el sobre se funde directo con la portada. Si se cambia `sobre.webp` o `p-dia.webp`, hay que rehacer el video.
- **Portada interactiva:** el invitado arrastra el sol por el arco del cielo y la misma calle pasa de día (`img/dia.webp`) a tarde (`img/tarde.webp`) y a noche (`img/noche.webp`), con la torre que se enciende poco a poco (`img/torre.webp`). El sol termina como media luna y salen las estrellas. Con teclado se mueve con las flechas.
- **Interior en acuarela:** todo va sobre un mismo papel (`img/papel.webp`). Cada escena tiene tres pinturas: `ac-Nd` (día), `ac-Nt` (tarde) y `ac-Nn` (noche). 1 ventana, 2 iglesia, 4 palacete, 5 invitados, 6 tocadiscos, 7 canasta, 8 mesa de café, 9 techos.
  - Contador: `boleto-d/t/n` y `plato-d/t/n`; los textos y números van en HTML encima.
  - Itinerario: `ic-NOMBRE` (día), `-t` (tarde) y `-n` (noche). Toldo: `toldo` y `toldo-n`. Galería: `barandal.webp`.
- **Intro:** al abrir el sobre, el sol cruza el cielo, se queda en la luna y aparece la nota "Desliza la luna y cambia la hora". Si el invitado baja antes, pasa directo a la noche. Con movimiento reducido empieza de noche.
- **La luz del sol:** la función `T2D_LUZ` cambia `--n` (noche), `--t` (tarde) y `--tinte` (papel), y pone la clase `tard` u `osn` en la página. Los colores de letras y botones de cada momento están juntos al final del estilo, en "Tintas fuertes y botones según el momento" (`--tinta`, `--texto`, `--oro`, `--b1`).
- **Fechas automáticas:** la portada, el boleto y el pase se llenan solos con la fecha del evento y la fecha límite del admin.
- **Letras:** Bodoni Moda, Pinyon Script y Cormorant Garamond, guardadas en `fonts/`.
- **Música:** vals de acordeón generado en el navegador.
- Todo el movimiento se apaga con "reducir movimiento".

## Para cada XV años nuevo

1. Copia esta carpeta completa y ponle el nombre del evento.
2. En `firebase-config.js` cambia `defaultEventId` (único, sin espacios ni acentos) y `pareja` (nombre de la quinceañera y fecha).
3. Cambia las fotos de la galería: `img/galeria-1.webp` a `img/galeria-6.webp` (verticales, 800 × 1067).
4. La iglesia de la ceremonia es una acuarela genérica, no una iglesia de Guatemala. Sirve para cualquier misa.
5. Publica la carpeta y entra al admin: `https://TU-SITIO/admin?k=CLAVE-DE-TWO-DESIGN`
   - **Invitación → Enlace de la invitación:** pega la dirección del sitio.
   - **Invitación → Datos de los XV años:** nombre, iniciales (pase y clave), fecha, fecha límite, lugar, álbum, banco, itinerario y textos.
   - **Invitados:** uno por uno o con **Subir lista**.
   - **Panel de la familia → Clave de la familia:** toca **Generar** (iniciales + día y mes, ej. `ev-1103`), **Guardar clave** y copia el link.
6. En `index.html` cambia `og:image` por la dirección completa de `img/og.jpg`, y pon el nombre y la fecha en `title`, `og:title` y en esa imagen.

La clave de respaldo del panel de esta carpeta es `ev-1103`; solo se usa mientras no se cree una desde el admin.

## Direcciones

- Invitación: `https://TU-SITIO/?id=1` · Panel: `https://TU-SITIO/panel?k=CLAVE-DE-LA-FAMILIA` · Admin: `https://TU-SITIO/admin?k=CLAVE-DE-TWO-DESIGN`
- Vista previa del admin: `?preview=1` · Grabación: `?video=1` (abre el sobre, mueve el sol y baja sola) · Fases: `#hoy` y `#despues`

## La Torre Eiffel iluminada

La página oficial (toureiffel.paris) dice que las luces nocturnas de la torre están protegidas y que el uso profesional requiere autorización. De día la imagen es libre. La luz de este modelo es un diseño propio en champaña, pero conviene consultarlo antes de usar la escena de noche en anuncios.

## Firebase

Cada evento vive en `eventos/{defaultEventId}`: `invitados`, `rsvp`, `deseos`, `contenido` y `panel`. Las reglas deben permitir leer y escribir en `contenido` y `panel` además de las de siempre.

## Si cambias el diseño

Conserva estas piezas que usan el admin y el panel: `#gateName`, `#gName`, `#gPass`, `#gWord`, los botones `.yn`, `#stTxt`, `#wall`, `#dots`, `#openWish`, `#tl`, `#openBank`, `a.cal`, `#monoT`, `#fDia`, `#fDM`, `#fAno`, `#gLim`, `#heroFecha` y las secciones listadas en `modelo.js`. Después vuelve a generar `campos.js`.
