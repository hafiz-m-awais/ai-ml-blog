'use client';

import Link from 'next/link';
import { CATEGORIES } from '@/lib/utils';

export default function CategoryCard({ categoryKey }) {
  const category = CATEGORIES[categoryKey];

  if (!category) return null;

  return (
    <Link
      href={`/category/${categoryKey}`}
      className="card-hover block p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md"
    >
      <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mb-4`}>
        <span className="text-2xl text-white font-bold">
          {category.name.charAt(0)}
        </span>
      </div>
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
        {category.name}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        {category.description}
      </p>
    </Link>
  );
}
