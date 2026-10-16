import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SALIDA, construir } from "./proyecto.mjs";

const { texto, semver, hash } = construir();
mkdirSync(dirname(SALIDA), { recursive: true });
writeFileSync(SALIDA, texto);
console.log(`Generado ${SALIDA} — versión ${semver} (${hash})`);
