import CategoryCard from '../blog/CategoryCard';

export default function FeaturedCategories() {
  const categories = [
    'data-science',
    'machine-learning',
    'deep-learning',
    'generative-ai',
    'mlops',
    'python',
  ];

  return (
    <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Explore by Category
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Choose your area of interest and start learning
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category} categoryKey={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
