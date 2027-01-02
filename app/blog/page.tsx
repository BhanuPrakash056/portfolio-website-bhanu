import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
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
    <>
      <h1 className="blog-index-title">Blog</h1>
      {posts.length === 0 ? (
        <div className="blog-empty">
          <p>There are no posts here yet. My story is a good place to start.</p>
          <Button asChild size="lg">
            <Link href="/">Read my story</Link>
          </Button>
        </div>
      ) : (
        <ul className="blog-list">
          {posts.map((post) => (
            <li key={post.url}>
              <p>
                <time dateTime={post.data.date.toISOString().slice(0, 10)}>
                  {formatDate(post.data.date)}
                </time>
                {post.data.draft && " · Draft"}
              </p>
              <div>
                <h2>
                  <Link href={getPostPath(post)}>{post.data.title}</Link>
                </h2>
                <p>{post.data.description}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
