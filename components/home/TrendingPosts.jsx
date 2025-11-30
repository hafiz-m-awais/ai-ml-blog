import BlogGrid from '../blog/BlogGrid';

export default function TrendingPosts({ posts }) {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Trending Articles
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Discover our most popular and recent posts
          </p>
        </div>
        <BlogGrid posts={posts} columns={3} />
      </div>
    </section>
  );
}
