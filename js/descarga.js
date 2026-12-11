/* =========================================================
   DESCARGA DE BARNEY
   ---------------------------------------------------------
   Cuando tengáis el instalador, rellena "archivo" con su
   ruta o URL y el botón de la página Descargar se activa solo.

   Ejemplos:
     archivo: "descargas/Barney-0.1.0.zip"        (archivo dentro de la web)
     archivo: "https://github.com/.../Barney.zip"  (por ejemplo, en GitHub Releases)

   Mientras "archivo" esté vacío, el botón muestra "Próximamente".
   ========================================================= */

window.DESCARGA = {
  archivo: "",
  version: "",   // p. ej. "v0.1.0"
  tamano:  ""    // p. ej. "85 MB"
};
