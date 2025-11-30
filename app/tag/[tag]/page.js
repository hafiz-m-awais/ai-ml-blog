import BlogGrid from '@/components/blog/BlogGrid';
import { getPostsByTag, getAllTags } from '@/lib/posts';
import { Tag as TagIcon } from 'lucide-react';

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({
    tag,
  }));
}

export async function generateMetadata({ params }) {
  return {
    title: `${params.tag} - AI/ML Blog`,
    description: `Articles tagged with ${params.tag}`,
  };
}

export default function TagPage({ params }) {
  const posts = getPostsByTag(params.tag);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex w-16 h-16 bg-accent-600 rounded-xl items-center justify-center mb-4">
          <TagIcon className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          #{params.tag}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {posts.length} {posts.length === 1 ? 'article' : 'articles'} tagged with "{params.tag}"
        </p>
      </div>
      <BlogGrid posts={posts} columns={3} />
    </div>
  );
}
