import { loader } from "fumadocs-core/source";
import { pageSchema } from "fumadocs-core/source/schema";
import { applyMdxPreset } from "fumadocs-mdx/config";
import { defineCollections } from "fumadocs-mdx/macro";
import { z } from "zod";

const posts = defineCollections({
  type: "doc",
  dir: "content/blog",
  // Posts live directly in content/blog, because the route is /blog/<slug>.
  files: ["*.mdx"],
  schema: pageSchema.extend({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
  mdxOptions: applyMdxPreset({
    rehypeCodeOptions: {
      themes: {
        light: "github-light",
        // Comments in the default "github-dark" are too faint for WCAG AA.
        dark: "github-dark-default",
      },
    },
  }),
});

const blog = loader(posts.toFumadocsSource(), { baseUrl: "/blog" });

export type Post = ReturnType<typeof blog.getPages>[number];

const showDrafts = process.env.NODE_ENV === "development";

/**
 * The posts to show, newest first. Drafts are only included in `pnpm dev`.
 * Everything that lists or links posts must go through this function.
 */
export function getPosts(): Post[] {
  return blog
    .getPages()
    .filter((post) => showDrafts || !post.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slugs[0] === slug);
}

/** Path of a post, with the trailing slash the static export serves it at. */
export function getPostPath(post: Post): string {
  return `${post.url}/`;
}

const WORDS_PER_MINUTE = 200;

export async function getReadingMinutes(post: Post): Promise<number> {
  const text = await post.data.getText("processed");
  const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

// Frontmatter dates have no time, so they are parsed as midnight UTC.
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(date: Date): string {
  return dateFormat.format(date);
}
