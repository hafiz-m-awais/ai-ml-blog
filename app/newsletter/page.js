import NewsletterSignup from '@/components/NewsletterSignup';
import { Mail, CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'Newsletter - AI/ML Blog',
  description: 'Subscribe to our newsletter for the latest AI and ML tutorials',
};

export default function NewsletterPage() {
  const benefits = [
    'Weekly curated articles on AI and ML',
    'Exclusive tutorials and code examples',
    'Industry news and trends',
    'Early access to new content',
    'Tips and tricks from experts',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <Mail className="h-16 w-16 text-primary-600 mx-auto mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Subscribe to Our Newsletter
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Get the latest AI/ML insights delivered to your inbox
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          What You'll Get
        </h2>
        <ul className="space-y-4 mb-8">
          {benefits.map((benefit, index) => (
            <li key={index} className="flex items-start space-x-3">
              <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
            </li>
          ))}
        </ul>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Sign Up Now
          </h3>
          <NewsletterSignup inline />
        </div>
      </div>

      <div className="text-center text-sm text-gray-600 dark:text-gray-400">
        <p>
          We respect your privacy. Unsubscribe at any time.
          <br />
          No spam, ever. Just valuable content.
        </p>
      </div>
    </div>
  );
}
