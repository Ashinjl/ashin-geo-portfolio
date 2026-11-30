import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { draftMode } from "next/headers";
import { ArrowLeft, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { formatDate, getPosts, imageUrl, type PostSummary } from "@/sanity/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Practical articles by Ashin Geo on building better websites and online shops.",
  alternates: { canonical: "/writing" },
};

/** Rebuild at most once a minute, so new articles appear without a deployment. */
export const revalidate = 60;

export default async function WritingPage() {
  const posts = await getPosts({ preview: (await draftMode()).isEnabled });
  return posts.length > 0 ? <ArticleList posts={posts} /> : <ComingSoon />;
}

function ArticleList({ posts }: { posts: PostSummary[] }) {
  return (
    <section className="wrap min-h-dvh pb-24 pt-32">
      <p className="font-script text-3xl text-muted">From my desk.</p>
      <h1 className="mt-1 font-display text-4xl font-extrabold leading-[1.08] text-balance sm:text-5xl lg:text-6xl">Writing</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
        Practical advice on websites and online shops.
      </p>
      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <li key={post.slug}>
            <article className="paper relative flex h-full flex-col overflow-hidden rounded-lg transition-[translate] duration-300 hover:-translate-y-1 motion-reduce:transition-none">
              {post.coverImage?.asset && (
                <div className="relative aspect-video bg-surface-2">
                  {/* Empty alt: the title right below already names the link. */}
                  <Image src={imageUrl(post.coverImage).width(1200).height(675).url()} alt="" fill sizes="(min-width: 768px) 34rem, 100vw" className="object-cover" />
                </div>
              )}
              <div className="p-6">
                <time dateTime={post.publishedAt} className="text-sm text-muted">
                  {formatDate(post.publishedAt)}
                </time>
                <h2 className="mt-2 font-display text-2xl font-extrabold leading-snug text-balance">
                  {/* The stretched pseudo-element makes the whole card clickable. */}
                  <Link href={`/writing/${post.slug}`} className="after:absolute after:inset-0">
                    {post.title}
                  </Link>
                </h2>
                {post.excerpt && <p className="mt-3 text-muted text-pretty">{post.excerpt}</p>}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ComingSoon() {
  return (
    <section className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-5 pb-20 pt-32 sm:px-8">
      <Reveal>
        <div className="grid size-14 place-items-center rounded-2xl bg-accent-soft text-foreground">
          <PenLine className="size-7" aria-hidden />
        </div>
        <p className="font-script mt-8 text-3xl text-muted">Coming soon.</p>
        <h1 className="mt-1 font-display text-5xl font-extrabold leading-[1.02] text-balance sm:text-7xl">
          Articles are on the way.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
          This is where I&apos;ll share practical advice on websites and online shops. Nothing is published yet, but
          you&apos;re welcome to ask me a question directly.
        </p>
      </Reveal>
      <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
        <Button asChild variant="outline">
          <Link href="/">
            <ArrowLeft /> Back home
          </Link>
        </Button>
        <Button asChild variant="accent">
          <Link href="/#contact">Say hello</Link>
        </Button>
      </Reveal>
    </section>
  );
}
