import { CodeBlockIcon } from "@sanity/icons/CodeBlock";
import { ImageIcon } from "@sanity/icons/Image";
import { defineArrayMember, defineField, defineType } from "sanity";
import { createElement, type ReactNode } from "react";

/** Shared by single code blocks and tabs. "Filename or label" appears above the code, or on its tab. */
export const codeOptions = {
  language: "css",
  withFilename: true,
  languageAlternatives: [
    { title: "HTML", value: "html" },
    { title: "CSS", value: "css" },
    { title: "SCSS", value: "scss" },
    { title: "JavaScript", value: "javascript" },
    { title: "TypeScript", value: "typescript" },
    { title: "JSX", value: "jsx" },
    { title: "TSX", value: "tsx" },
    { title: "Liquid (Shopify)", value: "liquid", mode: "html" },
    { title: "PHP", value: "php" },
    { title: "JSON", value: "json" },
    { title: "YAML", value: "yaml" },
    { title: "Terminal", value: "sh" },
    { title: "Plain text", value: "text" },
  ],
};

export const codeTabs = defineType({
  name: "codeTabs",
  title: "Tabbed code",
  type: "object",
  icon: CodeBlockIcon,
  fields: [
    defineField({
      name: "tabs",
      description: "One entry per tab, for example HTML, CSS and JavaScript.",
      type: "array",
      of: [defineArrayMember({ type: "code", options: codeOptions })],
      validation: (r) => r.required().min(2).warning("Use a single Code block if there is only one language."),
    }),
  ],
  preview: {
    select: { tabs: "tabs" },
    prepare: ({ tabs }: { tabs?: { filename?: string; language?: string }[] }) => ({
      title: "Tabbed code",
      subtitle: tabs?.map((t) => t.filename || t.language).join(" · "),
    }),
  },
});

/**
 * How a quote looks in the editor. Sanity 6.25.0's own quote style puts a <div> inside a <p>, which logs
 * hydration errors. It does not affect the website, which styles quotes in article-body.tsx.
 */
function EditorQuote({ children }: { children: ReactNode }) {
  return createElement(
    "blockquote",
    { style: { margin: 0, paddingLeft: 12, borderLeft: "3px solid var(--card-border-color)" } },
    children,
  );
}

export const blockContent = defineType({
  name: "blockContent",
  title: "Article body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      // No H1: the article title is the page's only H1.
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading", value: "h2" },
        { title: "Subheading", value: "h3" },
        { title: "Quote", value: "blockquote", component: EditorQuote },
      ],
      lists: [
        { title: "Bullets", value: "bullet" },
        { title: "Numbers", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
          { title: "Code", value: "code" },
        ],
        annotations: [
          defineArrayMember({
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "Address",
                type: "url",
                validation: (r) => r.required().uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      icon: ImageIcon,
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alt text", type: "string", validation: (r) => r.required() }),
        defineField({ name: "caption", type: "string" }),
        defineField({
          name: "size",
          type: "string",
          initialValue: "normal",
          options: {
            layout: "radio",
            direction: "horizontal",
            list: [
              { title: "Small", value: "small" },
              { title: "Normal", value: "normal" },
              { title: "Wide", value: "wide" },
              { title: "Full width", value: "full" },
            ],
          },
        }),
        defineField({
          name: "alignment",
          description: "For small images. Left and right let text flow beside the picture on larger screens.",
          type: "string",
          initialValue: "center",
          hidden: ({ parent }) => parent?.size !== "small",
          options: {
            layout: "radio",
            direction: "horizontal",
            list: [
              { title: "Left", value: "left" },
              { title: "Centre", value: "center" },
              { title: "Right", value: "right" },
            ],
          },
        }),
      ],
      preview: {
        select: { media: "asset", caption: "caption", alt: "alt", size: "size", alignment: "alignment" },
        prepare: ({ media, caption, alt, size, alignment }) => ({
          media,
          title: caption || alt || "Image",
          subtitle: size === "small" ? `small, ${alignment || "center"}` : size || "normal",
        }),
      },
    }),
    // Stored as "codeBlock", so code written before the code editor was added still opens.
    defineArrayMember({ type: "code", name: "codeBlock", title: "Code", options: codeOptions }),
    defineArrayMember({ type: "codeTabs" }),
  ],
});
