import type { MetadataRoute } from "next";
import { site } from "@/components/showcase/site-links";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site}/sitemap.xml` };
}
