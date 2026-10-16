// Chequeos de los archivos que carga el agente. Falla (exit 1) si alguno se rompe.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { SALIDA, armar, construir } from "./proyecto.mjs";

const MAX_AGENTS_MD = 30;
const MAX_RAMA = 40;
const ANCLAS = ["BORRADOR", "OK", "FUENTE"];

const errores = [];
const leer = (f) => readFileSync(f, "utf8");
const lineas = (f) => leer(f).split("\n").length - 1;

// 1. Tamaño
if (lineas("AGENTS.md") > MAX_AGENTS_MD)
  errores.push(`AGENTS.md: ${lineas("AGENTS.md")} líneas (tope ${MAX_AGENTS_MD})`);
const ramas = readdirSync("agents").filter((f) => f.endsWith(".md"));
for (const f of ramas) {
  const n = lineas(`agents/${f}`);
  if (n > MAX_RAMA) errores.push(`agents/${f}: ${n} líneas (tope ${MAX_RAMA})`);
}

// 2. Punteros de AGENTS.md y CLAUDE.md apuntan a archivos que existen
const agentsMd = leer("AGENTS.md");
const punteros = [...agentsMd.matchAll(/`(agents\/[\w-]+\.md)`/g)].map((m) => m[1]);
for (const p of punteros)
  if (!existsSync(p)) errores.push(`AGENTS.md apunta a ${p}, que no existe`);
for (const m of leer("CLAUDE.md").matchAll(/^@(\S+)/gm))
  if (!existsSync(m[1])) errores.push(`CLAUDE.md importa ${m[1]}, que no existe`);

// 3. Cada archivo de agents/ está mencionado en AGENTS.md
for (const f of ramas)
  if (!punteros.includes(`agents/${f}`)) errores.push(`agents/${f} no está en AGENTS.md`);

// 4. Ningún .md del repo menciona un archivo que no existe
const docs = [
  ...readdirSync(".").filter((f) => f.endsWith(".md")),
  ...readdirSync("docs").map((f) => `docs/${f}`),
  ...ramas.map((f) => `agents/${f}`),
];
for (const doc of docs)
  for (const m of leer(doc).matchAll(/`((?:agents|docs)\/[\w.-]+\.md|[A-Z_]+\.md)`/g))
    if (!existsSync(m[1])) errores.push(`${doc} menciona ${m[1]}, que no existe`);

// 5. Palabras ancla presentes en las reglas compartidas
const compartido = leer("agents/_compartido.md");
for (const a of ANCLAS)
  if (!new RegExp(`\\b${a}\\b`).test(compartido))
    errores.push(`agents/_compartido.md perdió la palabra ancla ${a}`);

// 6. El archivo del Project está al día con las reglas
if (!existsSync(SALIDA) || leer(SALIDA) !== armar())
  errores.push(`${SALIDA} desactualizado: corré pnpm build:project y commiteá el resultado`);

// 7. CHANGELOG: la entrada de arriba es la versión y el contenido actuales
const { semver, hash } = construir();
const ultima = leer("CHANGELOG.md").match(/^## (\d+\.\d+\.\d+) — (\w+)/m);
if (!ultima || ultima[1] !== semver || ultima[2] !== hash)
  errores.push(
    `CHANGELOG.md debe empezar con "## ${semver} — ${hash} — qué cambió". ` +
      `Si cambiaste reglas, subí "version" en package.json (mayor: regla de seguridad, menor: rama o comportamiento nuevo, parche: redacción), corré pnpm build:project y anotá la entrada`,
  );

if (errores.length) {
  console.error("FALLÓ check:\n" + errores.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log("check OK");
