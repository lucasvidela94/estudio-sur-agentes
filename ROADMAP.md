# Roadmap — subir solo si ahorra tiempo real

Regla: se sube de fase solo si la anterior ahorra 3-4 hs/semana sin estrés.
Si duele 2 veces, se crea bot. Si no, no.

## Fase 1 — actual (producir sin quemarse)
- `principal`, `normativa`, `propuesta`, `bandeja`, `seguimiento`
- Andrea pega los mails a mano (Gmail conectado recién en Fase 2).
- Experimento `normativa`: con una parcela real, ver si Claude encuentra y lee el código de la muni por su cuenta y cita la URL como FUENTE. Sirve si el checklist sale correcto y verificable; si inventa o no encuentra, sigue el PDF de Andrea.
- Cold emails: en espera. Solo si hay ICP chico (20 inmobiliarias) y hueco.
- Guardrails: proceso en `_compartido.md` + Gmail deshacer 30s. Sin binario Go (overkill).

## Fase 2 — que no toque nada (si Fase 1 anda)
- Conectar Gmail/Drive a Claude (no pegar a mano).
- CRM mínimo: contacto / estado / último mensaje / próximo toque.
- Seguimiento semi-auto: avisa, espera OK, recién manda.

## Fase 3 — dibujo asistido (si tiene 2×90 min/sem)
- AutoCAD (repo `estudio-sur-tools`, reglas 2.0.0): leer planos, cómputo de m² con FUENTE, copias versionadas, PDF y dibujar desde una propuesta en copias con OK. Revit, con pyRevit más adelante. Diseño en `docs/autocad.md`.
- 1-2 botones pyRevit para lo repetitivo.
- Sol/sombra simple por parcela.

## Fase 4 — vender sin quemarse
- 1 post/semana IG + Perfil Google desde `propuesta`.
- Plantilla presupuesto + ficha obra (fotos, m², materiales).
- Finanzas: solo cobros pendientes.

## Fase 5 — código duro (solo si hace falta)
- Hook/script que bloquee enviar sin OK y exija FUENTE.
- Go solo si el script se queda corto. VPS/Orca solo para la web.
