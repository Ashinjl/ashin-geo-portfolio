import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { CodeBlock, type Snippet } from "@/components/code-block";
import { imageUrl, type Post, type SanityImage } from "@/sanity/posts";

const link = "font-medium underline decoration-lamp decoration-2 underline-offset-4 break-words";

/** Where each image size sits relative to the text column, and how much screen width it asks for. */
const layouts = {
  normal: { figure: "clear-both my-10", sizes: "(min-width: 768px) 44rem, 100vw", width: 1600 },
  wide: { figure: "clear-both relative left-1/2 my-10 w-[min(64rem,100vw-2rem)] -translate-x-1/2", sizes: "(min-width: 1056px) 64rem, 100vw", width: 2000 },
  full: { figure: "clear-both relative left-1/2 my-10 w-screen -translate-x-1/2", sizes: "100vw", width: 2400 },
  left: { figure: "my-6 sm:float-left sm:mr-6 sm:mt-6 sm:w-[45%]", sizes: "(min-width: 640px) 20rem, 100vw", width: 900 },
  center: { figure: "clear-both mx-auto my-8 sm:w-1/2", sizes: "(min-width: 640px) 22rem, 100vw", width: 900 },
  right: { figure: "my-6 sm:float-right sm:ml-6 sm:mt-6 sm:w-[45%]", sizes: "(min-width: 640px) 20rem, 100vw", width: 900 },
};

function BodyImage({ value }: { value: SanityImage }) {
  if (!value.asset || !value.dimensions) return null;
  const { width, height } = value.dimensions;
  const { top = 0, bottom = 0, left = 0, right = 0 } = value.crop ?? {};
  const layout = value.size === "small" ? layouts[value.alignment ?? "center"] : layouts[value.size ?? "normal"];
  return (
    <figure className={layout.figure}>
      <Image
        src={imageUrl(value).width(layout.width).fit("max").url()}
        alt={value.alt ?? ""}
        width={Math.round(width * (1 - left - right))}
        height={Math.round(height * (1 - top - bottom))}
        sizes={layout.sizes}
        className={value.size === "full" ? "h-auto w-full" : "h-auto w-full rounded-md"}
      />
      {value.caption && <figcaption className="mt-3 px-4 text-center text-sm text-muted">{value.caption}</figcaption>}
    </figure>
  );
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mt-5">{children}</p>,
    h2: ({ children }) => <h2 className="clear-both mt-12 font-display text-2xl font-extrabold leading-snug sm:text-3xl">{children}</h2>,
    h3: ({ children }) => <h3 className="clear-both mt-8 font-display text-xl font-extrabold leading-snug">{children}</h3>,
    blockquote: ({ children }) => <blockquote className="clear-both mt-8 border-l-4 border-lamp pl-5 text-muted italic">{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-6">{children}</ul>,
    number: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-6">{children}</ol>,
  },
  marks: {
    code: ({ children }) => <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.875em] break-words">{children}</code>,
    link: ({ children, value }) => {
      const href: string = value?.href ?? "";
      // Only site paths, page anchors and ordinary web, mail and phone links.
      if (/^(\/(?!\/)|#)/.test(href)) return <Link href={href} className={link}>{children}</Link>;
      if (/^(mailto|tel):/i.test(href)) return <a href={href} className={link}>{children}</a>;
      if (!/^https?:\/\//i.test(href)) return <>{children}</>;
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
          {children}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    },
  },
  types: {
    image: BodyImage,
    codeBlock: ({ value }: { value: Snippet }) => <CodeBlock snippets={[value]} />,
    codeTabs: ({ value }: { value: { tabs?: Snippet[] } }) => <CodeBlock snippets={value.tabs ?? []} />,
  },
};

export function ArticleBody({ value }: { value: NonNullable<Post["body"]> }) {
  return <PortableText value={value} components={components} />;
}
