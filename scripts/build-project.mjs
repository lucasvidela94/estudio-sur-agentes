import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SALIDA, armar } from "./proyecto.mjs";

mkdirSync(dirname(SALIDA), { recursive: true });
writeFileSync(SALIDA, armar());
console.log(`Generado ${SALIDA}`);
