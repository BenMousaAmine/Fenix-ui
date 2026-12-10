import { readFile } from "node:fs/promises";
import path from "node:path";
import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

export type CodeToken = { content: string; color?: string };
export type CodeLines = ReadonlyArray<ReadonlyArray<CodeToken>>;

const theme = "github-dark-default";

const installedPaths: ReadonlyArray<readonly [string, string]> = [
  ["@/registry/fenix-ui/ui/", "@/components/ui/"],
  ["@/registry/fenix-ui/lib/", "@/lib/"],
];

let highlighter: Promise<HighlighterCore> | null = null;

function loadHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [import("@shikijs/themes/github-dark-default")],
    langs: [import("@shikijs/langs/tsx")],
    engine: createJavaScriptRegexEngine(),
  });
  return highlighter;
}

export async function highlight(code: string): Promise<CodeLines> {
  "use cache";
  const shiki = await loadHighlighter();
  return shiki.codeToTokensBase(code, { lang: "tsx", theme }).map((line) => line.map((token) => ({ content: token.content, color: token.color })));
}

export function toInstalled(code: string): string {
  return installedPaths.reduce((current, [from, to]) => current.replaceAll(from, to), code).trim();
}

export async function exampleSource(file: string): Promise<string> {
  "use cache";
  return toInstalled(await readFile(path.join(process.cwd(), "components/docs/examples", `${file}.tsx`), "utf8"));
}
