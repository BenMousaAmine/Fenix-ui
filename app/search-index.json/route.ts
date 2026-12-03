import { buildSearchIndex } from "@/components/showcase/search-index";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex());
}
