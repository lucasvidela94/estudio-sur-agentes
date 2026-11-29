# Cómo se usa (Andrea + Lucas)

## Para Andrea — 2 modos, sin aprender nada

**Modo celu (con el nene, 10 min):**
Abrí Claude (app o web) y pegá una de estas 4, tal cual:

1. Bandeja
`Ordename esto: [pegá mails o mensajes]`
→ Te devuelve: urgente / espera tu OK / no urgente + borradores listos.

2. Parcela
`Parcela en [dirección, ciudad]: [adjuntá PDF o link de la muni]`
→ Te devuelve checklist corto con FUENTE por ítem. Sin documento oficial te dice "no puedo confirmar" y te pide el PDF.

3. Propuesta
`Armame propuesta para [nombre]: quiere [qué quiere], fotos: [adjuntá si hay]`
→ Te devuelve texto para WhatsApp en BORRADOR. Nada se manda solo.

4. Seguimiento
`Seguimiento a [nombre]: le mandé [qué] hace [cuántos días]`
→ Te devuelve un mensaje corto en BORRADOR y cuándo volver a escribirle.

**Modo compu (Win11, 2×90 min/semana):**
Revit/AutoCAD como siempre + Claude al lado solo para textos y listas.
Es el mismo Project y las mismas 4 frases que en el celu: se ve igual en la app del celu y en Claude Desktop.

**Para que Claude mire un plano:** exportalo a PDF (o sacale captura) y adjuntalo en el chat. Claude lo lee y te cuenta qué ve y qué falta confirmar con FUENTE. No lo modifica y nunca dice «cumple» o «aprobado»: eso lo dice la muni.

**Con AutoCAD abierto (Claude Desktop, en la compu):** pedile «Resumime el plano», «Calculame las superficies», «Guardame una copia» o «Exportame un PDF en A3». Para dibujar, Claude primero te muestra una vista previa y espera tu OK. Dibuja siempre en una copia, nunca en tu plano, y se puede deshacer.

**Regla del papelito:**
> Nada sale a cliente o muni sin que yo lo lea. Sin mi OK queda en BORRADOR.

**Un pedido = un chat nuevo.** Si seguís con el mismo tema (corregir el BORRADOR), seguí en el mismo chat.

Palabras que usamos siempre igual: `BORRADOR`, `OK`, `FUENTE`.

## Para Lucas — cómo está armado

```
AGENTS.md = punteros (siempre cargado, corto a propósito)
agents/_compartido.md = reglas que valen para todos
agents/principal.md = reparte a 1 rama y hace seguimiento
agents/bandeja.md / seguimiento.md / normativa.md / propuesta.md / dibujo.md = 1 tarea cada uno
proyecto/ESTUDIO-SUR.md = todo lo anterior en un archivo (generado; es lo que va al Project)
PRUEBAS.md = 14 casos para chequear después de editar
```

Conectar el Project, actualizarlo y correr las pruebas: `docs/estructura.md`.

**Twekear sin romper:**
- Cambiar comportamiento = editar 1 archivo en `agents/`, correr `pnpm build:project`, subir la versión y anotar `CHANGELOG.md` (el check lo exige), volver a pegar el archivo en el Project y correr `pnpm pruebas`.
- Nuevo caso que duele 2 veces = nuevo `agents/<caso>.md` + 1 línea en `AGENTS.md`.
- No duplicar reglas: lo común va en `_compartido.md`.
- Chequeos al commitear: `pnpm install` una vez y los hooks quedan activos. `pnpm verify` los corre a mano (oxlint + oxfmt + punteros, tamaños y palabras ancla). La CI corre lo mismo en cada push.

**Qué no hacer:**
- No conectar Revit. AutoCAD ya se conecta con el servidor `estudio-sur-tools` (solo en la compu de Andrea, desde Claude Desktop): leer, copias, PDF y dibujar en copias con OK.
- No aplicar nada en AutoCAD sin que Andrea vea antes la vista previa y diga OK.
- No rutinas automáticas que manden cosas solas.
- No prometer FOT/FOS/retiros sin PDF oficial.

## Si algo sale mal

**Andrea:** mandale un WhatsApp o audio a Lucas con qué pegaste y qué pasó. Nada más.

**Lucas:** lo anota en `docs/problemas.md`. Si se repite 2 veces, se arregla el archivo de la rama.

## Ejemplo completo (3 min)

**Ejemplo inventado: los números no son de ningún código real.**

Andrea pega:
`Parcela en Calle X 123, Centenario: https://...codigo-urbano.pdf`

Claude responde:
```
BORRADOR — checklist parcela
1. Retiro frontal 3m — FUENTE: Código art. 12, pág. 4
2. FOT 0.8 / FOS 0.6 — FUENTE: mismo PDF, tabla zona R2
3. Duda: ¿esquina? Confirmame para retiro lateral.
¿Te lo dejo en OK?
```

Andrea: `OK` o `corregí el punto 2`.
Listo. Eso es todo el sistema.
