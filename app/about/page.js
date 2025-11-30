import Image from 'next/image';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export const metadata = {
  title: 'About - AI/ML Blog',
  description: 'Learn about our mission to provide high-quality AI and ML education',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
        About AI/ML Blog
      </h1>

      <div className="prose prose-lg dark:prose-dark max-w-none">
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          We're passionate about making AI and Machine Learning education accessible to everyone.
        </p>

        <h2>Our Mission</h2>
        <p>
          Our mission is to provide high-quality, practical tutorials and insights on Data Science, 
          Machine Learning, Deep Learning, Generative AI, MLOps, and Python programming. We believe 
          that everyone should have access to the knowledge and tools needed to succeed in the rapidly 
          evolving field of artificial intelligence.
        </p>

        <h2>What We Offer</h2>
        <ul>
          <li><strong>In-depth Tutorials</strong>: Step-by-step guides on ML algorithms, frameworks, and best practices</li>
          <li><strong>Practical Examples</strong>: Real-world code examples and projects you can learn from</li>
          <li><strong>Latest Trends</strong>: Coverage of cutting-edge topics like LLMs, Generative AI, and MLOps</li>
          <li><strong>Beginner-Friendly</strong>: Content designed for both beginners and experienced practitioners</li>
        </ul>

        <h2>Topics We Cover</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Data Science</h3>
            <p className="text-sm">Data analysis, visualization, and statistical modeling</p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Machine Learning</h3>
            <p className="text-sm">Algorithms, model training, and evaluation techniques</p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Deep Learning</h3>
            <p className="text-sm">Neural networks, CNNs, RNNs, and Transformers</p>
          </div>
          <div className="p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Generative AI</h3>
            <p className="text-sm">LLMs, diffusion models, and AI-powered tools</p>
          </div>
          <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">MLOps</h3>
            <p className="text-sm">Model deployment, monitoring, and production workflows</p>
          </div>
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Python</h3>
            <p className="text-sm">Programming tips, libraries, and best practices</p>
          </div>
        </div>

        <h2>Get in Touch</h2>
        <p>
          Have questions or suggestions? We'd love to hear from you! Connect with us on social media 
          or send us a message through our contact page.
        </p>

        <div className="flex space-x-6 my-8">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" 
             className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
            <Github className="h-8 w-8" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
             className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
            <Linkedin className="h-8 w-8" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
             className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
            <Twitter className="h-8 w-8" />
          </a>
          <a href="mailto:contact@aimlblog.com"
             className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
            <Mail className="h-8 w-8" />
          </a>
        </div>
      </div>
    </div>
  );
}
