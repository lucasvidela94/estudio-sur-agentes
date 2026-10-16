// Rechaza mensajes de commit con atribución de IA.
import { readFileSync } from "node:fs";

const msg = readFileSync(process.argv[2], "utf8");
const prohibido = [
  /co-authored-by:\s*claude/i,
  /claude-session:/i,
  /generated with \[?claude/i,
  /claude\.ai\/(code|chat)/i,
  /🤖/u,
];

const hit = prohibido.find((re) => re.test(msg));
if (hit) {
  console.error(
    `Commit rechazado: el mensaje tiene atribución de IA (${hit}). Sacala y reintentá.`,
  );
  process.exit(1);
}
