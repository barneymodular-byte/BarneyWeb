# Barney · Web del proyecto

Web de presentación y registro de novedades de **Barney**, un asistente de escritorio que se controla con la voz, el texto o gestos de cámara (proyecto intermodular de SMR).

Es una web estática (HTML, CSS y JavaScript sin dependencias): basta con abrir `index.html` en el navegador.

## Estructura

```
BarneyWeb/
├── index.html          Página principal
├── css/
│   └── styles.css      Todos los estilos (con índice por secciones)
├── js/
│   ├── novedades.js    ← Aquí se añaden las actualizaciones
│   └── main.js         Menú móvil, pestañas, filtros y animaciones
└── img/
    ├── mascota.png     Ilustración de Barney (hero)
    ├── logo-512.png    Logo en alta resolución (original limpio)
    ├── logo-192.png    Logo para iconos grandes
    ├── logo-64.png     Logo del menú
    ├── favicon-32.png  Icono de la pestaña
    ├── apple-touch-icon.png
    └── og-image.jpg    Imagen que se ve al compartir el enlace
```

## Publicar una novedad

1. Abre `js/novedades.js`.
2. Copia la plantilla del comentario y pégala **al principio** de la lista `window.NOVEDADES`.
3. Rellena `version`, `fecha` (AAAA-MM-DD), `tipo` (`nuevo`, `mejora`, `parche` o `bug`), `titulo` y `cambios`.

La barra de "Última novedad", los contadores de los filtros y la fecha en español se actualizan solos.

## Al publicar la web

Cuando la web tenga dirección definitiva (por ejemplo, GitHub Pages), cambia en `index.html` la etiqueta `og:image` por la URL completa de la imagen (`https://…/img/og-image.jpg`) para que la vista previa funcione al compartir el enlace.
