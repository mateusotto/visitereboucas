// Gera public/sale-2/index.html a partir de template.html,
// substituindo {{i:nome-do-icone}} pelo SVG inline do Lucide (já instalado).
// Uso: node src/sale-2/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const iconsDir = join(root, "node_modules", "lucide-react", "dist", "esm", "icons");
const cache = new Map();

function icon(name) {
  if (cache.has(name)) return cache.get(name);
  const src = readFileSync(join(iconsDir, `${name}.js`), "utf8");
  const start = src.indexOf("[", src.indexOf("createLucideIcon(\""));
  const end = src.lastIndexOf("]);");
  // Literal de array estático do próprio pacote (sem código executável).
  const nodes = Function(`"use strict"; return (${src.slice(start, end + 1)});`)();
  const inner = nodes
    .map(([tag, attrs]) => {
      const a = Object.entries(attrs)
        .filter(([k]) => k !== "key")
        .map(([k, v]) => `${k}="${v}"`)
        .join(" ");
      return `<${tag} ${a}/>`;
    })
    .join("");
  const svg = `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  cache.set(name, svg);
  return svg;
}

const tpl = readFileSync(join(here, "template.html"), "utf8");
const out = tpl.replace(/\{\{i:([a-z0-9-]+)\}\}/g, (_, n) => icon(n));
writeFileSync(join(root, "public", "sale-2", "index.html"), out);
const pages = (out.match(/<section class="slide/g) || []).length;
console.log(`sale-2: ${pages} páginas, ${cache.size} ícones`);
