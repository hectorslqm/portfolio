import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, getPosts } from '@/lib/posts';

type Props = { params: Promise<{ slug: string }> };

// Every post is prerendered; any other slug is a 404
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(({ slug }) => ({ slug }));
}

async function getPost(params: Props['params']) {
  const { slug } = await params;
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, summary, date, tags } = await getPost(params);
  return {
    title: `${title} | Hector S. Lazcano`,
    description: summary,
    openGraph: { type: 'article', title, description: summary, publishedTime: date, tags },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost(params);
  const { default: Content } = await import(`@/content/blog/${post.slug}.mdx`);

  return (
    <article className="mx-auto max-w-3xl px-4 md:px-6 pt-8 pb-16">
      <Link href="/blog" className="text-sm text-slate-400 hover:text-yellow-400">
        ← All posts
      </Link>
      <header className="mt-6 mb-10 border-b border-slate-700 pb-8">
        <h1 className="leading-tight">{post.title}</h1>
        <p className="mt-4 text-sm text-slate-400">
          By Hector S. Lazcano · <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.draft && <span className="ml-3 text-yellow-400">Draft</span>}
        </p>
      </header>
      {/* prose-p overrides the base `p` size set in globals.css */}
      <div className="prose prose-lg prose-invert max-w-none font-sans wrap-break-word prose-headings:font-jetbrains-mono prose-p:text-lg prose-p:leading-relaxed prose-a:text-yellow-400">
        <Content />
      </div>
    </article>
  );
}
