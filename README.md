# Barney · Web del proyecto

Web de presentación de **Barney**, un asistente de escritorio que se controla con la voz, el texto o gestos de cámara (proyecto intermodular de SMR).

Es una web estática (HTML, CSS y JavaScript sin dependencias): basta con abrir `index.html` en el navegador.

## Estructura

```
BarneyWeb/
├── index.html          Página principal
├── capacidades.html    Página de capacidades de Barney
├── descargar.html      Página de descarga
├── descargas/
│   └── Barney_Setup.exe  Instalador de Barney (el que descarga el botón)
├── css/
│   └── styles.css      Todos los estilos (con índice por secciones)
├── js/
│   ├── novedades.js    Entradas de novedades (sin usar todavía, ver abajo)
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

## Novedades (pendiente)

La página de novedades se ha quitado de momento. Se conservan sin usar, para cuando se vuelva a hacer:

- `js/novedades.js`: las entradas, con su plantilla.
- En `js/main.js`, el código que las pinta con filtros. Se activa en cualquier página que tenga `id="log"` y `id="filters"`.
- En `css/styles.css`, los estilos de la sección 7 (Novedades).

## Activar la descarga

1. Sube el instalador de Barney: a una carpeta `descargas/` de esta web, o a GitHub Releases.
2. En `js/descarga.js`, pon en `archivo` la ruta o URL del instalador. Si quieres, rellena también `version` y `tamano`.

Mientras `archivo` esté vacío, el botón de la página Descargar muestra «Próximamente».

Para publicar una versión nueva del instalador, sustituye `descargas/Barney_Setup.exe` por el nuevo con el mismo nombre. Si cambia el tamaño, actualiza `tamano` en `js/descarga.js` y el texto `dl-meta` de `descargar.html`.

## Al publicar la web

Cuando la web tenga dirección definitiva (por ejemplo, GitHub Pages), cambia en `index.html` la etiqueta `og:image` por la URL completa de la imagen (`https://…/img/og-image.jpg`) para que la vista previa funcione al compartir el enlace.
