import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/disclaimer/"].map((path) => ({ url: `https://nexus2027.ephemrix.com${path}` }));
}
