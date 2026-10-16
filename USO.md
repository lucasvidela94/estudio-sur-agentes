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
Claude no te toca el plano por ahora.

**Regla del papelito:**
> Nada sale a cliente o muni sin que yo lo lea. Sin mi OK queda en BORRADOR.

Palabras que usamos siempre igual: `BORRADOR`, `OK`, `FUENTE`.

## Para Lucas — cómo está armado

```
AGENTS.md = punteros (siempre cargado, corto a propósito)
agents/_compartido.md = reglas que valen para todos
agents/principal.md = reparte a 1 rama y hace seguimiento
agents/bandeja.md / seguimiento.md / normativa.md / propuesta.md = 1 tarea cada uno
PRUEBAS.md = 5 casos para chequear después de editar
```

**Conectar en Claude Desktop (Win11):**
1. Claude → Settings → Projects → Nuevo Project "Estudio Sur".
2. En instrucciones del Project pegá el contenido de `AGENTS.md` + `agents/_compartido.md`.
3. Subí como conocimiento: `principal.md` + las 4 ramas (`bandeja`, `seguimiento`, `normativa`, `propuesta`).
4. Corré los casos de `PRUEBAS.md`. El primero: `Ordename esto: mail de prueba` → tiene que responder en BORRADOR y pedir OK.

**Twekear sin romper:**
- Cambiar comportamiento = editar 1 archivo, no todos. Después correr `PRUEBAS.md`.
- Nuevo caso que duele 2 veces = nuevo `agents/<caso>.md` + 1 línea en `AGENTS.md`.
- No duplicar reglas: lo común va en `_compartido.md`.
- Chequeos al commitear: `pnpm install` una vez y los hooks quedan activos. `pnpm verify` los corre a mano (oxlint + oxfmt + punteros, tamaños y palabras ancla). La CI corre lo mismo en cada push.

**Qué no hacer:**
- No conectar AutoCAD/Revit directo todavía (Fase 2).
- No rutinas automáticas que manden cosas solas.
- No prometer FOT/FOS/retiros sin PDF oficial.

## Si algo sale mal

Anotalo en `docs/problemas.md` (fecha, qué pegaste, qué pasó, qué esperabas). Si se repite 2 veces, se arregla el archivo de la rama.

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
