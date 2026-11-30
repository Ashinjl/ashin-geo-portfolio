import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/site";
import { getPosts } from "@/sanity/posts";

/** Rebuild at most once a minute, so new articles are listed without a deployment. */
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/writing`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    ...projects.filter((p) => p.caseStudy).map((p) => ({ url: `${site.url}/work/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${site.url}/writing/${p.slug}`, lastModified: p.updatedAt, priority: 0.6 })),
  ];
}
