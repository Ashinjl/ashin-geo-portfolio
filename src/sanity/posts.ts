import { createClient, defineQuery, type PortableTextBlock } from "next-sanity";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { apiVersion, dataset, projectId } from "./env";

/** Visitors get published articles only. */
export const client = createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" });

const builder = createImageUrlBuilder({ projectId, dataset });
export const imageUrl = (source: SanityImageSource) => builder.image(source).auto("format");

/** Pages re-check Sanity at most this often (seconds). Route files repeat this number as a literal. */
const options = { next: { revalidate: 60 } };

export type SanityImage = {
  asset?: { _ref: string };
  alt?: string;
  caption?: string;
  crop?: { top: number; bottom: number; left: number; right: number };
  dimensions?: { width: number; height: number };
  size?: "small" | "normal" | "wide" | "full";
  alignment?: "left" | "center" | "right";
};

export type PostSummary = {
  slug: string;
  title: string;
  excerpt?: string;
  publishedAt: string;
  updatedAt: string;
  tags?: string[];
  coverImage?: SanityImage;
};

export type Post = PostSummary & {
  seoTitle?: string;
  seoDescription?: string;
  body?: (PortableTextBlock | (SanityImage & { _type: string; _key: string }))[];
};

const live = `_type == "post" && defined(slug.current) && publishedAt <= now()`;
/** The preview also shows drafts, and articles dated in the future. */
const any = `_type == "post" && defined(slug.current)`;
const summary = `"slug": slug.current, title, excerpt, publishedAt, "updatedAt": _updatedAt, tags, coverImage`;
const full = `${summary}, seoTitle, seoDescription,
  body[] { ..., _type == "image" => { "dimensions": asset->metadata.dimensions } }`;

const postsQuery = defineQuery(`*[${live}] | order(publishedAt desc) { ${summary} }`);
const postQuery = defineQuery(`*[${live} && slug.current == $slug][0] { ${full} }`);
const draftsQuery = defineQuery(`*[${any}] | order(publishedAt desc) { ${summary} }`);
const draftQuery = defineQuery(`*[${any} && slug.current == $slug][0] { ${full} }`);

/**
 * Reads unpublished changes for the preview. The token is server-only (no NEXT_PUBLIC_ prefix),
 * and this client is used only when draft mode is on.
 */
function previewClient() {
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token) throw new Error("SANITY_API_READ_TOKEN is not set, so drafts cannot be previewed.");
  return client.withConfig({ token, perspective: "drafts" });
}

export const getPosts = ({ preview = false } = {}) =>
  preview
    ? previewClient().fetch<PostSummary[]>(draftsQuery, {}, { cache: "no-store" })
    : client.fetch<PostSummary[]>(postsQuery, {}, options);

export const getPost = (slug: string, { preview = false } = {}) =>
  preview
    ? previewClient().fetch<Post | null>(draftQuery, { slug }, { cache: "no-store" })
    : client.fetch<Post | null>(postQuery, { slug }, options);

/** Drafts may not have a date yet. */
export const formatDate = (date?: string) =>
  date
    ? new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(new Date(date))
    : "Not dated yet";
