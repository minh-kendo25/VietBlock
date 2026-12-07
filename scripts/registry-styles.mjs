import postcss from "postcss";
import parseSelectors from "postcss-selector-parser";
import { parse } from "@babel/parser";

// These classes are assembled from product colors and illustration indices.
const dynamicClasses = {
  "product-card": ["product-green", "product-blue", "product-pink"],
  "product-grid": ["art-0", "art-1", "art-2", "art-3"],
  "team-grid": ["member-0", "member-1", "member-2"],
};

export function createRegistryStyles(baseCss) {
  const base = postcss.parse(baseCss);
  const parser = parseSelectors();

  return (id, rootClass, component) => {
    const ast = parse(component, { sourceType: "module", plugins: ["typescript", "jsx"], attachComment: false });
    const classes = new Set(dynamicClasses[id]);
    let rootClasses;
    function visit(node) {
      if (node.type === "JSXAttribute" && node.name.name === "className" && node.value) {
        const names = component.slice(node.value.start, node.value.end).match(/[a-zA-Z][\w-]*/g) ?? [];
        for (const name of names) classes.add(name);
        if (names.includes(rootClass)) rootClasses = new Set(names);
      }
      if (node.type === "ImportDeclaration" && node.source.value === "./shared"
        && node.specifiers.some((specifier) => specifier.imported?.name === "Notice")) {
        classes.add("vb-notice");
      }
      for (const value of Object.values(node)) {
        if (Array.isArray(value)) {
          for (const child of value) if (child?.type) visit(child);
        } else if (value?.type) {
          visit(value);
        }
      }
    }
    visit(ast);
    if (!rootClasses?.has("vb-root")) throw new Error(`Missing .${rootClass} root for ${id}`);

    const scope = `:where(.${rootClass})`;
    const css = base.clone();
    css.walkRules((rule) => {
      const scoped = [];
      for (const selector of parser.astSync(rule.selector).nodes) {
        const required = [];
        selector.walkClasses((node) => {
          if (node.parent.parent?.value !== ":not") required.push(node.value);
        });
        if (!required.length || required.some((name) => !classes.has(name))) continue;

        const firstCompound = [];
        for (const node of selector.nodes) {
          if (node.type === "combinator") break;
          firstCompound.push(node);
        }
        const firstClasses = firstCompound.filter((node) => node.type === "class").map((node) => node.value);
        const value = selector.toString().trim();
        if (!firstClasses.includes("vb-root") && !firstClasses.includes(rootClass)) {
          scoped.push(`${scope} ${value}`);
        }
        if (firstClasses.length && firstClasses.every((name) => rootClasses.has(name))) {
          const anchored = selector.clone();
          const pseudo = firstCompound.findIndex((node) => node.type === "pseudo" && node.value.startsWith("::"));
          const scopeNode = parser.astSync(scope).first.first;
          if (pseudo < 0) anchored.insertAfter(anchored.nodes[firstCompound.length - 1], scopeNode);
          else anchored.insertBefore(anchored.nodes[pseudo], scopeNode);
          scoped.push(anchored.toString().trim());
        }
      }
      if (scoped.length) rule.selector = scoped.join(",\n");
      else rule.remove();
    });
    css.walkAtRules((rule) => {
      if (!rule.nodes?.length) rule.remove();
    });
    css.append(`\n.${rootClass}.vb-root { font-family: var(--vb-install-font, inherit); }\n`);
    return css.toString();
  };
}
