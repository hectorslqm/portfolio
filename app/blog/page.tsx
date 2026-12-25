import type { Metadata } from 'next';
import Link from 'next/link';
import { formatDate, getPosts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Blog | Hector S. Lazcano',
  description: 'Articles and opinions by Hector S. Lazcano on software, AI and technology.',
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-3xl px-4 md:px-6 pt-8 pb-16">
      <header className="mb-10 text-center">
        <h1>Blog</h1>
        <p className="mt-1 text-slate-400">Articles and opinions</p>
      </header>
      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group block rounded-lg border border-slate-700 p-6 transition-colors duration-300 hover:border-yellow-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            >
              <p className="text-sm text-slate-400">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.draft && <span className="ml-3 text-yellow-400">Draft</span>}
              </p>
              <h2 className="mt-2 text-2xl group-hover:text-yellow-400 transition-colors duration-300">
                {post.title}
              </h2>
              <p className="mt-3 text-slate-300">{post.summary}</p>
              <p className="mt-4 text-sm text-slate-400">{post.tags.join(' · ')}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
