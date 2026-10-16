import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SALIDA, armar } from "./proyecto.mjs";

const texto = armar();
mkdirSync(dirname(SALIDA), { recursive: true });
writeFileSync(SALIDA, texto);
console.log(`Generado ${SALIDA} — versión ${texto.match(/Versión del sistema: (\w+)/)[1]}`);
