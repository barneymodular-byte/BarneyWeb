/* =========================================================
   REGISTRO DE NOVEDADES DE BARNEY
   ---------------------------------------------------------
   Para publicar una actualización, añade un bloque AL
   PRINCIPIO de la lista (la más reciente va arriba).

   tipo:    "nuevo" | "mejora" | "parche" | "bug"
   fecha:   formato AAAA-MM-DD (por ejemplo "2026-12-04")
   cambios: lista de frases cortas, una por cambio

   Plantilla para copiar:

   {
     version: "v0.2.0",
     fecha:   "2026-12-20",
     tipo:    "mejora",
     titulo:  "Título corto de la actualización",
     cambios: [
       "Qué ha cambiado, en una frase.",
       "Otro cambio."
     ]
   },
   ========================================================= */

window.NOVEDADES = [
  {
    version: "v0.1.0",
    fecha:   "2026-12-04",
    tipo:    "nuevo",
    titulo:  "Arranca la web de Barney",
    cambios: [
      "Publicada la web del proyecto con la presentación de Barney.",
      "A partir de ahora, cada mejora, parche o bug corregido aparecerá en este registro."
    ]
  }
];
