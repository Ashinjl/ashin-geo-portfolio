import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ArticleBody } from "@/components/article-body";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { formatDate, getPost, getPosts, imageUrl } from "@/sanity/posts";

type Params = { slug: string };

/** Rebuild at most once a minute, so edits appear without a deployment. */
export const revalidate = 60;

/** Articles published after a deployment are generated on their first visit. */
export async function generateStaticParams(): Promise<Params[]> {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug, { preview: (await draftMode()).isEnabled });
  if (!post) return {};
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const image = post.coverImage?.asset
    ? { url: imageUrl(post.coverImage).width(1200).height(630).url(), width: 1200, height: 630, alt: post.coverImage.alt }
    : { url: "/images/desk-scene.jpg", width: 1280, height: 960, alt: "A cosy desk with a monitor, plants and a hanging lamp" };
  return {
    title,
    description,
    alternates: { canonical: `/writing/${slug}` },
    openGraph: {
      type: "article",
      siteName: site.name,
      url: `/writing/${slug}`,
      title,
      description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [site.name],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await getPost(slug, { preview: (await draftMode()).isEnabled });
  if (!post) notFound();

  const cover = post.coverImage?.asset ? imageUrl(post.coverImage).width(1600).height(900).url() : null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: `${site.url}/writing/${slug}`,
    image: cover ?? undefined,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
      {/* "<" is escaped so text from the editor cannot close the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href="/writing" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden /> All articles
      </Link>
      <p className="mt-8 text-sm text-muted">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> · {site.name}
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.1] text-balance sm:text-5xl">{post.title}</h1>
      {post.excerpt && <p className="mt-5 text-xl text-muted text-pretty">{post.excerpt}</p>}
      {post.tags && post.tags.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
              {tag}
            </li>
          ))}
        </ul>
      )}
      {cover && (
        <div className="relative mt-10 aspect-video overflow-hidden rounded-md bg-surface-2">
          <Image src={cover} alt={post.coverImage?.alt ?? ""} fill priority sizes="(min-width: 768px) 44rem, 100vw" className="object-cover" />
        </div>
      )}
      {/* flow-root keeps floated images inside the article text. */}
      <div className="mt-10 flow-root text-lg leading-relaxed text-pretty">{post.body && <ArticleBody value={post.body} />}</div>
      <aside className="mt-16 rounded-md border border-line bg-paper p-6">
        <p className="font-display text-xl font-extrabold">Have a question about your website?</p>
        <p className="mt-2 text-muted">Tell me about your shop or project and I&apos;ll write back.</p>
        <Button asChild className="mt-5" variant="accent">
          <Link href="/#contact">{site.action}</Link>
        </Button>
      </aside>
    </article>
  );
}
