import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPostPath, getPosts } from "@/lib/blog";
import { BLOG_DESCRIPTION, BLOG_TITLE, RSS_PATH, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: {
    canonical: "/blog/",
    types: { "application/rss+xml": RSS_PATH },
  },
  openGraph: {
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    url: "/blog/",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
  },
};

export default function BlogPage() {
  const posts = getPosts();

  return (
    <div className="mx-auto max-w-[33rem]">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Blog
      </h1>
      {posts.length === 0 ? (
        <p className="mt-6 text-muted-foreground">
          There are no posts here yet.
        </p>
      ) : (
        <ul className="mt-12 space-y-12">
          {posts.map((post) => (
            <li key={post.url}>
              <h2 className="text-xl font-semibold leading-snug text-foreground break-words">
                <Link
                  href={getPostPath(post)}
                  className="underline-offset-4 hover:text-primary hover:underline"
                >
                  {post.data.title}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                <time dateTime={post.data.date.toISOString().slice(0, 10)}>
                  {formatDate(post.data.date)}
                </time>
                {post.data.draft && " · Draft"}
              </p>
              <p className="mt-3 leading-relaxed text-foreground/80 break-words">
                {post.data.description}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
