import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { defineArrayMember, defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Article",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "content", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Web address",
      description: "Click Generate. Avoid changing it after publishing, or old links will break.",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Summary",
      description: "One or two sentences, shown in the article list and in search results.",
      type: "text",
      rows: 3,
      group: "content",
      validation: (r) => [r.required(), r.max(200).warning("Search results cut off long summaries.")],
    }),
    defineField({
      name: "publishedAt",
      title: "Publish date",
      description: "A future date keeps the article hidden until then.",
      type: "datetime",
      group: "content",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          description: "Describe the picture for people who cannot see it.",
          type: "string",
          validation: (r) =>
            r.custom((alt, context) => ((context.parent as { asset?: unknown })?.asset && !alt ? "Add alt text" : true)),
        }),
      ],
    }),
    defineField({ name: "tags", type: "array", group: "content", of: [defineArrayMember({ type: "string" })], options: { layout: "tags" } }),
    defineField({ name: "body", title: "Article", type: "blockContent", group: "content", validation: (r) => r.required() }),
    defineField({
      name: "seoTitle",
      title: "SEO title",
      description: "Optional. Used instead of the title in search results and the browser tab.",
      type: "string",
      group: "seo",
      validation: (r) => r.max(60).warning("Search results cut off long titles."),
    }),
    defineField({
      name: "seoDescription",
      title: "SEO description",
      description: "Optional. Used instead of the summary in search results.",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (r) => r.max(160).warning("Search results cut off long descriptions."),
    }),
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "excerpt", media: "coverImage" } },
});
