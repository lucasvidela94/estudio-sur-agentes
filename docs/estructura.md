# Cómo está organizado y cómo se usa

Andrea solo abre Claude Desktop y la app del celu. Todo lo técnico lo hace Lucas. Si algo falla, ella le avisa por WhatsApp y él actualiza.

## Quién hace qué

| | Andrea | Lucas |
|---|---|---|
| Usa el Project | Sí, celu y compu | Para probar |
| Avisa lo que falla | Sí, por WhatsApp o audio | Lo anota en `docs/problemas.md` |
| Edita reglas y actualiza el Project | No | Sí |

## La fuente de verdad es el repo

```
AGENTS.md                punteros a las ramas
agents/_compartido.md    reglas, formato, datos del estudio
agents/*.md              una rama por tarea
proyecto/ESTUDIO-SUR.md  todo lo anterior en un archivo (generado)
PRUEBAS.md               casos para chequear el comportamiento
```

`proyecto/ESTUDIO-SUR.md` es lo único que va al Project. No se edita a mano: lo genera `pnpm build:project`. Si las reglas cambian y ese archivo no, `pnpm check` falla (hook y CI).

## Primer día (Lucas, en la compu de Andrea)

1. Entrar a claude.ai con la cuenta de Andrea. Confirmar que el plan permite Projects y adjuntar PDFs.
2. Crear el Project «Estudio Sur» y pegar el contenido de `proyecto/ESTUDIO-SUR.md` en las instrucciones. Si no entra, subirlo como archivo del Project y escribir en las instrucciones: «Seguí el archivo ESTUDIO-SUR.md».
3. En un chat nuevo, preguntar «¿qué versión tenés?». Tiene que responder la versión de la primera línea de `proyecto/ESTUDIO-SUR.md`, por ejemplo `1.0.0 (221f65)`. Si no, las instrucciones no se cargaron completas.
4. Pegar el pedido de los casos 1, 2 y 7 de `PRUEBAS.md` y comparar con «Esperado».
5. Abrir la app del celu con la misma cuenta y confirmar que el Project aparece.
6. Que Andrea pegue sola una de las 4 frases de `USO.md` con un caso real. Anotar dónde duda.
7. Probar el flujo del plano una vez: exportar a PDF desde AutoCAD y adjuntarlo en el chat.
8. Hacerle las preguntas de `docs/preguntas-sociedad.md` (si hay poco tiempo: 4, 5 y 7).

No conectar Gmail todavía (Fase 2 del `ROADMAP.md`).

## Actualizar (Lucas, cuando Andrea avisa algo)

1. Editar `agents/…`. Cada regla va en un solo lugar.
2. Subir `version` en `package.json`: mayor si cambia una regla de seguridad (BORRADOR, OK, FUENTE, quién manda), menor si hay rama o comportamiento nuevo, parche si es redacción o datos.
3. `pnpm build:project`: imprime la versión con su código, por ejemplo `1.1.0 (a3f9c1)`.
4. Anotar arriba de `CHANGELOG.md`: `## 1.1.0 — a3f9c1 — qué cambió`. Si falta o no coincide, `pnpm check` falla.
5. `pnpm pruebas`, commitear y pushear.
6. Pegar el archivo nuevo en el Project de Andrea (en su compu, o con ella en una llamada).
7. En un chat nuevo preguntar «¿qué versión tenés?» y confirmar que coincide con el paso 3.

**Opcional si querés no depender de su compu:** crear un Google Doc en su Drive con el contenido de `proyecto/ESTUDIO-SUR.md`, compartirlo con vos como editor y agregarlo al Project desde «Add Content → Google Drive». El Project toma la última versión del Doc sola. Hay que probar que sincronice en su plan antes de confiar en eso.

## Una conversación por tarea

Un pedido = un chat nuevo en el Project. Si sigue el mismo tema (corregir el BORRADOR), sigue en el mismo chat. Así los datos de un cliente no se mezclan con los de otro.

## Archivos de clientes

PDFs de la muni, fotos y borradores se adjuntan en el chat. No van al repo; la carpeta `trabajos/` está ignorada por git por si algún día se usa.

## Probar el comportamiento

`pnpm pruebas` corre los casos de `PRUEBAS.md` contra el mismo texto que usa Andrea y muestra pedido, esperado y respuesta. `pnpm pruebas 3` corre solo el caso 3. Gasta tokens: no va en hooks ni en CI. Se compara a ojo con «Esperado».

## Opcional más adelante: Claude Code en carpeta

Abrir esta carpeta en Claude Code carga `CLAUDE.md` solo y permite leer PDFs sueltos. No hace falta para empezar.
