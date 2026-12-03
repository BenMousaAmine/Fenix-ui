import { readFile } from "node:fs/promises";
import path from "node:path";
import { highlight, toInstalled } from "@/components/showcase/example-source";
import registry from "@/registry.json";

const prefix = "registry/fenix-ui/blocks/";

const blocks = registry.items.filter((item) => !item.name.startsWith("template-") && item.files.every((file) => file.path.startsWith(prefix)));

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return blocks.map((item) => ({ name: item.name }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const item = blocks.find((entry) => entry.name === name);
  if (!item) return new Response("Not found", { status: 404 });
  const files = await Promise.all(
    item.files.map(async (file) => {
      const relative = file.path.slice(prefix.length);
      const code = toInstalled(await readFile(path.join(process.cwd(), "registry/fenix-ui/blocks", relative), "utf8"));
      return { path: `blocks/${relative}`, code, lines: await highlight(code) };
    }),
  );
  return Response.json({ files });
}
