import { readFile } from "node:fs/promises";
import path from "node:path";
import { highlight, toInstalled } from "@/components/showcase/example-source";
import registry from "@/registry.json";

const prefix = "registry/fenix-ui/blocks/";

const blocks = registry.items.filter((item) => !item.name.startsWith("template-") && item.files.every((file) => file.path.startsWith(prefix)));

export function generateStaticParams() {
  return blocks.map((item) => ({ name: item.name }));
}

async function loadFiles(paths: ReadonlyArray<string>) {
  "use cache";
  return Promise.all(
    paths.map(async (filePath) => {
      const relative = filePath.slice(prefix.length);
      const code = toInstalled(await readFile(path.join(process.cwd(), "registry/fenix-ui/blocks", relative), "utf8"));
      return { path: `blocks/${relative}`, code, lines: await highlight(code) };
    }),
  );
}

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const item = blocks.find((entry) => entry.name === name);
  if (!item) return new Response("Not found", { status: 404 });
  return Response.json({ files: await loadFiles(item.files.map((file) => file.path)) });
}
