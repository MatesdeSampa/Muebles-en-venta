# Página de muebles en venta

## Cómo abrirla
Hacé doble clic en `index.html`. Para editarla, abrí toda la carpeta con Visual Studio Code.

## Estructura
- `index.html`: muebles, precios, descripciones y enlaces de WhatsApp.
- `css/estilos.css`: colores, tamaños y diseño.
- `js/galeria.js`: cambio de miniaturas y ampliación de fotos.
- `imagenes/`: una carpeta separada para cada mueble.

## Cambiar el número de WhatsApp
En `index.html`, reemplazá todas las apariciones de:

`598XXXXXXXX`

por tu número completo, sin +, espacios ni guiones. Ejemplo: `59899123456`.

## Cambiar las fotos
Dentro de `imagenes`, cada mueble tiene su carpeta:

- `imagenes/mesa/`
- `imagenes/sillon/`
- `imagenes/aparador/`

Podés reemplazar `1.svg`, `2.svg` y `3.svg` por fotos JPG. Después cambiá en `index.html` las rutas, por ejemplo:

`imagenes/mesa/1.svg` → `imagenes/mesa/1.jpg`

Usá nombres simples, sin espacios ni tildes.

## Agregar una cuarta foto
1. Copiá la foto a la carpeta del mueble, por ejemplo `imagenes/mesa/4.jpg`.
2. En `index.html`, dentro de las miniaturas de ese producto, copiá una miniatura existente.
3. Cambiá la ruta por `imagenes/mesa/4.jpg` y actualizá el texto alternativo.

## Agregar otro mueble
En `index.html`, copiá desde `<!-- PRODUCTO ... -->` hasta el cierre `</article>` de uno de los muebles. Pegalo debajo del último producto y cambiá:

- nombre;
- precio;
- descripción;
- medidas;
- material;
- estado;
- carpeta y nombres de las imágenes;
- texto del mensaje de WhatsApp.

También creá una nueva carpeta dentro de `imagenes`, por ejemplo `imagenes/biblioteca/`.

## Marcar como vendido
En el artículo del producto, cambiá:

`<article class="producto" ...>`

por:

`<article class="producto producto--vendido" ...>`

Y agregá justo debajo:

`<span class="cinta-vendido">VENDIDO</span>`

Luego eliminá el botón de WhatsApp de ese mueble.
