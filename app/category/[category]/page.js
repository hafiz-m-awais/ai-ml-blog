import BlogGrid from '@/components/blog/BlogGrid';
import { getPostsByCategory, getAllCategories } from '@/lib/posts';
import { CATEGORIES } from '@/lib/utils';

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    category,
  }));
}

export async function generateMetadata({ params }) {
  const categoryInfo = CATEGORIES[params.category];
  return {
    title: `${categoryInfo?.name || params.category} - AI/ML Blog`,
    description: categoryInfo?.description || `Articles about ${params.category}`,
  };
}

export default function CategoryPage({ params }) {
  const posts = getPostsByCategory(params.category);
  const categoryInfo = CATEGORIES[params.category];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className={`inline-flex w-16 h-16 ${categoryInfo?.color || 'bg-primary-600'} rounded-xl items-center justify-center mb-4`}>
          <span className="text-3xl text-white font-bold">
            {categoryInfo?.name.charAt(0) || params.category.charAt(0).toUpperCase()}
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          {categoryInfo?.name || params.category}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {categoryInfo?.description || `Explore articles about ${params.category}`}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
          {posts.length} {posts.length === 1 ? 'article' : 'articles'}
        </p>
      </div>
      <BlogGrid posts={posts} columns={3} />
    </div>
  );
}
