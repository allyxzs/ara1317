import { readFileSync, writeFileSync } from "node:fs";
import { analyze, type Lang } from "./core.ts";
import { DEMO } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { serve, PORTA } from "./servidor.ts";

const raw = process.argv.slice(2);
let lang: Lang = "en";
const args: string[] = [];
for (let i = 0; i < raw.length; i++) {
  if (raw[i] === "--lang" && i + 1 < raw.length) {
    if (raw[i + 1] === "pt" || raw[i + 1] === "es") lang = raw[i + 1] as Lang;
    i++;
  } else args.push(raw[i]);
}
const cmd = args[0] ?? "help";
const fileArg = args[1];

try {
  if (cmd === "--version" || args.includes("--version")) console.log("ara1317 1.0.0");
  else if (cmd === "demo") console.log(JSON.stringify(analyze(DEMO, lang), null, 2));
  else if (cmd === "analyze") {
    if (!fileArg) throw new Error("usage: ara1317 analyze <file.json> [--lang en|pt|es]");
    console.log(JSON.stringify(analyze(JSON.parse(readFileSync(fileArg, "utf8")), lang), null, 2));
  } else if (cmd === "grafico") {
    if (fileArg) writeFileSync(fileArg, graficoSvg()); else process.stdout.write(graficoSvg());
  } else if (cmd === "serve") serve(PORTA);
  else console.log("ARA 1317 · Personal Archive Vault\nusage: ara1317 demo|analyze <file.json>|grafico [path]|serve|--version [--lang en|pt|es]");
} catch (e) {
  console.error(`error: ${(e as Error).message}`);
  process.exit(1);
}
