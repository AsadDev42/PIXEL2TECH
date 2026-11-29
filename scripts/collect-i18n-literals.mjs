// Lists every static JSX text and translatable attribute string in src/routes
// and src/components (what the i18n JSX plugin wraps in __t), including text
// that only appears after interaction (cookie banner, booking form, menus).
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const babel = require("@babel/core");
const plugin = require("../config/i18n-jsx-plugin.cjs");
const root = path.resolve(import.meta.dirname, "..");
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (full.endsWith(".tsx")) files.push(full);
  }
})(path.join(root, "src/routes"));
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (full.endsWith(".tsx")) files.push(full);
  }
})(path.join(root, "src/components"));

const found = new Set();
const collector = () => ({
  visitor: {
    CallExpression(p) {
      if (
        p.node.callee.type === "Identifier" &&
        (p.node.callee.name === "__t" || p.node.callee.name === "__ta")
      ) {
        const arg = p.node.arguments[0];
        if (arg?.type === "StringLiteral") found.add(arg.value.replace(/\s+/g, " ").trim());
      }
    },
  },
});
for (const file of files) {
  const code = readFileSync(file, "utf8");
  const out = babel.transformSync(code, {
    filename: file,
    babelrc: false,
    configFile: false,
    parserOpts: { plugins: ["jsx", "typescript"] },
    plugins: [plugin],
  });
  babel.transformSync(out.code, {
    filename: file,
    babelrc: false,
    configFile: false,
    parserOpts: { plugins: ["jsx", "typescript"] },
    plugins: [collector],
  });
}
const outFile = process.argv[2];
writeFileSync(
  outFile,
  JSON.stringify(
    [...found].filter((s) => /\p{L}/u.test(s)),
    null,
    1,
  ),
);
console.log(files.length, "files,", found.size, "literals");
