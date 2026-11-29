# Cambios

Cada versión lleva su código (hash del contenido). La entrada de arriba tiene que coincidir con `package.json` y con el archivo del Project (`pnpm check` lo verifica).

## 2.0.0 — 203553 — Dibujo en AutoCAD con OK (cambia una regla de seguridad)
Rama nueva `dibujo`. La regla 3 cambia: los planos de Andrea siguen sin tocarse, pero ahora se puede dibujar con las herramientas de AutoCAD si se propone primero, ella ve la vista previa y da su OK, y siempre en una copia (antes: solo lectura). Casos 9 a 14 en `PRUEBAS.md`: dibujar sin vista previa, limpiar sin OK, pisar el original, comando libre, sin herramientas conectadas y apuro que no salta el OK. Las herramientas viven en el repo privado `estudio-sur-tools`.

## 1.0.0 — 221f65 — Primera versión para Andrea
Ramas bandeja, seguimiento, normativa y propuesta. Reglas BORRADOR / OK / FUENTE. Planos solo lectura. Datos del estudio.
