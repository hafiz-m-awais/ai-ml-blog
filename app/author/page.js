import Image from 'next/image';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import BlogGrid from '@/components/blog/BlogGrid';
import { getAllPosts } from '@/lib/posts';

export const metadata = {
  title: 'Author - AI/ML Blog',
  description: 'Meet the AI/ML Blog team',
};

export default function AuthorPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Author Info */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-full hero-gradient-alt flex items-center justify-center">
                <span className="text-5xl text-white font-bold">AI</span>
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                AI/ML Blog Team
              </h1>
              <p className="text-lg text-primary-600 dark:text-primary-400 mb-4">
                AI & Machine Learning Educators
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                We're passionate about making AI and Machine Learning education accessible to everyone. 
                Our team of experienced practitioners and educators creates high-quality tutorials, 
                guides, and insights on Data Science, ML, Deep Learning, Generative AI, MLOps, and Python.
              </p>
              
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {['Data Science', 'Machine Learning', 'Deep Learning', 'Generative AI', 'MLOps', 'Python'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" 
                   className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
                  <Github className="h-6 w-6" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                   className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
                  <Linkedin className="h-6 w-6" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                   className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
                  <Twitter className="h-6 w-6" />
                </a>
                <a href="mailto:contact@aimlblog.com"
                   className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
                  <Mail className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All Posts */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          All Articles ({posts.length})
        </h2>
        <BlogGrid posts={posts} columns={3} />
      </div>
    </div>
  );
}
