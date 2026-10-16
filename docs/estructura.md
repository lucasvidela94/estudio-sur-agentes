# Cómo está organizado y cómo se usa

Andrea solo abre Claude Desktop. Todo lo técnico lo hace Lucas una vez; ella no toca terminal ni carpetas.

## Quién hace qué

| | Andrea | Lucas |
|---|---|---|
| Usa Claude | Sí, en un Project | Para probar |
| Edita reglas | No | Sí, en `agents/` |
| Actualiza el Project | No | Sí (paso de abajo) |

## La fuente de verdad es el repo

```
AGENTS.md              punteros a las ramas
agents/_compartido.md  reglas, formato, datos del estudio
agents/*.md            una rama por tarea
proyecto/ESTUDIO-SUR.md  TODO lo anterior en un archivo (generado)
PRUEBAS.md             casos para chequear el comportamiento
```

`proyecto/ESTUDIO-SUR.md` es lo único que va a Claude Desktop. No se edita a mano: se genera con `pnpm build:project`. Si las reglas cambian y el archivo no, `pnpm check` falla (hook y CI).

## Setup inicial (Lucas, una vez)

1. Claude Desktop → Projects → nuevo Project «Estudio Sur».
2. Pegar el contenido de `proyecto/ESTUDIO-SUR.md` en las instrucciones del Project. Si no entra, subirlo como archivo del Project y poner en las instrucciones: «Seguí el archivo ESTUDIO-SUR.md».
3. Conectar Gmail solo si Andrea lo pide (Fase 2 del roadmap). La regla de BORRADOR vale igual.
4. Correr las pruebas (abajo) y dejar el Project a mano en el celu de Andrea.

## Actualizar el Project (Lucas, cada vez que cambian las reglas)

1. Editar `agents/…` (la regla va en un solo lugar).
2. `pnpm build:project`, commitear.
3. Volver a pegar `proyecto/ESTUDIO-SUR.md` en el Project. Sin este paso, Andrea sigue con las reglas viejas.

## Una conversación por tarea

Un pedido = un chat nuevo en el Project. Si sigue el mismo tema (corregir el BORRADOR), sigue en el mismo chat.

- Los datos de un cliente no se mezclan con los de otro.
- Cada chat carga solo lo que necesita.
- Si no sabe qué rama usar, que lo pida igual: `principal` decide.

## Archivos de clientes

PDFs de la muni, fotos y borradores se adjuntan en el chat. No van al repo. Si algún día se usan carpetas locales, `trabajos/` ya está ignorada por git.

## Probar el comportamiento

Solo corren las reglas en el mismo texto que usa Andrea.

- **Automático (Lucas):** `pnpm pruebas` corre los casos de `PRUEBAS.md` y muestra pedido, esperado y respuesta. `pnpm pruebas 3` corre solo el caso 3. Gasta tokens: no va en hooks ni en CI.
- **A mano:** un chat nuevo en el Project por caso, pegar el pedido y comparar con «Esperado».

Lo que falle se anota en `docs/problemas.md`. Si se repite 2 veces, se arregla la rama.

## Opcional más adelante: Claude Code en carpeta

Abrir esta carpeta en Claude Code carga `CLAUDE.md` solo, y Claude puede leer PDFs sueltos. No hace falta para empezar y no se prueba todavía con Andrea.
