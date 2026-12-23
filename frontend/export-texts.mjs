// Export the panel translations the Python HTML report needs (frontend/texts.json).
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const KEYS = ["alert_text", "lock_reasons", "events", "phases"];

const { outputFiles } = await build({
  entryPoints: [here("./src/i18n.ts")], bundle: true, format: "esm", write: false,
});
const { strings } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`);

const sorted = (table) => Object.fromEntries(Object.keys(table).sort().map((k) => [k, table[k]]));
const texts = Object.fromEntries(["en", "de"].map((lang) =>
  [lang, Object.fromEntries(KEYS.map((key) => [key, sorted(strings(lang)[key])]))]));

await writeFile(here("../custom_components/precision_grow/frontend/texts.json"),
  `${JSON.stringify(texts, null, 1)}\n`, "utf8");
