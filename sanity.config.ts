"use client";

import { defineConfig } from "sanity";
import { defineDocuments, defineLocations, presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { codeInput } from "@sanity/code-input";
import { media } from "sanity-plugin-media";
import { dataset, projectId } from "./src/sanity/env";
import { blockContent, codeTabs } from "./src/sanity/schema/block-content";
import { post } from "./src/sanity/schema/post";

/** The editor served at /studio. */
export default defineConfig({
  basePath: "/studio",
  title: "Ashin Geo",
  projectId,
  dataset,
  schema: { types: [post, blockContent, codeTabs] },
  plugins: [
    structureTool(),
    // The "Presentation" tab: the real article page beside the editor, including unpublished changes.
    presentationTool({
      previewUrl: { initial: "/writing", previewMode: { enable: "/api/draft-mode/enable" } },
      resolve: {
        mainDocuments: defineDocuments([
          { route: "/writing/:slug", filter: `_type == "post" && slug.current == $slug` },
        ]),
        locations: {
          post: defineLocations({
            select: { title: "title", slug: "slug.current" },
            resolve: (doc) => ({
              locations: [
                ...(doc?.slug ? [{ title: doc.title || "Untitled", href: `/writing/${doc.slug}` }] : []),
                { title: "All articles", href: "/writing" },
              ],
            }),
          }),
        },
      },
    }),
    codeInput(),
    media(),
  ],
});
