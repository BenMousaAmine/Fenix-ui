import { buildSearchIndex } from "@/components/showcase/search-index";

export function GET() {
  return Response.json(buildSearchIndex());
}
