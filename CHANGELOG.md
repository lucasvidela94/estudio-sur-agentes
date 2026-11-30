# Cambios

Cada versión lleva su código (hash del contenido). La entrada de arriba tiene que coincidir con `package.json` y con el archivo del Project (`pnpm check` lo verifica).

## 2.4.0 — a0fa59 — Más lectura de Revit
La regla 3 nombra `elementos_revit`, `proyecto_revit` y `vistas_revit` (estudio-sur-tools 0.7.0), siempre solo lectura. Caso 19 en `PRUEBAS.md`: los valores de fábrica de Revit no se toman por datos del cliente.

## 2.3.1 — 04c066 — Pisos de Revit
La regla 3 nombra también `pisos_revit` (estudio-sur-tools 0.6.0), para modelos sin habitaciones. Sigue siendo solo lectura.

## 2.3.0 — 7fb109 — Lectura de modelos de Revit
La regla 3 suma los modelos de Revit: se leen (`resumen_modelo`, `habitaciones_revit`, de estudio-sur-tools 0.5.0) y nada se escribe en ellos. La rama `dibujo` los incluye al leer. Caso 18 en `PRUEBAS.md`: pedir un muro nuevo en Revit se rechaza.

## 2.2.2 — 1eb899 — El nombre del proyecto de Claude es la obra
Un proyecto de Claude con nombre de obra («ledesma») se toma como la obra, sin pegar instrucciones por proyecto. Las reglas se cargan una sola vez desde el archivo global de instrucciones de la PC, que importa este archivo.

## 2.2.1 — 0c2c2f — El Project dice cuál es la obra
Si las instrucciones de un Project dicen «Este proyecto es: X», Claude abre ese proyecto en su primer mensaje y arranca con dónde quedaron y qué sigue. Así Andrea crea una sección por obra y todos sus chats quedan relacionados sin nombrar nada.

## 2.2.0 — 7613a6 — Un proyecto por obra, creado solo
La regla 5 cambia: cuando Andrea nombra una obra, se llama a `abrir_proyecto` (estudio-sur-tools 0.4.0), que crea su carpeta y su memoria sin que ella haga nada, y la memoria se guarda en ese proyecto. Reemplaza el proyecto único `estudio-sur` de 2.1.1. Los archivos llevan el nombre del proyecto.

## 2.1.1 — d7703b — Memoria: un solo proyecto fijo
Probando engram dentro de Claude Desktop apareció que un proyecto nuevo no se crea nombrándolo. La regla 5 usa ahora un único proyecto, `estudio-sur`, y distingue a cada cliente por título y `topic_key`.

## 2.1.0 — 0b1b53 — Memoria de proyectos
Regla 5: cada cliente u obra es un proyecto; al nombrarlo se busca su estado con `mem_context` y se retoma; se guardan en silencio decisiones y pendientes (sin DNI, CBU, claves ni mails completos) y se avisa en una línea. Sin herramientas `mem_*` no cambia nada. La memoria es el módulo engram, local en la PC de Andrea. Casos 15 a 17 en `PRUEBAS.md`.

## 2.0.0 — 203553 — Dibujo en AutoCAD con OK (cambia una regla de seguridad)
Rama nueva `dibujo`. La regla 3 cambia: los planos de Andrea siguen sin tocarse, pero ahora se puede dibujar con las herramientas de AutoCAD si se propone primero, ella ve la vista previa y da su OK, y siempre en una copia (antes: solo lectura). Casos 9 a 14 en `PRUEBAS.md`: dibujar sin vista previa, limpiar sin OK, pisar el original, comando libre, sin herramientas conectadas y apuro que no salta el OK. Las herramientas viven en el repo privado `estudio-sur-tools`.

## 1.0.0 — 221f65 — Primera versión para Andrea
Ramas bandeja, seguimiento, normativa y propuesta. Reglas BORRADOR / OK / FUENTE. Planos solo lectura. Datos del estudio.
