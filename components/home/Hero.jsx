'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero-gradient-alt py-20 px-4">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fadeIn">
          Master AI, ML, and Data Science
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90 animate-fadeIn">
          Your comprehensive resource for learning Data Science, Machine Learning, 
          Deep Learning, Generative AI, MLOps, and Python programming.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeIn">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center space-x-2 px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            <span>Explore Articles</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/newsletter"
            className="inline-flex items-center justify-center space-x-2 px-8 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/20 transition-colors border-2 border-white/30"
          >
            <span>Subscribe</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
