import Hero from '@/components/home/Hero';
import TrendingPosts from '@/components/home/TrendingPosts';
import FeaturedCategories from '@/components/home/FeaturedCategories';
import NewsletterSignup from '@/components/NewsletterSignup';
import { getAllPosts } from '@/lib/posts';

export default function HomePage() {
  const allPosts = getAllPosts();
  const trendingPosts = allPosts.slice(0, 6);

  return (
    <>
      <Hero />
      <TrendingPosts posts={trendingPosts} />
      <FeaturedCategories />
      <NewsletterSignup />
    </>
  );
}
