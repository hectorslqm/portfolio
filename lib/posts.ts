import { readdir } from 'node:fs/promises';
import path from 'node:path';

export type PostMetadata = {
  title: string;
  /** Publication date as YYYY-MM-DD */
  date: string;
  summary: string;
  tags: string[];
  /** Drafts are only visible in development */
  draft?: boolean;
};

export type Post = PostMetadata & { slug: string };

const POSTS_DIR = path.join(process.cwd(), 'content/blog');

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const files = await readdir(POSTS_DIR);
  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith('.mdx'))
      .map(async (file) => {
        const slug = file.replace(/\.mdx$/, '');
        const { metadata }: { metadata: PostMetadata } = await import(`@/content/blog/${slug}.mdx`);
        return { ...metadata, slug };
      }),
  );

  return posts
    .filter((post) => !post.draft || process.env.NODE_ENV === 'development')
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string) {
  // UTC keeps the day from shifting in timezones behind it
  return new Date(date).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
}
