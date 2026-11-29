// Arma el archivo único que se pega en el Project de Claude Desktop.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export const SALIDA = "proyecto/ESTUDIO-SUR.md";
const ORDEN = ["principal", "bandeja", "seguimiento", "normativa", "propuesta", "dibujo"];

const leer = (f) => readFileSync(f, "utf8").trimEnd();
const bajarTitulos = (txt) => txt.replace(/^(#+ )/gm, "#$1");
const titulo = (txt) => txt.match(/^# (.+)$/m)[1];

export function construir() {
  const ramas = ORDEN.map((n) => leer(`agents/${n}.md`));
  const compartido = leer("agents/_compartido.md");

  const titulos = new Map(ORDEN.map((n, i) => [n, titulo(ramas[i])]));
  titulos.set("_compartido", titulo(compartido));

  const agents = leer("AGENTS.md")
    .replace(/`agents\/([\w-]+)\.md`/g, (_, n) => `la sección «${titulos.get(n)}»`)
    .replace(/→ la sección/g, "→ ver la sección");

  const cuerpo = [agents, bajarTitulos(compartido), ...ramas.map(bajarTitulos)].join("\n\n");
  // semver lo sube Lucas (package.json); el hash sale del contenido y cambia con cada edición.
  const semver = JSON.parse(readFileSync("package.json", "utf8")).version;
  const hash = createHash("sha256").update(cuerpo).digest("hex").slice(0, 6);

  const texto =
    [
      "<!-- GENERADO por `pnpm build:project` desde AGENTS.md y agents/. No editar a mano. -->",
      `Versión del sistema: ${semver} (${hash}). Si te preguntan qué versión tenés, respondé exactamente: ${semver} (${hash})`,
      cuerpo,
    ].join("\n\n") + "\n";
  return { texto, semver, hash };
}

export const armar = () => construir().texto;
