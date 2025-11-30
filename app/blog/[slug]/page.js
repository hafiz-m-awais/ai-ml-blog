import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';
import { Calendar, Clock, User } from 'lucide-react';
import { getPostBySlug, getAllPosts, getRelatedPosts } from '@/lib/posts';
import { formatDate } from '@/lib/utils';
import MDXComponents from '@/components/mdx/MDXComponents';
import TagList from '@/components/blog/TagList';
import TableOfContents from '@/components/blog/TableOfContents';
import BlogCard from '@/components/blog/BlogCard';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  return {
    title: `${post.frontmatter.title} - AI/ML Blog`,
    description: post.frontmatter.description,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      images: [post.frontmatter.heroImage],
    },
  };
}

export default function BlogPost({ params }) {
  const post = getPostBySlug(params.slug);
  const relatedPosts = getRelatedPosts(params.slug);
  const { frontmatter, content } = post;

  return (
    <article className="py-12">
      {/* Hero Image */}
      <div className="relative w-full h-[400px] md:h-[500px] mb-8">
        <Image
          src={frontmatter.heroImage}
          alt={frontmatter.heroAlt}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block px-3 py-1 bg-primary-600 text-white text-sm font-semibold rounded-full mb-4 capitalize">
              {frontmatter.category?.replace('-', ' ')}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {frontmatter.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400 mb-8 pb-8 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>{frontmatter.author || 'AI/ML Blog Team'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(frontmatter.date)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>{frontmatter.readingTime}</span>
              </div>
            </div>

            {/* Tags */}
            {frontmatter.tags && (
              <div className="mb-8">
                <TagList tags={frontmatter.tags} />
              </div>
            )}

            {/* Article Content */}
            <div className="prose prose-lg dark:prose-dark max-w-none">
              <MDXRemote source={content} components={MDXComponents} />
            </div>

            {/* Caption for Hero Image */}
            {frontmatter.heroCaption && (
              <p className="image-caption mt-4">{frontmatter.heroCaption}</p>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <TableOfContents content={content} />
          </aside>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-16 border-t border-gray-200 dark:border-gray-800">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
