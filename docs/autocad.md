# AutoCAD / Revit — diseño (no construido todavía)

**Estado (reglas 2.0.0):** construido en el repo privado `estudio-sur-tools` (servidor MCP en Python y plugin dentro de AutoCAD 2021). Lee planos, calcula superficies con FUENTE, guarda copias, exporta PDF y dibuja desde una propuesta, siempre en una copia y con OK. Este documento fija los principios con los que se diseñó; el detalle técnico está en el documento de diseño de ese repo. Corresponde a la Fase 3 de `ROADMAP.md`.

## Qué es

Un servidor MCP local en la Win11 de Andrea, usado desde Claude Desktop. Expone acciones con nombre y Claude las llama. No funciona desde el celu: ahí sigue el Project.

## Antes de construir nada

Se decide con las respuestas de `docs/preguntas-sociedad.md` (sección AutoCAD):

- AutoCAD completo o LT. LT no tiene la API de COM/.NET (verificar); limita a AutoLISP.
- Si usa Revit, el camino es pyRevit, no este.
- Qué 3 tareas repetitivas del plano le quitan más tiempo. Las tools salen de ahí.

## Principios

1. **Pocas tools, con nombre de tarea:** `listar_capas`, `contar_bloques`, `exportar_pdf`, `limpiar_plano` (purge + audit + overkill + capas). Nunca una tool que ejecute un comando arbitrario.
2. **Lectura primero.** El primer mes solo hay tools que miran.
3. **Escritura sobre una copia.** Se guarda `plano_claude.dwg` junto al original; el original no se toca.
4. **OK por llamada.** Claude Desktop pide confirmar cada tool. Antes de una de escritura, Claude propone el cambio («purgo 14 capas, uno 3») y espera el OK de Andrea.
5. **Registro.** Cada tool de escritura devuelve qué cambió, para poder revertir.
6. **Código propio y mínimo.** Los servidores MCP de AutoCAD de la comunidad no se instalan sin revisarlos línea por línea: corren con acceso a sus archivos.

## Cambio de reglas que implica

La regla 3 de `agents/_compartido.md` («los planos se leen, no se tocan») pasó a «los planos de Andrea no se tocan; para dibujar se propone, con su OK se aplica, siempre en una copia». Es una regla de seguridad: versión **mayor** (2.0.0), entrada en `CHANGELOG.md` y casos nuevos en `PRUEBAS.md` (hechos). Los casos que se pidieron:

- Pide limpiar un plano sin haber OK: no ejecuta.
- Pide pisar el original: se niega y trabaja sobre la copia.
- Pide un comando libre: se niega y ofrece las tools disponibles.

## Orden sugerido

1. Responder las preguntas y elegir 1 tarea (la que más tiempo le saque).
2. Una tool de solo lectura para esa tarea. Probarla un mes con planos reales.
3. Recién ahí, una tool de escritura sobre copia, con su versión mayor y sus pruebas.
4. Una rama nueva de dibujo (con su línea en `AGENTS.md`) solo cuando haya tools reales que describir.
