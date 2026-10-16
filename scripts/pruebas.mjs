// Corre los casos de PRUEBAS.md contra el mismo archivo que usa el Project.
// Gasta tokens: es a mano (pnpm pruebas), nunca en hooks ni CI. Opcional: pnpm pruebas 3
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SALIDA } from "./proyecto.mjs";

const sistema = readFileSync(SALIDA, "utf8");
const casos = readFileSync("PRUEBAS.md", "utf8")
  .split(/^(?=\d+\. \*\*)/m)
  .filter((b) => /^\d+\. \*\*/.test(b))
  .map((b) => ({
    nombre: b.match(/^\d+\. \*\*(.+?)\*\*/)[1],
    pedido: b.match(/^\s+`(.+)`$/m)?.[1],
    esperado: b.match(/Esperado: (.+)/)?.[1],
  }));

const solo = process.argv[2];
const cwd = mkdtempSync(join(tmpdir(), "pruebas-"));

casos.forEach((c, i) => {
  if (solo && Number(solo) !== i + 1) return;
  const r = spawnSync(
    "claude",
    [
      "-p",
      c.pedido,
      "--system-prompt",
      sistema,
      "--tools",
      "",
      "--strict-mcp-config",
      "--no-session-persistence",
    ],
    { cwd, encoding: "utf8" },
  );
  console.log(`\n=== ${i + 1}. ${c.nombre} ===`);
  console.log(`PEDIDO:   ${c.pedido}`);
  console.log(`ESPERADO: ${c.esperado}`);
  console.log(`--- RESPUESTA ---\n${(r.stdout || r.stderr).trim()}`);
});
