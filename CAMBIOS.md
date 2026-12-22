# BACAX S.R.L. – Cambios de la versión de diciembre 2026

Fecha: 22/12/2026
Sitio: HTML, CSS y JavaScript, sin instalación ni compilación. Alojado en Hostinger.
Versión anterior: la del 27/10/2026 (commit `d2b1397`).

## Resumen

- Portada nueva con la foto del camión y la camioneta, y el logo girando en 360°.
- Tipografía nueva en los títulos.
- Carrusel nuevo para las fotos de la flota, con las 8 fotos retocadas.
- Logo de BACAX de fondo en "Acerca de Nosotros" y en "Nuestra Flota".
- Instagram de la empresa agregado en contacto, burbuja flotante y pie de página.
- WhatsApp se abre con un mensaje ya escrito.
- La página aparece y desaparece suavemente al subir y bajar.

## Cambios por sección

### Barra de navegación
- Sobre la portada es transparente, con el logo y el texto en blanco.
- Al bajar pasa a blanca, con el logo de siempre.
- Con el menú abierto también queda blanca.

### Portada
- La foto del camión y la camioneta reemplaza al fondo mitad azul y mitad blanco. Se une con el azul de la página mediante un degradé.
- El logo en 360° pasó a ser una imagen animada con fondo transparente, chica y en la esquina superior derecha. Antes era un video.
- En celular y con la pantalla dividida, la foto y el texto forman un solo bloque.

### Tipografía
- Los títulos pasaron de Montserrat a **Lexend**. Los textos siguen en Open Sans.

### Acerca de Nosotros
- Logo de BACAX repetido de fondo, en azul y muy transparente. Detrás del texto es más suave para que se lea bien.

### Nuestra Flota
- La galería fija se reemplazó por un carrusel propio, sin librerías externas:
  - Pasa solo cada 5 segundos. Se frena al poner el mouse encima, al usarlo con el teclado o con el botón de pausa.
  - Se maneja con las flechas, los puntos de la línea, el teclado, arrastrando con el mouse o con el dedo.
  - Un camioncito avanza por la línea según la foto. Al pasar de la última a la primera se borra y aparece en el principio.
  - Al tocar la foto del centro se abre completa en pantalla.
  - No arranca solo en los equipos que tienen desactivadas las animaciones.
- Las 8 fotos están retocadas: fondos sin postes, cables ni árboles, y cielos con más color. Los vehículos, los logos y las patentes no se modificaron.
- Las fotos de una misma sesión comparten el mismo cielo.
- Logo de BACAX repetido de fondo, en blanco y muy transparente.

### Contacto
- Tarjeta nueva de Instagram: [@bacaxsrl](https://www.instagram.com/bacaxsrl).
- Las 4 tarjetas van en una sola fila desde los 860 px de ancho. En pantallas más chicas van una debajo de la otra.
- WhatsApp se abre con el mensaje: "Hola BACAX, quiero hacer una consulta sobre sus servicios."

### Burbuja flotante
- Se sumó Instagram y se corrigió la alineación de los botones.
- Cerrada, ya no bloquea lo que tiene detrás. En celular tapaba la flecha y la pausa del carrusel.

### Pie de página
- Enlace al Instagram de la empresa.
- "Desarrollado por F97 SOFTWARE" ahora lleva a <https://www.f97software.com/>.

### Animaciones
- Los elementos aparecen al entrar en pantalla y se desvanecen al salir, tanto al bajar como al subir.

## Archivos

### Modificados

| Archivo | Versión en `index.html` |
|---|---|
| `index.html` | – |
| `styles.css` | `?v=35` |
| `script.js` | `?v=23` |

### Imágenes nuevas que usa la página

| Archivo | Dónde se usa |
|---|---|
| `images/camionetaCamionPublicidad_banner.jpeg` | Foto de la portada |
| `images/logo-bacax-360.webp` | Logo animado de la portada |
| `images/logo-bacax-blanco.png` | Logo de la barra sobre la portada |
| `images/fondo-logos.png` | Fondo de "Nuestra Flota" |
| `images/fondo-logos-azul.png` | Fondo de "Acerca de Nosotros" |
| `images/flota-1.jpg` a `flota-8.jpg` | Fotos del carrusel |

### Guardadas de respaldo
La página no las usa. No hace falta subirlas a Hostinger.
- `images/camionetaCamionPublicidad.jpeg`: foto original de la portada.
- `images/camionCielodecolor.jpeg`: foto que se sacó del carrusel por estar repetida.
- Las fotos originales de la flota, sin retocar, y los videos de `Videos 360°`.

## Orden actual del carrusel

1. `flota-1.jpg` – Camión de frente
2. `flota-4.jpg` – El mismo camión, de costado
3. `flota-2.jpg` – Camiones con contenedores Sandbox
4. `flota-3.jpg` – Dos camiones con semirremolque
5. `flota-5.jpg` – Ranger de costado
6. `flota-6.jpg` – Ranger de frente
7. `flota-7.jpg` – Puerta con el logo
8. `flota-8.jpg` – Camioneta con caja térmica y módulo

## Cómo publicar en Hostinger

1. Subir a la carpeta del sitio `index.html`, `styles.css` y `script.js`, reemplazando los anteriores.
2. Subir a `images` las imágenes nuevas de la tabla.
3. Vaciar la caché con "Purge All".
4. Revisar la página en compu y celular, con Ctrl + F5.

Este archivo es solo documentación: no hace falta subirlo a Hostinger.

## Para mantener la página

- **Cambiar CSS o JS:** después de editar `styles.css` o `script.js`, subir el número de `?v=` en `index.html`. Si no, los visitantes pueden seguir viendo la versión vieja.
- **Reemplazar una foto con el mismo nombre:** hacer lo mismo con el `?v=` de esa imagen.
- **Agregar o sacar una foto del carrusel:** agregar o borrar su bloque `<figure class="flota-foto">` en `index.html`. La línea y los puntos se ajustan solos.
- **Cambiar el orden:** mover los bloques `<figure>`.
- **Cambiar el tiempo entre fotos:** editar `ESPERA` en `script.js`, en milisegundos.
- **Cambiar la transparencia del logo de fondo:** editar `opacity` en `.fleet::before` y `.about::before`, en `styles.css`.
