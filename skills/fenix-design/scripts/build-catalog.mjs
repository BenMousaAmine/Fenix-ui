import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const skillDir = new URL("../", import.meta.url);
const rootDir = new URL("../../", skillDir);
const catalogDir = new URL("catalog/", skillDir);

const heavyPackages = ["recharts", "@tiptap/react", "@paper-design/shaders-react", "cobe", "dotted-map", "papaparse", "react-day-picker"];

const blockTitles = {
  marketing: "Marketing",
  app: "App",
  commerce: "Commerce",
  fintech: "Fintech",
  ai: "AI",
  social: "Social",
  saas: "SaaS operations",
  glass: "Liquid Glass",
  interactive: "Interactive and devices",
  pages: "Whole pages",
};

const effectTitles = {
  pointer: "Cards and pointer",
  motion: "Motion",
  backgrounds: "Backgrounds",
  text: "Text",
  scroll: "Scroll",
  filters: "Filters and shaders",
  micro: "Micro-interactions",
  buttons: "Buttons",
  lab: "Glass",
  lens: "Glass",
  reveal: "Glass",
};

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const packageName = (dependency) => dependency.replace(/(?<=.)@[^/]*$/, "");

function heavyNote(item) {
  const heavy = (item.dependencies ?? []).map(packageName).filter((name) => heavyPackages.includes(name));
  return heavy.length > 0 ? ` **Heavy:** ${heavy.join(", ")}.` : "";
}

function loadingNote(item) {
  const skeleton = item.files.map((file) => file.path.split("/").pop().replace(".tsx", "")).find((name) => name.endsWith("-skeleton"));
  return skeleton ? ` Loading version: \`${skeleton}\`.` : "";
}

function line(item) {
  return `- \`${item.name}\`: ${item.description}${heavyNote(item)}${loadingNote(item)}`;
}

function section(title, items) {
  return `## ${title}\n\n${items.map(line).join("\n")}\n`;
}

function groupBy(entries) {
  const groups = new Map();
  for (const [title, item] of entries) groups.set(title, [...(groups.get(title) ?? []), item]);
  return [...groups];
}

function page(title, intro, groups) {
  return `# ${title}\n\n${intro}\n\nGenerated from registry.json by scripts/build-catalog.mjs. Do not edit by hand.\n\n${groups.map(([name, items]) => section(name, items)).join("\n")}`;
}

function createLookup(items) {
  const byName = new Map(items.map((item) => [item.name, item]));
  return (name) => {
    const item = byName.get(name);
    if (!item) throw new Error(`Not in registry.json: ${name}`);
    return item;
  };
}

function componentGroups(meta, find) {
  return Object.entries(meta.componentItems).map(([category, names]) => [capitalize(category), names.map(find)]);
}

function blockGroups(meta, find) {
  const pieces = Object.entries(meta.pieceCategories);
  return Object.entries(meta.blockItems).map(([category, names]) => {
    const extra = pieces.filter(([, owner]) => owner === category).map(([name]) => name);
    return [blockTitles[category] ?? capitalize(category), [...new Set([...names, ...extra])].map(find)];
  });
}

const isLoaderLink = ([, link]) => link.endsWith("#loaders");

function loaderGroups(meta, find) {
  return [["By kind of product", Object.entries(meta.effectLinks).filter(isLoaderLink).map(([name]) => find(name))]];
}

function effectGroups(meta, find) {
  const links = Object.entries(meta.effectLinks).filter((entry) => !isLoaderLink(entry));
  return groupBy(links.map(([name, link]) => [effectTitles[link.split("#")[1]] ?? "Other", find(name)]));
}

function foundationGroups(meta, find, items) {
  const templates = items.filter((item) => item.name.startsWith("template-") && !(item.name in meta.toolingLinks));
  return [
    ["Base, theming, glass and hooks", Object.keys(meta.toolingLinks).map(find)],
    ["Full templates", templates],
  ];
}

function assertComplete(items, pages) {
  const listed = new Set(pages.flatMap(({ groups }) => groups.flatMap(([, entries]) => entries.map((item) => item.name))));
  const missing = items.filter((item) => !listed.has(item.name)).map((item) => item.name);
  if (missing.length > 0) throw new Error(`Not in any catalog page: ${missing.join(", ")}`);
}

const { items } = JSON.parse(await readFile(new URL("registry.json", rootDir), "utf8"));
const meta = await import(new URL("components/showcase/catalog-meta.ts", rootDir).href);
const find = createLookup(items);

const pages = [
  { file: "components.md", title: "Components", intro: "Single pieces. Installed in `components/ui`, imported from `@/components/ui/<name>`.", groups: componentGroups(meta, find) },
  { file: "blocks.md", title: "Blocks", intro: "Sections and whole features. Installed in `components/blocks`, imported from `@/components/blocks/<name>`. Names ending in `-demo-data` are sample data: replace them.", groups: blockGroups(meta, find) },
  { file: "effects.md", title: "Effects", intro: "Installed in `components/effects`, imported from `@/components/effects/<name>`. How many a screen gets depends on the expression level in `DESIGN.md`: see references/motion.md.", groups: effectGroups(meta, find) },
  { file: "loaders.md", title: "Loaders", intro: "Installed in `components/loaders`, imported from `@/components/loaders/<name>`. When to use one is explained in references/feedback.md.", groups: loaderGroups(meta, find) },
  { file: "foundations.md", title: "Foundations and templates", intro: "The base, theming and glass tools, hooks and complete templates.", groups: foundationGroups(meta, find, items) },
];

assertComplete(items, pages);
await mkdir(catalogDir, { recursive: true });
await Promise.all(pages.map(({ file, title, intro, groups }) => writeFile(new URL(file, catalogDir), page(title, intro, groups))));
console.log(`${items.length} pieces written to ${fileURLToPath(catalogDir)}`);
