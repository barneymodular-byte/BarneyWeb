# Barney · Web del proyecto

Web de presentación de **Barney**, un asistente de escritorio que se controla con la voz, el texto o gestos de cámara (proyecto intermodular de SMR).

Es una web estática (HTML, CSS y JavaScript sin dependencias): basta con abrir `index.html` en el navegador.

## Estructura

```
BarneyWeb/
├── index.html          Página principal
├── capacidades.html    Página de capacidades de Barney
├── descargar.html      Página de descarga
├── novedades.html      Registro de novedades
├── css/
│   └── styles.css      Todos los estilos (con índice por secciones)
├── js/
│   ├── novedades.js    ← Aquí se añaden las novedades
│   ├── descarga.js     ← Aquí se pone el archivo de descarga
│   └── main.js         Menú móvil, pestañas, novedades, descarga y animaciones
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

Las novedades tienen su propia página, `novedades.html`, y se escriben en `js/novedades.js`:

1. Copia la plantilla del comentario y pégala **al principio** de la lista `window.NOVEDADES`.
2. Rellena `version`, `fecha` (AAAA-MM-DD), `tipo` (`nuevo`, `mejora`, `parche` o `bug`), `titulo` y `cambios`.

Los contadores de los filtros y la fecha en español se actualizan solos.

## Activar la descarga

1. Sube el instalador de Barney: a una carpeta `descargas/` de esta web, o a GitHub Releases.
2. En `js/descarga.js`, pon en `archivo` la ruta o URL del instalador. Si quieres, rellena también `version` y `tamano`.

Mientras `archivo` esté vacío, el botón de la página Descargar muestra «Próximamente».

## Al publicar la web

Cuando la web tenga dirección definitiva (por ejemplo, GitHub Pages), cambia en `index.html` la etiqueta `og:image` por la URL completa de la imagen (`https://…/img/og-image.jpg`) para que la vista previa funcione al compartir el enlace.
