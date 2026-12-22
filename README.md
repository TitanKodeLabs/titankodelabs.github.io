# TitanKode Labs

Portal estático de GitHub Pages. Abre `index.html` para revisar la portada en local. Las fichas se generan con `producto.html?app=<id>`.

## Preparar un lanzamiento

Edita `data/software.js`. Cada producto tiene un identificador, nombre, plataforma, estado, versión, icono, descripción y datos de la ficha. Las capturas son enlaces a imágenes a tamaño completo. Usa `staged` para un lanzamiento anunciado y `upcoming` para un producto en desarrollo.

Cuando una release esté publicada, verifica su URL y el ZIP desde una sesión sin autenticar. Configura `status: "available"`, una fecha de publicación ISO `AAAA-MM-DD` y `release: { verified: true, zip: "...", github: "..." }`. Si el ZIP no ha sido verificado, deja `release` vacío o sin verificar. La portada destaca la publicación verificada más reciente y el catálogo incluye todos los productos disponibles o preparados, aunque el destacado también aparezca allí. Un producto `staged` con `featured: true` puede ocupar temporalmente el destacado; `featuredThrough` indica la fecha de la publicación más reciente que sustituye. Para Sprite Studio, usa el ZIP completo como descarga. El EXE individual necesita `_internal`.

Revisa portada, fichas, capturas y enlaces antes de desplegar.
