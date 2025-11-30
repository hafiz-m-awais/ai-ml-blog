'use client';

import Link from 'next/link';
import { Tag as TagIcon } from 'lucide-react';

export default function TagList({ tags }) {
  if (!tags || tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Link
          key={tag}
          href={`/tag/${tag}`}
          className="inline-flex items-center space-x-1 px-3 py-1 bg-gray-100 dark:bg-gray-800 hover:bg-primary-100 dark:hover:bg-primary-900 text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-primary-300 text-sm rounded-full transition-colors"
        >
          <TagIcon className="h-3 w-3" />
          <span>{tag}</span>
        </Link>
      ))}
    </div>
  );
}
