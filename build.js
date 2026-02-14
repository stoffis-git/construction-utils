#!/usr/bin/env node
/**
 * Simple ESM → CJS/ESM build script (zero dependencies).
 */
import { readFileSync, writeFileSync, copyFileSync } from "fs";

const src = readFileSync("src/index.js", "utf8");

// ---------- ESM ----------
writeFileSync("dist/index.mjs", src);

// ---------- CJS ----------
const allExports = [];
const re = /export\s+(?:function|const)\s+(\w+)/g;
let m;
while ((m = re.exec(src)) !== null) allExports.push(m[1]);

let cjs = src
  .replace(/^export\s+/gm, "")
  .replace(/^import\s+.*$/gm, "");

cjs += "\nmodule.exports = {\n  " + allExports.join(",\n  ") + "\n};\n";
writeFileSync("dist/index.cjs", cjs);

// ---------- Types ----------
copyFileSync("src/index.d.ts", "dist/index.d.ts");

console.log(`Built ${allExports.length} exports → dist/`);
