# Memoria de proyectos (engram)

Para que Claude retome un cliente u obra sin que Andrea repita nada. Las reglas están en la regla 5 de `agents/_compartido.md`.

## Qué es
[engram](https://github.com/Gentleman-Programming/engram) v3.7.2 (estable, MIT): un `.exe` único con una base SQLite local. No lleva nube ni servicios; los datos quedan en la PC de Andrea, en la carpeta de datos que se le indica.

## Probado (2026-11-30, PC de Lucas, sin tocar la config de Andrea)
- Checksum del zip de Windows igual al oficial (`checksums.txt`).
- Dos procesos seguidos (dos «conversaciones»): lo guardado en el primero lo encuentra el segundo.
- Un proyecto nuevo **no se crea nombrándolo** desde Claude (`unknown_project`): tiene que existir antes. Por eso la herramienta `abrir_proyecto` (estudio-sur-tools 0.4.0) lo da de alta sola, junto con su carpeta, la primera vez que Andrea nombra la obra. Ella no hace nada. Para eso el servidor `estudio-sur` necesita la misma `ENGRAM_DATA_DIR` que `engram` en la config de Claude Desktop.
- Probado dentro de Claude Desktop (2026-11-30): guardar y buscar con `project=estudio-sur` anda.
- Con `--tools=` se exponen solo 4 de sus 27 herramientas.
- No probado: Claude Desktop con engram; que Claude cumpla la regla 5 sin que se lo pidan (casos 15 a 17 de `PRUEBAS.md`).

## Entrada para `claude_desktop_config.json`
```json
"engram": {
  "command": "C:\\Users\\<usuario>\\ORGANIZADO\\herramientas\\engram-3.7.2\\bin\\engram.exe",
  "args": ["mcp", "--tools=mem_save,mem_search,mem_context,mem_session_summary"],
  "env": { "ENGRAM_DATA_DIR": "C:\\Users\\<usuario>\\ORGANIZADO\\herramientas\\engram-datos" }
}
```
Sin `--project`: el proyecto lo pasa Claude en cada llamada. Hacer copia del archivo antes de editarlo y reiniciar Claude Desktop.

## Privacidad y límites
- Guarda texto de clientes en una base local: no incluir DNI, CBU, claves ni mails completos (regla 5).
- Borrar un cliente: `engram.exe delete project <nombre>` con `ENGRAM_DATA_DIR` puesta.
- La versión se fija; no se actualiza sola.
- En Claude Desktop no hay ganchos: guardar y retomar dependen de que Claude cumpla la regla 5. Si falla, Andrea puede decir «retomá Ledesma» o «anotá esto».
