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

  return (id, rootClass, component, { helpers = [], theme = false, rich = false } = {}) => {
    const classes = new Set(dynamicClasses[id]);
    let rootClasses;
    function collect(source) {
      function visit(node) {
        if (node.type === "JSXAttribute" && node.name.name === "className" && node.value) {
          const names = source.slice(node.value.start, node.value.end).match(/[a-zA-Z][\w-]*/g) ?? [];
          for (const name of names) classes.add(name);
          if (names.includes(rootClass) && names.includes("vb-root")) rootClasses = new Set(names);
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
      visit(parse(source, { sourceType: "module", plugins: ["typescript", "jsx"], attachComment: false }));
    }
    collect(component);
    for (const helper of helpers) collect(helper);
    if (!rootClasses) throw new Error(`Missing .${rootClass} root for ${id}`);

    const scope = `:where(.${rootClass})`;
    const scopeNode = parser.astSync(scope).first.first;
    const css = base.clone();
    css.walkRules((rule) => {
      if (rule.parent.name?.endsWith("keyframes")) return;
      const scoped = [];
      for (const selector of parser.astSync(rule.selector).nodes) {
        let suffix = selector.clone();
        let prefix = "";
        const boundary = suffix.nodes.findIndex((node) => node.type === "combinator");
        const leading = boundary < 0 ? suffix.nodes : suffix.nodes.slice(0, boundary);
        const startsInTheme = leading.some((node) => node.type === "class" && /^(?:vb-theme(?:-|$)|vb-color-)/.test(node.value));
        if (startsInTheme) {
          if (!theme || leading.some((node) => node.type === "class" && !/^(?:vb-theme(?:-|$)|vb-color-)/.test(node.value))) continue;
          if (boundary < 0) {
            scoped.push(`${selector.toString().trim()}:has(> ${scope})`);
            continue;
          }
          prefix = suffix.nodes.slice(0, boundary + 1).join("").trimStart();
          for (const node of suffix.nodes.slice(0, boundary + 1)) node.remove();
        }
        if (!matchesClasses(suffix, classes)) continue;
        let hasComponentClass = false;
        suffix.walkClasses((node) => {
          if (classes.has(node.value)) hasComponentClass = true;
        });
        if (!hasComponentClass) continue;
        const firstCompound = [];
        for (const node of suffix.nodes) {
          if (node.type === "combinator") break;
          firstCompound.push(node);
        }
        const firstClasses = firstCompound.filter((node) => node.type === "class").map((node) => node.value);
        if (!firstClasses.includes("vb-root") && !firstClasses.includes(rootClass)) {
          scoped.push(`${prefix}${scope} ${suffix.toString().trim()}`);
        }
        if (firstClasses.length && firstClasses.every((name) => rootClasses.has(name))) {
          const pseudo = firstCompound.findIndex((node) => node.type === "pseudo" && node.value.startsWith("::"));
          if (pseudo < 0) suffix.insertAfter(firstCompound.at(-1), scopeNode.clone());
          else suffix.insertBefore(firstCompound[pseudo], scopeNode.clone());
          scoped.push(`${prefix}${suffix.toString().trim()}`);
        }
      }
      if (scoped.length) rule.selector = scoped.join(",\n");
      else rule.remove();
    });
    const animations = new Set();
    const customProperties = new Set();
    css.walkDecls((declaration) => {
      if (declaration.prop.startsWith("--")) customProperties.add(declaration.prop);
      for (const name of declaration.value.match(/--[\w-]+/g) ?? []) customProperties.add(name);
      if (/^animation(?:-name)?$/.test(declaration.prop)) {
        for (const name of declaration.value.match(/[\w-]+/g) ?? []) animations.add(name);
      }
    });
    css.walkAtRules((rule) => {
      if (!rule.nodes?.length
        || (rule.name.endsWith("keyframes") && !animations.has(rule.params))
        || (rule.name === "property" && !customProperties.has(rule.params))) rule.remove();
    });
    const fallbacks = rich ? `
      --vb-font-sans: var(--vb-install-font, system-ui, sans-serif);
      --vb-font-serif: var(--vb-install-serif, Georgia, serif);
      --vba: var(--vbt-accent, #197455);
    ` : "";
    css.append(`\n.${rootClass}.vb-root { ${fallbacks} font-family: var(--vb-install-font, inherit); }\n`);
    return css.toString();
  };
}

function matchesClasses(selector, classes) {
  return selector.nodes.every((node) => {
    if (node.type === "class") return classes.has(node.value);
    if ([":is", ":where", ":has"].includes(node.value) && node.nodes) {
      return node.nodes.some((choice) => matchesClasses(choice, classes));
    }
    return true;
  });
}
