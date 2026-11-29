# estudio-sur-agentes

Reglas y ramas de Claude para Estudio Sur (Andrea). Andrea las usa pegadas en un Project de Claude (celu y Desktop); este repo es la fuente de verdad y lo mantiene Lucas.

## Mapa

```
AGENTS.md                punteros a las ramas (CLAUDE.md lo importa)
agents/_compartido.md    reglas, formato, datos del estudio
agents/*.md              una rama por tarea
proyecto/ESTUDIO-SUR.md  todo junto, GENERADO: es lo que se pega en el Project
PRUEBAS.md               casos para validar el comportamiento
CHANGELOG.md             una entrada por versión
USO.md                   guía para Andrea y para vos
docs/                    estructura, problemas, preguntas sociedad, plan IG
scripts/                 build, check, pruebas, hook de commit-msg
```

## Comandos

```
pnpm install        una vez; activa los hooks de husky
pnpm build:project  regenera proyecto/ESTUDIO-SUR.md y muestra la versión
pnpm verify         oxlint + oxfmt + check (lo mismo corre en hook y CI)
pnpm pruebas [n]    corre PRUEBAS.md con claude -p (gasta tokens; solo a mano)
```

## Corregir algo (flujo limpio)

1. Andrea avisa. Lo anotás en `docs/problemas.md`.
2. Un problema = un cambio = un commit. Editás solo `agents/` (nunca `proyecto/` a mano).
3. Subís `version` en `package.json` (mayor: regla de seguridad, menor: rama o comportamiento nuevo, parche: redacción o datos).
4. `pnpm build:project` y anotás arriba de `CHANGELOG.md`: `## X.Y.Z — hash — qué cambió`.
5. `pnpm pruebas` y `pnpm verify`.
6. Commit con mensaje corto tipo `fix: …` o `feat: …`, sin atribución de IA (el hook lo rechaza). Push.
7. Pegás `proyecto/ESTUDIO-SUR.md` en el Project y preguntás «¿qué versión tenés?»: tiene que coincidir.

Pasos completos y primer día con Andrea: `docs/estructura.md`.

## Reglas que no se rompen

- Nada sale a cliente o muni sin OK de Andrea; todo queda en BORRADOR.
- Cada dato de norma lleva FUENTE; sin FUENTE, «no puedo confirmar».
- Los planos de Andrea no se tocan. Para dibujar: propuesta con vista previa, OK de Andrea y siempre en una copia. Las rutinas que mandan cosas solas no entran antes de la Fase 5.
- Datos de clientes nunca al repo (`trabajos/` está ignorada).

Qué sigue y cuándo: `ROADMAP.md`.
