'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function BlogCard({ post }) {
  const { slug, frontmatter } = post;
  const { title, description, date, readingTime, category, heroImage, heroAlt } = frontmatter;

  return (
    <article className="card-hover bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
      {/* Hero Image */}
      <Link href={`/blog/${slug}`} className="block relative h-48 overflow-hidden">
        <Image
          src={heroImage || '/images/heroes/default.jpg'}
          alt={heroAlt || title}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full capitalize">
            {category?.replace('-', ' ')}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-6">
        <Link href={`/blog/${slug}`}>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors line-clamp-2">
            {title}
          </h3>
        </Link>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {description}
        </p>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500 mb-4">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(date)}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{readingTime}</span>
            </span>
          </div>
        </div>

        {/* Read More */}
        <Link
          href={`/blog/${slug}`}
          className="inline-flex items-center space-x-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors group"
        >
          <span>Read More</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
