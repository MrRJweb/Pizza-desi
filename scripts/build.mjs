/*
  build.mjs — compiles src/pizza-desi.jsx → assets/app.js
  No bundler needed: strips the module imports, transpiles JSX with the
  TypeScript compiler, and binds React + lucide-react from CDN globals.
  Run:  npm install && npm run build
*/
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

let src = readFileSync(new URL("../src/pizza-desi.jsx", import.meta.url), "utf8");

/* 1 — collect the lucide-react icon names (respecting `X as Y` aliases) */
const lucideMatch = src.match(/import\s*\{([\s\S]*?)\}\s*from\s*"lucide-react";/);
if (!lucideMatch) throw new Error("lucide-react import not found in src/pizza-desi.jsx");
const icons = lucideMatch[1]
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean)
  .map((s) => {
    const alias = s.match(/^(\w+)\s+as\s+(\w+)$/);
    return alias ? { source: alias[1], local: alias[2] } : { source: s, local: s };
  });

/* 2 — strip module syntax (globals are provided by the banner below) */
src = src
  .replace(/import\s*React\s*,\s*\{[\s\S]*?\}\s*from\s*"react";/, "")
  .replace(/import\s*\{[\s\S]*?\}\s*from\s*"lucide-react";/, "")
  .replace(/export default function PizzaDesiApp/, "function PizzaDesiApp");

/* 3 — transpile JSX → React.createElement */
const js = ts.transpileModule(src, {
  compilerOptions: {
    jsx: ts.JsxEmit.React,
    target: ts.ScriptTarget.ES2018,
    module: ts.ModuleKind.ESNext,
  },
}).outputText;

/* 4 — banner: bind globals; every icon degrades gracefully if the lucide CDN
       script ever fails, so the site keeps working no matter what. */
const banner = `/* Pizza Desi — built from src/pizza-desi.jsx. Edit the source, then \`npm run build\`. */
(function () {
"use strict";
var React = window.React, ReactDOM = window.ReactDOM;
if (!React || !ReactDOM) { document.getElementById("root").innerHTML = "<p style='color:#FFF4E4;font-family:sans-serif;padding:40px'>React failed to load from the CDN. Check your connection and refresh.</p>"; return; }
var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef,
    useMemo = React.useMemo, useCallback = React.useCallback, useId = React.useId;
var __L = window.LucideReact || window.lucideReact || window["lucide-react"] || window.lucide || {};
function __fallbackIcon() {
  return function (p) {
    p = p || {}; var s = p.size || 16;
    return React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none",
      stroke: "currentColor", strokeWidth: 2, className: p.className, style: p.style, "aria-hidden": "true" },
      React.createElement("circle", { cx: 12, cy: 12, r: 9 }));
  };
}
function __pick(n) { return (__L && __L[n]) || __fallbackIcon(n); }
${icons.map((i) => `var ${i.local} = __pick("${i.source}");`).join("\n")}
`;

const footer = `
var __root = document.getElementById("root");
ReactDOM.createRoot(__root).render(React.createElement(PizzaDesiApp));
})();
`;

writeFileSync(new URL("../assets/app.js", import.meta.url), banner + js + footer);
console.log("✓ built assets/app.js (" + (banner + js + footer).length + " bytes)");
