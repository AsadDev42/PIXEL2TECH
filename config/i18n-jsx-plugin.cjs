/**
 * Babel plugin: routes every piece of visible JSX text through the i18n
 * runtime, so a translated URL renders the exact English component tree with
 * the words swapped. English output is unchanged (the lookup returns its input).
 *
 * - JSX text            ->  {__t("text")}
 * - {expression} child  ->  {__tx(expression)}  (strings translated, the rest passed through)
 * - alt/title/aria-label/placeholder strings on elements -> {__ta(...)} (always a string)
 */
const ATTRS = new Set(["alt", "title", "aria-label", "placeholder"]);
const SKIP_PARENTS = new Set(["script", "style", "code", "pre"]);

// Same whitespace rules React uses for JSX text.
function clean(value) {
  const lines = value.split(/\r\n|\n|\r/);
  let lastNonEmpty = 0;
  for (let i = 0; i < lines.length; i++) if (/[^ \t]/.test(lines[i])) lastNonEmpty = i;
  let out = "";
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].replace(/\t/g, " ");
    if (i !== 0) line = line.replace(/^[ ]+/, "");
    if (i !== lines.length - 1) line = line.replace(/[ ]+$/, "");
    if (line) {
      if (i !== lastNonEmpty) line += " ";
      out += line;
    }
  }
  return out;
}

module.exports = function i18nJsx({ types: t }) {
  const parentName = (path) => {
    const el = path.findParent((p) => p.isJSXElement());
    const name = el && el.node.openingElement.name;
    return name && name.type === "JSXIdentifier" ? name.name : "";
  };
  // Only HTML elements (lowercase tags): on components these props are data.
  const onDomElement = (attrPath) => {
    const name = attrPath.parentPath && attrPath.parentPath.node.name;
    return Boolean(name && name.type === "JSXIdentifier" && /^[a-z]/.test(name.name));
  };
  const isCall = (node) =>
    node &&
    node.type === "CallExpression" &&
    node.callee.type === "Identifier" &&
    ["__t", "__tx", "__ta"].includes(node.callee.name);

  return {
    name: "i18n-jsx",
    visitor: {
      Program: {
        exit(path, state) {
          if (!state.i18nUsed) return;
          path.unshiftContainer(
            "body",
            t.importDeclaration(
              [
                t.importSpecifier(t.identifier("__t"), t.identifier("__t")),
                t.importSpecifier(t.identifier("__tx"), t.identifier("__tx")),
                t.importSpecifier(t.identifier("__ta"), t.identifier("__ta")),
              ],
              t.stringLiteral("@/lib/i18n/runtime"),
            ),
          );
        },
      },
      JSXText(path, state) {
        const text = clean(path.node.value);
        if (!text.trim() || !/\p{L}/u.test(text)) return;
        if (SKIP_PARENTS.has(parentName(path))) return;
        state.i18nUsed = true;
        path.replaceWith(
          t.jsxExpressionContainer(t.callExpression(t.identifier("__t"), [t.stringLiteral(text)])),
        );
        path.skip();
      },
      JSXExpressionContainer(path, state) {
        const expr = path.node.expression;
        if (expr.type === "JSXEmptyExpression" || isCall(expr)) return;
        if (path.parent.type === "JSXAttribute") {
          const name = path.parent.name.name;
          if (typeof name !== "string" || !ATTRS.has(name)) return;
          if (!onDomElement(path.parentPath)) return;
        } else if (path.parent.type !== "JSXElement" && path.parent.type !== "JSXFragment") {
          return;
        }
        if (
          expr.type === "JSXElement" ||
          expr.type === "JSXFragment" ||
          expr.type === "NumericLiteral" ||
          expr.type === "ArrowFunctionExpression" ||
          expr.type === "FunctionExpression" ||
          expr.type === "BooleanLiteral" ||
          expr.type === "NullLiteral"
        )
          return;
        if (path.parent.type === "JSXElement" && SKIP_PARENTS.has(parentName(path))) return;
        state.i18nUsed = true;
        const fn = path.parent.type === "JSXAttribute" ? "__ta" : "__tx";
        path.node.expression = t.callExpression(t.identifier(fn), [expr]);
      },
      JSXAttribute(path, state) {
        const name = path.node.name.name;
        if (typeof name !== "string" || !ATTRS.has(name)) return;
        if (!onDomElement(path)) return;
        const value = path.node.value;
        if (!value || value.type !== "StringLiteral" || !/\p{L}/u.test(value.value)) return;
        state.i18nUsed = true;
        path.node.value = t.jsxExpressionContainer(
          t.callExpression(t.identifier("__ta"), [t.stringLiteral(value.value)]),
        );
      },
    },
  };
};
