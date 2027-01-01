import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mdxComponents } from "@/components/mdx-components";
import {
  formatDate,
  getPost,
  getPostPath,
  getPosts,
  getReadingMinutes,
} from "@/lib/blog";
import { AUTHOR, RSS_PATH, SITE_NAME } from "@/lib/site";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

const MIN_HEADINGS_FOR_TOC = 3;

// A static export fails when a dynamic route has no pages, so build one that
// is a 404 until the first post is published.
const NO_POSTS_SLUG = "no-posts";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  const posts = getPosts();
  if (posts.length === 0) return [{ slug: NO_POSTS_SLUG }];
  return posts.map((post) => ({ slug: post.slugs[0] }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const { title, description, date } = post.data;
  const path = getPostPath(post);

  return {
    title: `${title} | ${AUTHOR}`,
    description,
    alternates: {
      canonical: path,
      types: { "application/rss+xml": RSS_PATH },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "article",
      publishedTime: date.toISOString(),
      authors: [AUTHOR],
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const { body: Body, toc } = await post.data.load();
  const minutes = await getReadingMinutes(post);
  const topDepth = Math.min(...toc.map((item) => item.depth));

  return (
    <div className="mx-auto max-w-[33rem] xl:grid xl:max-w-6xl xl:grid-cols-[minmax(0,1fr)_33rem_minmax(0,1fr)] xl:gap-x-12">
      <header className="xl:col-start-2">
        <Link
          href="/blog/"
          className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          All posts
        </Link>
        <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-foreground text-balance break-words sm:text-4xl">
          {post.data.title}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          <time dateTime={post.data.date.toISOString().slice(0, 10)}>
            {formatDate(post.data.date)}
          </time>
          {` · ${minutes} min read`}
          {post.data.draft && " · Draft"}
        </p>
      </header>

      {toc.length >= MIN_HEADINGS_FOR_TOC && (
        <nav
          aria-labelledby="toc-title"
          className="mt-10 text-sm xl:col-start-3 xl:row-start-2 xl:sticky xl:top-28 xl:max-h-[calc(100vh-9rem)] xl:self-start xl:overflow-y-auto xl:p-1"
        >
          <h2 id="toc-title" className="font-semibold text-foreground">
            On this page
          </h2>
          <ol className="mt-3 space-y-2">
            {toc.map((item) => (
              <li
                key={item.url}
                style={{ paddingLeft: `${item.depth - topDepth}rem` }}
              >
                <a
                  href={item.url}
                  className="text-muted-foreground underline-offset-4 break-words hover:text-foreground hover:underline"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <article className="post-body mt-10 min-w-0 xl:col-start-2 xl:row-start-2">
        <Body components={mdxComponents} />
      </article>
    </div>
  );
}
