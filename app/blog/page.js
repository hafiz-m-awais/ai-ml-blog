import BlogGrid from '@/components/blog/BlogGrid';
import { getAllPosts } from '@/lib/posts';

export const metadata = {
  title: 'Blog - AI/ML Blog',
  description: 'Browse all articles on Data Science, Machine Learning, Deep Learning, and AI',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          All Articles
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Explore {posts.length} articles on AI, ML, and Data Science
        </p>
      </div>
      <BlogGrid posts={posts} columns={3} />
    </div>
  );
}
